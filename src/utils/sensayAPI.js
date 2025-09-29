class HttpClient {
  constructor(baseURL = '', defaultHeaders = {}) {
    this.baseURL = baseURL;
    this.defaultHeaders = defaultHeaders;
  }

  /**
   * Makes an HTTP request
   * @param {string} url - The URL to request
   * @param {Object} options - Request options
   * @param {string} options.method - HTTP method (GET, POST, PUT, DELETE, etc.)
   * @param {Object} options.headers - Additional headers
   * @param {Object|string} options.body - Request body
   * @param {Object} options.params - URL query parameters
   * @param {number} options.timeout - Request timeout in milliseconds
   * @returns {Promise<Object>} Response object with data, status, headers, etc.
   */
  async request(url, options = {}) {
    const {
      method = 'GET',
      headers = {},
      body = null,
      params = {},
      timeout = 120000
    } = options;

    // Build full URL
    const fullURL = this.buildURL(url, params);

    // Merge headers
    const mergedHeaders = {
      'Content-Type': 'application/json',
      ...this.defaultHeaders,
      ...headers
    };

    // Prepare fetch options
    const fetchOptions = {
      method: method.toUpperCase(),
      headers: mergedHeaders
    };

    // Add body if present and not GET request
    if (body && method.toUpperCase() !== 'GET') {
      fetchOptions.body = typeof body === 'string' ? body : JSON.stringify(body);
    }

    // Create abort controller for timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    fetchOptions.signal = controller.signal;

    try {
      const response = await fetch(fullURL, fetchOptions);
      clearTimeout(timeoutId);

      // Parse response
      const result = await this.parseResponse(response);
      
      return {
        data: result,
        status: response.status,
        statusText: response.statusText,
        headers: Object.fromEntries(response.headers.entries()),
        ok: response.ok
      };

    } catch (error) {
      clearTimeout(timeoutId);
      
      if (error.name === 'AbortError') {
        throw new Error(`Request timeout after ${timeout}ms`);
      }
      
      throw new Error(`Request failed: ${error.message}`);
    }
  }

  /**
   * Build URL with query parameters
   */
  buildURL(url, params = {}) {
    let fullURL = url.startsWith('http') ? url : `${this.baseURL}${url}`;
    
    const queryString = Object.entries(params)
      .filter(([key, value]) => value !== null && value !== undefined)
      .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
      .join('&');

    if (queryString) {
      fullURL += (fullURL.includes('?') ? '&' : '?') + queryString;
    }

    return fullURL;
  }

  /**
   * Parse response based on content type
   */
  async parseResponse(response) {
    const contentType = response.headers.get('content-type') || '';
    
    if (contentType.includes('application/json')) {
      return await response.json();
    } else if (contentType.includes('text/')) {
      return await response.text();
    } else {
      return await response.blob();
    }
  }

  // Convenience methods
  async get(url, options = {}) {
    return this.request(url, { ...options, method: 'GET' });
  }

  async post(url, data = null, options = {}) {
    return this.request(url, { ...options, method: 'POST', body: data });
  }

  async put(url, data = null, options = {}) {
    return this.request(url, { ...options, method: 'PUT', body: data });
  }

  async patch(url, data = null, options = {}) {
    return this.request(url, { ...options, method: 'PATCH', body: data });
  }

  async delete(url, options = {}) {
    return this.request(url, { ...options, method: 'DELETE' });
  }
}

// Example usage for your specific API
class SensayAPI extends HttpClient {
  constructor(organizationSecret, options = {}) {
    const { apiVersion = '2025-03-25', userId = null } = options;
    
    const headers = {
      'X-ORGANIZATION-SECRET': organizationSecret,
      'X-API-Version': apiVersion,
      'Content-Type': 'application/json'
    };

    // Add user authentication if userId is provided
    if (userId) {
      headers['X-USER-ID'] = userId;
    }

    super('https://api.sensay.io', headers);
    this.organizationSecret = organizationSecret;
    this.userId = userId;
  }

