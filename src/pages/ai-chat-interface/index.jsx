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

const AIChatInterface = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentFilters, setCurrentFilters] = useState({});
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);

  // Mock AI responses with rich content
  const mockAIResponses = [
    {
      text: `Great choice! Here are some delicious recipes you can make with chicken and rice:`,
      recipe: {
        name: 'Honey Garlic Chicken Rice Bowl',
        image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400',
        cookTime: '25 min',
        servings: 4,
        rating: 4.8
      },
      quickActions: ['Save Recipe', 'View Instructions', 'Similar Recipes', 'Add to Meal Plan']
    },
    {
      text: `Perfect! Here are some quick dinner ideas that take less than 30 minutes:`,
      recipe: {
        name: 'One-Pan Lemon Herb Salmon',
        image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400',
        cookTime: '20 min',
        servings: 2,
        rating: 4.9
      },
      quickActions: ['Get Recipe', 'Shopping List', 'More Quick Meals']
    },
    {
      text: `I found these ingredients in your query. Let me suggest some recipes based on what you have:`,
      ingredients: ['Chicken breast', 'Basmati rice', 'Garlic', 'Ginger', 'Soy sauce', 'Honey'],
      recipe: {
        name: 'Asian-Style Chicken Fried Rice',
        image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400',
        cookTime: '15 min',
        servings: 3,
        rating: 4.7
      }
    },
    {
      text: `Here are some excellent vegetarian pasta recipes that are both delicious and nutritious:`,
      recipe: {
        name: 'Creamy Mushroom Alfredo Pasta',
        image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400',
        cookTime: '30 min',
        servings: 4,
        rating: 4.6
      },
      quickActions: ['View Recipe', 'Nutritional Info', 'Wine Pairing', 'Make Shopping List']
    }
  ];

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async (messageText) => {
    // Add user message
    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: messageText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const randomResponse = mockAIResponses?.[Math.floor(Math.random() * mockAIResponses?.length)];
      const aiMessage = {
        id: Date.now() + 1,
        sender: 'ai',
        ...randomResponse,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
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
    setMessages([]);
    setIsSidebarOpen(false);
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
                  CulinaryAI Assistant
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

          {/* Messages Area */}
          <div 
            ref={chatContainerRef}
            className="flex-1 overflow-y-auto p-4 space-y-4"
          >
            {messages?.length === 0 ? (
              <WelcomeMessage onQuickStart={handleQuickStart} />
            ) : (
              <>
                {messages?.map((message) => (
                  <MessageBubble
                    key={message?.id}
                    message={message}
                    onSaveRecipe={handleSaveRecipe}
                    onViewRecipe={handleViewRecipe}
                  />
                ))}
                
                {isTyping && <TypingIndicator />}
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
        />
      </div>
      {/* Mobile Bottom Padding */}
      <div className="h-16 md:hidden"></div>
    </div>
  );
};

export default AIChatInterface;