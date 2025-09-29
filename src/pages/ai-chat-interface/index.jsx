import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import MessageBubble from './components/MessageBubble';
import MessageInput from './components/MessageInput';
import ConversationSidebar from './components/ConversationSidebar';
import TypingIndicator from './components/TypingIndicator';
import WelcomeMessage from './components/WelcomeMessage';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button'; 
import { adminClient } from '../../utils/sensayAPI';

const AIChatInterface = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentFilters, setCurrentFilters] = useState({});
  const [conversations, setConversations] = useState([]);
  const [isLoadingConversations, setIsLoadingConversations] = useState(false);
  const [selectedConversationId, setSelectedConversationId] = useState(null);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);

  // fetch replica uuid from local storage (fallback to env)
  const replicaUUID = (() => { try { return localStorage.getItem('replicaUUID'); } catch { return null; } })() || import.meta.env.VITE_SENSAY_REPLICA_UUID;

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    // Load conversations on mount
    const loadConversations = async () => {
      if (!replicaUUID) return;
      setIsLoadingConversations(true);
      setError('');
      try {
        const res = await adminClient.listConversations(replicaUUID, { limit: 20 });
        const data = res?.data;
        // Map to sidebar conversation shape
        const items = (data?.items || data || []).map((c) => ({
          id: c?.id || c?.conversation_id || c?.uuid || String(Math.random()),
          title: c?.title || c?.name || 'Conversation',
          lastMessage: c?.last_message?.content || c?.lastMessage || '',
          timestamp: c?.updated_at ? new Date(c?.updated_at) : new Date(),
          messageCount: c?.message_count || c?.messages_count || c?.count || 0
        }));
        setConversations(items);
      } catch (e) {
        console.error('Failed to load conversations', e);
        setError('Failed to load conversations');
      } finally {
        setIsLoadingConversations(false);
      }
    };
    loadConversations();
  }, [replicaUUID]);

  const extractAssistantText = (data) => {
    if (!data) return '';
    // Common shapes: {message: {...}}, {content: '...'}, openai-like {choices:[{message:{content}}]}
    if (typeof data === 'string') return data;
    if (data?.content) return data.content;
    if (data?.message?.content) return data.message.content;
    if (Array.isArray(data?.choices) && data.choices[0]?.message?.content) return data.choices[0].message.content;
    if (data?.data?.content) return data.data.content;
    try { return JSON.stringify(data); } catch { return String(data); }
  };

  const handleSendMessage = async (messageText) => {
    if (!replicaUUID) {
      alert('Replica UUID is not configured. Please set VITE_SENSAY_REPLICA_UUID.');
      return;
    }
    const storedUserId = (() => { try { return localStorage.getItem('userId'); } catch { return null; } })();
    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: messageText,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);
    setError('');
    try {
      const res = storedUserId
        ? await adminClient.withUserAuth(storedUserId, () => adminClient.createCompletion(replicaUUID, messageText, { skip_chat_history: false, source: 'web' }))
        : await adminClient.createCompletion(replicaUUID, messageText, { skip_chat_history: false, source: 'web' });
      const text = extractAssistantText(res?.data);
      const aiMessage = {
        id: Date.now() + 1,
        sender: 'ai',
        text,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (e) {
      console.error('Completion failed', e);
      setError('Failed to get response');
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickStart = (prompt) => {
    handleSendMessage(prompt);
  };

  const handleSaveRecipe = (recipe) => {
    // Mock save functionality
    console.log('Saving recipe:', recipe);
    // In a real app, this would save to user's favorites
  };

  const handleViewRecipe = (recipe) => {
    // Navigate to recipe details page
    navigate('/recipe-details', { state: { recipe } });
  };

  const handleNewConversation = () => {
    setSelectedConversationId(null);
    setMessages([]);
    setIsSidebarOpen(false);
  };

  const handleSelectConversation = async (conversationId) => {
    if (!replicaUUID) return;
    setSelectedConversationId(conversationId);
    setIsLoadingMessages(true);
    setError('');
    try {
      const res = await adminClient.getConversationMessages(replicaUUID, conversationId, { limit: 50, direction: 'forward' });
      const data = res?.data;
      const items = (data?.items || data || []).map((m) => ({
        id: m?.id || m?.message_id || String(Math.random()),
        sender: m?.role === 'user' ? 'user' : 'ai',
        text: m?.content || m?.text || '',
        timestamp: m?.created_at ? new Date(m?.created_at) : new Date()
      }));
      setMessages(items);
    } catch (e) {
      console.error('Failed to load messages', e);
      setError('Failed to load messages');
    } finally {
      setIsLoadingMessages(false);
    }
  };

  const handleApplyFilters = (filters) => {
    setCurrentFilters(filters);
    // In a real app, this would filter the AI responses
    console.log('Applied filters:', filters);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex h-[calc(100vh-4rem)] pt-16 md:pt-0">
        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col lg:mr-80">
          {/* Chat Header */}
          <div className="flex items-center justify-between p-4 border-b border-border bg-card">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Icon name="ChefHat" size={20} color="var(--color-primary-foreground)" />
              </div>
              <div>
                <h1 className="font-heading font-semibold text-heading-md text-foreground">
                  RecipeMasta Assistant
                </h1>
                <p className="text-caption text-muted-foreground">
                  Your intelligent cooking companion
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              {/* Filter indicator */}
              {Object.keys(currentFilters)?.some(key => 
                Array.isArray(currentFilters?.[key]) ? currentFilters?.[key]?.length > 0 : currentFilters?.[key]
              ) && (
                <div className="flex items-center space-x-1 px-2 py-1 bg-primary/10 rounded-full">
                  <Icon name="Filter" size={12} color="var(--color-primary)" />
                  <span className="text-caption text-primary">Filters Active</span>
                </div>
              )}
              
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleSidebar}
                className="lg:hidden"
              >
                <Icon name="Menu" size={20} />
              </Button>
            </div>
          </div>

          {/* Messages Area */
          }
          <div 
            ref={chatContainerRef}
            className="flex-1 overflow-y-auto p-4 space-y-4"
          >
            {messages?.length === 0 ? (
              <WelcomeMessage onQuickStart={handleQuickStart} />
            ) : (
              <>
                {error && (
                  <div className="bg-error/10 border border-error/20 rounded-md p-3 text-error text-sm">
                    {error}
                  </div>
                )}
                {messages?.map((message) => (
                  <MessageBubble
                    key={message?.id}
                    message={message}
                    onSaveRecipe={handleSaveRecipe}
                    onViewRecipe={handleViewRecipe}
                  />
                ))}
                
                {(isTyping || isLoadingMessages) && <TypingIndicator />}
                <div ref={messagesEndRef} />
              </>
            )}
          </div>

          {/* Message Input */}
          <MessageInput
            onSendMessage={handleSendMessage}
            disabled={isTyping}
          />
        </div>

        {/* Sidebar */}
        <ConversationSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          onNewConversation={handleNewConversation}
          onApplyFilters={handleApplyFilters}
          conversations={conversations}
          isLoading={isLoadingConversations}
          onSelectConversation={handleSelectConversation}
        />
      </div>
      {/* Mobile Bottom Padding */}
      <div className="h-16 md:hidden"></div>
    </div>
  );
};

export default AIChatInterface;