  /**
   * Switch to admin authentication (removes X-USER-ID header)
   */
  authenticateAsAdmin() {
    delete this.defaultHeaders['X-USER-ID'];
    this.userId = null;
    return this;
  }

  /**
   * Switch to user authentication (adds X-USER-ID header)
   * @param {string} userId - The user ID to authenticate as
   */
  authenticateAsUser(userId) {
    this.defaultHeaders['X-USER-ID'] = userId;
    this.userId = userId;
    return this;
  }

  /**
   * Get current authentication mode
   * @returns {Object} Authentication info
   */
  getAuthInfo() {
    return {
      mode: this.userId ? 'user' : 'admin',
      userId: this.userId || null,
      hasOrgSecret: !!this.organizationSecret
    };
  }

  /**
   * Make a request with temporary user authentication
   * @param {string} userId - User ID for this request only
   * @param {Function} requestFn - Function that makes the actual request
   */
  async withUserAuth(userId, requestFn) {
    const originalUserId = this.userId;
    const hadUserHeader = 'X-USER-ID' in this.defaultHeaders;
    
    try {
      this.authenticateAsUser(userId);
      return await requestFn();
    } finally {
      // Restore original auth state
      if (originalUserId) {
        this.authenticateAsUser(originalUserId);
      } else if (!hadUserHeader) {
        this.authenticateAsAdmin();
      }
    }
  }

  // ===================
  // KNOWLEDGE BASE ENDPOINTS
  // ===================

  /**
   * List knowledge base entries for a replica
   * @param {string} replicaUUID - The replica UUID
   * @param {Object} options - Filtering and pagination options
   */
  async listKnowledgeBaseEntries(replicaUUID, options = {}) {
    const {
      page = 1,
      page_size = 20,
      status, // NEW, PROCESSING, VECTOR_CREATED, READY, ERROR
      content_type, // text, file, website, youtube
      search,
      sort = 'created_at',
      order = 'desc'
    } = options;

    const params = {
      page,
      page_size
    };
    
    if (status) params.status = status;
    if (content_type) params.content_type = content_type;
    if (search) params.search = search;
    if (sort) params.sort = sort;
    if (order) params.order = order;

    return this.get(`/v1/replicas/${replicaUUID}/knowledge-base`, { params });
  }

  /**
   * Get a specific knowledge base entry
   * @param {string} replicaUUID - The replica UUID
   * @param {string|number} knowledgeBaseID - The knowledge base entry ID
   */
  async getKnowledgeBaseEntry(replicaUUID, knowledgeBaseID) {
    return this.get(`/v1/replicas/${replicaUUID}/knowledge-base/${knowledgeBaseID}`);
  }

  /**
   * Create a knowledge base entry from text
   * @param {string} replicaUUID - The replica UUID
   * @param {Object} entryData - Knowledge base entry data
   */
  async createKnowledgeEntry(replicaUUID, entryData) {
    const {
      title,
      url,
      text,
      filename,
      autoRefresh = false
    } = entryData;

    return this.post(`/v1/replicas/${replicaUUID}/knowledge-base`, {
      title,
      url,
      text,
      filename,
      autoRefresh
    });
  }

  /**
   * Create a knowledge base entry from a file
   * @param {string} replicaUUID - The replica UUID
   * @param {Object} entryData - Knowledge base entry data
   */
  // async createFileKnowledgeEntry(replicaUUID, entryData) {
  //   const {
  //     name,
  //     file_url,
  //     language = 'en',
  //     metadata = {}
  //   } = entryData;

  //   return this.post(`/v1/replicas/${replicaUUID}/knowledge-base/file`, {
  //     name,
  //     file_url,
  //     language,
  //     metadata
  //   });
  // }

  // /**
  //  * Create a knowledge base entry from a website
  //  * @param {string} replicaUUID - The replica UUID
  //  * @param {Object} entryData - Knowledge base entry data
  //  */
  // async createWebsiteKnowledgeEntry(replicaUUID, entryData) {
  //   const {
  //     name,
  //     website_url,
  //     language = 'en',
  //     crawl_depth = 1,
  //     max_pages = 10,
  //     metadata = {}
  //   } = entryData;

  //   return this.post(`/v1/replicas/${replicaUUID}/knowledge-base/website`, {
  //     name,
  //     website_url,
  //     language,
  //     crawl_depth,
  //     max_pages,
  //     metadata
  //   });
  // }

  // /**
  //  * Create a knowledge base entry from a YouTube video or playlist
  //  * @param {string} replicaUUID - The replica UUID
  //  * @param {Object} entryData - Knowledge base entry data
  //  */
  // async createYouTubeKnowledgeEntry(replicaUUID, entryData) {
  //   const {
  //     name,
  //     youtube_url,
  //     language = 'en',
  //     include_transcript = true,
  //     metadata = {}
  //   } = entryData;

  //   return this.post(`/v1/replicas/${replicaUUID}/knowledge-base/youtube`, {
  //     name,
  //     youtube_url,
  //     language,
  //     include_transcript,
  //     metadata
  //   });
  // }

  /**
   * Update a knowledge base entry
   * @param {string} replicaUUID - The replica UUID
   * @param {string|number} knowledgeBaseID - The knowledge base entry ID
   * @param {Object} entryData - Updated entry data
   */
  async updateKnowledgeBaseEntry(replicaUUID, knowledgeBaseID, entryData) {
    return this.put(`/v1/replicas/${replicaUUID}/knowledge-base/${knowledgeBaseID}`, entryData);
  }

  /**
   * Partially update a knowledge base entry
   * @param {string} replicaUUID - The replica UUID
   * @param {string|number} knowledgeBaseID - The knowledge base entry ID
   * @param {Object} entryData - Partial entry data
   */
  async patchKnowledgeBaseEntry(replicaUUID, knowledgeBaseID, entryData) {
    return this.patch(`/v1/replicas/${replicaUUID}/knowledge-base/${knowledgeBaseID}`, entryData);
  }

  /**
   * Delete a knowledge base entry
   * @param {string} replicaUUID - The replica UUID
   * @param {string|number} knowledgeBaseID - The knowledge base entry ID
   */
  async deleteKnowledgeBaseEntry(replicaUUID, knowledgeBaseID) {
    return this.delete(`/v1/replicas/${replicaUUID}/knowledge-base/${knowledgeBaseID}`);
  }

  /**
   * Reprocess a knowledge base entry (retry failed processing)
   * @param {string} replicaUUID - The replica UUID
   * @param {string|number} knowledgeBaseID - The knowledge base entry ID
   */
  async reprocessKnowledgeBaseEntry(replicaUUID, knowledgeBaseID) {
    return this.post(`/v1/replicas/${replicaUUID}/knowledge-base/${knowledgeBaseID}/reprocess`);
  }

  /**
   * Get processing status and errors for a knowledge base entry
   * @param {string} replicaUUID - The replica UUID
   * @param {string|number} knowledgeBaseID - The knowledge base entry ID
   */
  async getKnowledgeBaseEntryStatus(replicaUUID, knowledgeBaseID) {
    return this.get(`/v1/replicas/${replicaUUID}/knowledge-base/${knowledgeBaseID}/status`);
  }

  /**
   * Bulk delete multiple knowledge base entries
   * @param {string} replicaUUID - The replica UUID
   * @param {Array} knowledgeBaseIDs - Array of knowledge base entry IDs
   */
  async bulkDeleteKnowledgeBaseEntries(replicaUUID, knowledgeBaseIDs) {
    return this.delete(`/v1/replicas/${replicaUUID}/knowledge-base/bulk`, {
      body: { ids: knowledgeBaseIDs }
    });
  }
  // REPLICA ENDPOINTS
  // ===================

  /**
   * List replicas with optional filtering and pagination
   * @param {Object} options - Filtering and pagination options
   */
  async listReplicas(options = {}) {
    const {
      owner_uuid,
      ownerID,
      page,
      page_index,
      page_size = 24,
      slug,
      search,
      tags,
      sort = 'name',
      integration
    } = options;

    const params = {};
    if (owner_uuid) params.owner_uuid = owner_uuid;
    if (ownerID) params.ownerID = ownerID;
    if (page) params.page = page;
    if (page_index) params.page_index = page_index;
    if (page_size) params.page_size = page_size;
    if (slug) params.slug = slug;
    if (search) params.search = search;
    if (tags) params.tags = Array.isArray(tags) ? tags : [tags];
    if (sort) params.sort = sort;
    if (integration) params.integration = integration;

    return this.get('/v1/replicas', { params });
  }

  /**
   * Get a specific replica by UUID
   * @param {string} replicaUUID - The replica UUID
   */
  async getReplica(replicaUUID) {
    return this.get(`/v1/replicas/${replicaUUID}`);
  }

  /**
   * Create a new replica
   * @param {Object} replicaData - Replica configuration
   */
  async createReplica(replicaData) {
    return this.post('/v1/replicas', replicaData);
  }

  /**
   * Update an existing replica
   * @param {string} replicaUUID - The replica UUID
   * @param {Object} replicaData - Updated replica configuration
   */
  async updateReplica(replicaUUID, replicaData) {
    return this.put(`/v1/replicas/${replicaUUID}`, replicaData);
  }

  /**
   * Partially update a replica
   * @param {string} replicaUUID - The replica UUID
   * @param {Object} replicaData - Partial replica configuration
   */
  async patchReplica(replicaUUID, replicaData) {
    return this.patch(`/v1/replicas/${replicaUUID}`, replicaData);
  }

  /**
   * Delete a replica permanently
   * @param {string} replicaUUID - The replica UUID
   */
  async deleteReplica(replicaUUID) {
    return this.delete(`/v1/replicas/${replicaUUID}`);
  }

  // ===================
  // CHAT COMPLETION ENDPOINTS
  // ===================

  /**
   * Generate a chat completion for a replica
   * @param {string} replicaUUID - The replica UUID
   * @param {string} content - The message content
   * @param {Object} options - Additional options
   */
  async createCompletion(replicaUUID, content, options = {}) {
    const {
      skip_chat_history = false,
      source = 'web',
      discord_data
    } = options;

    const payload = {
      content,
      skip_chat_history,
      source
    };

    if (discord_data) {
      payload.discord_data = discord_data;
    }

    return this.post(`/v1/replicas/${replicaUUID}/chat/completions`, payload);
  }

  /**
   * Generate a Telegram chat completion
   * @param {string} replicaUUID - The replica UUID
   * @param {string} content - The message content
   * @param {Object} telegramData - Telegram-specific data
   * @param {Object} options - Additional options
   */
  async createTelegramCompletion(replicaUUID, content, telegramData, options = {}) {
    const {
      skip_chat_history = false,
      imageURL
    } = options;

    const payload = {
      content,
      telegram_data: telegramData,
      skip_chat_history
    };

    if (imageURL) {
      payload.imageURL = imageURL;
    }

    return this.post(`/v1/replicas/${replicaUUID}/chat/completions/telegram`, payload);
  }

  /**
   * Generate OpenAI-compatible chat completion (experimental)
   * @param {string} replicaUUID - The replica UUID
   * @param {Array} messages - Array of message objects
   * @param {Object} options - Additional options
   */
  async createOpenAICompletion(replicaUUID, messages, options = {}) {
    const {
      store = true,
      source = 'web',
      discord_data
    } = options;

    const payload = {
      messages,
      store,
      source
    };

    if (discord_data) {
      payload.discord_data = discord_data;
    }

    return this.post(`/v1/experimental/replicas/${replicaUUID}/chat/completions`, payload);
  }

  // ===================
  // CHAT HISTORY ENDPOINTS
  // ===================

  /**
   * Get chat history for a replica
   * @param {string} replicaUUID - The replica UUID
   */
  async getChatHistory(replicaUUID) {
    return this.get(`/v1/replicas/${replicaUUID}/chat/history`);
  }

  /**
   * Create a chat history entry
   * @param {string} replicaUUID - The replica UUID
   * @param {string} content - The message content
   * @param {Object} options - Additional options
   */
  async createChatHistoryEntry(replicaUUID, content, options = {}) {
    const { source = 'web', discord_data } = options;

    const payload = {
      content,
      source
    };

    if (discord_data) {
      payload.discord_data = discord_data;
    }

    return this.post(`/v1/replicas/${replicaUUID}/chat/history`, payload);
  }

  /**
   * Get Telegram chat history
   * @param {string} replicaUUID - The replica UUID
   */
  async getTelegramChatHistory(replicaUUID) {
    return this.get(`/v1/replicas/${replicaUUID}/chat/history/telegram`);
  }

  /**
   * Create Telegram chat history entry
   * @param {string} replicaUUID - The replica UUID
   * @param {string} content - The message content
   * @param {Object} telegramData - Telegram-specific data
   */
  async createTelegramChatHistoryEntry(replicaUUID, content, telegramData) {
    const payload = {
      content,
      telegram_data: telegramData
    };

    return this.post(`/v1/replicas/${replicaUUID}/chat/history/telegram`, payload);
  }

  /**
   * Get Discord chat history
   * @param {string} replicaUUID - The replica UUID
   */
  async getDiscordChatHistory(replicaUUID) {
    return this.get(`/v1/replicas/${replicaUUID}/chat/history/discord`);
  }

  /**
   * Get web chat history
   * @param {string} replicaUUID - The replica UUID
   */
  async getWebChatHistory(replicaUUID) {
    return this.get(`/v1/replicas/${replicaUUID}/chat/history/web`);
  }

  /**
   * Get embed chat history
   * @param {string} replicaUUID - The replica UUID
   */
  async getEmbedChatHistory(replicaUUID) {
    return this.get(`/v1/replicas/${replicaUUID}/chat/history/embed`);
  }

  // ===================
  // USER ENDPOINTS
  // ===================

  /**
   * Get current user information
   */
  async getCurrentUser() {
    return this.get('/v1/users/me');
  }

  /**
   * Create a new user
   * @param {Object} userData - User data including name, email, and optional linked accounts
   */
  async createUser(userData) {
    return this.post('/v1/users', userData);
  }

  /**
   * Get a specific user by ID
   * @param {string} userID - The user ID
   */
  async getUser(userID) {
    return this.get(`/v1/users/${userID}`);
  }

  /**
   * Update user information
   * @param {string} userID - The user ID
   * @param {Object} userData - Updated user data (name, email, linked accounts)
   */
  async updateUser(userID, userData) {
    return this.put(`/v1/users/${userID}`, userData);
  }

  /**
   * Partially update user information
   * @param {string} userID - The user ID
   * @param {Object} userData - Partial user data to update
   */
  async patchUser(userID, userData) {
    return this.patch(`/v1/users/${userID}`, userData);
  }

  /**
   * Delete a user permanently (unrecoverable)
   * @param {string} userID - The user ID
   */
  async deleteUser(userID) {
    return this.delete(`/v1/users/${userID}`);
  }

  /**
   * List users in the organization
   * @param {Object} options - Filtering and pagination options
   */
  async listUsers(options = {}) {
    const {
      page,
      page_size = 20,
      search,
      linked_account_type
    } = options;

    const params = {};
    if (page) params.page = page;
    if (page_size) params.page_size = page_size;
    if (search) params.search = search;
    if (linked_account_type) params.linked_account_type = linked_account_type;

    return this.get('/v1/users', { params });
  }

  // ===================
  // CONVERSATION ENDPOINTS
  // ===================

  /**
   * List conversations for a replica with cursor-based pagination
   * @param {string} replicaUUID - The replica UUID
   * @param {Object} options - Pagination and filtering options
   */
  async listConversations(replicaUUID, options = {}) {
    const {
      cursor,
      limit = 20,
      source,
      user_id
    } = options;

    const params = {};
    if (cursor) params.cursor = cursor;
    if (limit) params.limit = limit;
    if (source) params.source = source;
    if (user_id) params.user_id = user_id;

    return this.get(`/v1/replicas/${replicaUUID}/conversations`, { params });
  }

  /**
   * Get detailed conversation information
   * @param {string} replicaUUID - The replica UUID
   * @param {string} conversationId - The conversation ID
   */
  async getConversationDetails(replicaUUID, conversationId) {
    return this.get(`/v1/replicas/${replicaUUID}/conversations/${conversationId}`);
  }

  /**
   * Get mentions in a conversation (recommended flow)
   * @param {string} replicaUUID - The replica UUID
   * @param {string} conversationId - The conversation ID
   * @param {Object} options - Pagination options
   */
  async getConversationMentions(replicaUUID, conversationId, options = {}) {
    const {
      cursor,
      limit = 20
    } = options;

    const params = {};
    if (cursor) params.cursor = cursor;
    if (limit) params.limit = limit;

    return this.get(`/v1/replicas/${replicaUUID}/conversations/${conversationId}/mentions`, { params });
  }

  /**
   * Get messages in a conversation with cursor-based pagination
   * @param {string} replicaUUID - The replica UUID
   * @param {string} conversationId - The conversation ID
   * @param {Object} options - Pagination options
   */
  async getConversationMessages(replicaUUID, conversationId, options = {}) {
    const {
      cursor,
      limit = 50,
      direction = 'forward' // 'forward' or 'backward'
    } = options;

    const params = {};
    if (cursor) params.cursor = cursor;
    if (limit) params.limit = limit;
    if (direction) params.direction = direction;

    return this.get(`/v1/replicas/${replicaUUID}/conversations/${conversationId}/messages`, { params });
  }

  /**
   * Get messages around a specific message (for context expansion)
   * @param {string} replicaUUID - The replica UUID
   * @param {string} conversationId - The conversation ID
   * @param {string} messageId - The message ID to get context around
   * @param {Object} options - Context options
   */
  async getMessageContext(replicaUUID, conversationId, messageId, options = {}) {
    const {
      before = 10,
      after = 10
    } = options;

    const params = { before, after };

    return this.get(`/v1/replicas/${replicaUUID}/conversations/${conversationId}/messages/${messageId}/context`, { params });
  }

  // ===================
  // LEGACY CONVERSATION METHODS (for backward compatibility)
  // ===================

  /**
   * Get conversations for a replica (legacy method - use listConversations instead)
   * @param {string} replicaUUID - The replica UUID
   * @param {number} page - Page number (deprecated, use cursor-based pagination)
   * @param {number} pageSize - Page size (deprecated, use limit)
   * @deprecated Use listConversations with cursor-based pagination instead
   */
  async getConversations(replicaUUID, page = 1, pageSize = 20) {
    console.warn('getConversations is deprecated. Use listConversations with cursor-based pagination instead.');
    
    // For backward compatibility, we'll try to use the chat history endpoint
    // or fall back to the proper conversations endpoint
    try {
      return await this.listConversations(replicaUUID, { limit: pageSize });
    } catch (error) {
      // Fallback to chat history if conversations endpoint doesn't work as expected
      return await this.getChatHistory(replicaUUID);
    }
  }
}

// Admin client
export const adminClient = new SensayAPI(import.meta.env.VITE_SENSAY_API_KEY, {
  apiVersion: '2025-03-25'
});

// User client
export const userClient = new SensayAPI(import.meta.env.VITE_SENSAY_API_KEY, {
  apiVersion: '2025-03-25',
  userId: 'user-123'
});