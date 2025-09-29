import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const ConversationSidebar = ({ isOpen, onClose, onNewConversation, onApplyFilters, conversations: conversationsProp = [], isLoading = false, onSelectConversation }) => {
  const [selectedFilters, setSelectedFilters] = useState({
    dietary: [],
    cookTime: '',
    difficulty: '',
    cuisine: []
  });

  const conversationsFallback = [
    {
      id: 1,
      title: "Chicken and Rice Recipes",
      lastMessage: "Here are some delicious chicken and rice combinations...",
      timestamp: new Date(Date.now() - 3600000),
      messageCount: 8
    },
    {
      id: 2,
      title: "Quick 30-Minute Dinners",
      lastMessage: "Perfect! Here are some quick dinner ideas...",
      timestamp: new Date(Date.now() - 7200000),
      messageCount: 12
    },
    {
      id: 3,
      title: "Vegetarian Pasta Ideas",
      lastMessage: "I\'d recommend these vegetarian pasta recipes...",
      timestamp: new Date(Date.now() - 86400000),
      messageCount: 6
    },
    {
      id: 4,
      title: "Healthy Breakfast Options",
      lastMessage: "These breakfast recipes are both healthy and delicious...",
      timestamp: new Date(Date.now() - 172800000),
      messageCount: 15
    }
  ];
  const conversations = conversationsProp?.length ? conversationsProp : conversationsFallback;

  const recentRecipes = [
    {
      id: 1,
      name: "Honey Garlic Chicken",
      image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400",
      cookTime: "25 min",
      rating: 4.8
    },
    {
      id: 2,
      name: "Creamy Mushroom Risotto",
      image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400",
      cookTime: "35 min",
      rating: 4.6
    },
    {
      id: 3,
      name: "Thai Green Curry",
      image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400",
      cookTime: "30 min",
      rating: 4.7
    }
  ];

  const dietaryOptions = [
    { value: 'vegetarian', label: 'Vegetarian' },
    { value: 'vegan', label: 'Vegan' },
    { value: 'gluten-free', label: 'Gluten-Free' },
    { value: 'keto', label: 'Keto' },
    { value: 'paleo', label: 'Paleo' },
    { value: 'dairy-free', label: 'Dairy-Free' }
  ];

  const cuisineOptions = [
    { value: 'italian', label: 'Italian' },
    { value: 'asian', label: 'Asian' },
    { value: 'mexican', label: 'Mexican' },
    { value: 'indian', label: 'Indian' },
    { value: 'mediterranean', label: 'Mediterranean' },
    { value: 'american', label: 'American' }
  ];

  const formatTime = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  };

  const handleDietaryChange = (value, checked) => {
    setSelectedFilters(prev => ({
      ...prev,
      dietary: checked 
        ? [...prev?.dietary, value]
        : prev?.dietary?.filter(item => item !== value)
    }));
  };

  const handleCuisineChange = (value, checked) => {
    setSelectedFilters(prev => ({
      ...prev,
      cuisine: checked 
        ? [...prev?.cuisine, value]
        : prev?.cuisine?.filter(item => item !== value)
    }));
  };

  const handleApplyFilters = () => {
    onApplyFilters(selectedFilters);
  };

  const clearFilters = () => {
    setSelectedFilters({
      dietary: [],
      cookTime: '',
      difficulty: '',
      cuisine: []
    });
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      {/* Sidebar */}
      <div className={`
        fixed top-16 right-0 h-[calc(100vh-4rem)] w-80 bg-background border-l border-border z-50 transform transition-transform duration-300 overflow-y-auto
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        lg:relative lg:top-0 lg:h-full lg:translate-x-0 lg:block
      `}>
        <div className="p-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading font-semibold text-heading-md text-foreground">
              Chat History
            </h2>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={onNewConversation}
                className="w-8 h-8"
              >
                <Icon name="Plus" size={16} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="w-8 h-8 lg:hidden"
              >
                <Icon name="X" size={16} />
              </Button>
            </div>
          </div>

          {/* Conversations List */}
          <div className="mb-6">
            <div className="space-y-2">
              {isLoading && (
                <div className="p-3 text-caption text-muted-foreground">Loading conversations...</div>
              )}
              {!isLoading && conversations?.map((conversation) => (
                <div
                  key={conversation?.id}
                  className="p-3 rounded-lg hover:bg-muted cursor-pointer transition-colors duration-200"
                  onClick={() => onSelectConversation && onSelectConversation(conversation?.id)}
                >
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-medium text-body-sm text-foreground truncate flex-1">
                      {conversation?.title}
                    </h3>
                    <span className="text-caption text-muted-foreground ml-2">
                      {formatTime(conversation?.timestamp)}
                    </span>
                  </div>
                  <p className="text-caption text-muted-foreground truncate mb-1">
                    {conversation?.lastMessage}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-caption text-muted-foreground">
                      {conversation?.messageCount} messages
                    </span>
                    <Icon name="MessageCircle" size={12} color="var(--color-muted-foreground)" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Filters */}
          <div className="mb-6">
            <h3 className="font-heading font-medium text-heading-sm text-foreground mb-3">
              Quick Filters
            </h3>
            
            {/* Dietary Restrictions */}
            <div className="mb-4">
              <h4 className="text-body-sm font-medium text-foreground mb-2">Dietary</h4>
              <div className="space-y-2">
                {dietaryOptions?.map((option) => (
                  <Checkbox
                    key={option?.value}
                    label={option?.label}
                    checked={selectedFilters?.dietary?.includes(option?.value)}
                    onChange={(e) => handleDietaryChange(option?.value, e?.target?.checked)}
                    size="sm"
                  />
                ))}
              </div>
            </div>

            {/* Cook Time */}
            <div className="mb-4">
              <h4 className="text-body-sm font-medium text-foreground mb-2">Cook Time</h4>
              <div className="space-y-2">
                {['Under 15 min', '15-30 min', '30-60 min', 'Over 1 hour']?.map((time) => (
                  <Checkbox
                    key={time}
                    label={time}
                    checked={selectedFilters?.cookTime === time}
                    onChange={(e) => setSelectedFilters(prev => ({
                      ...prev,
                      cookTime: e?.target?.checked ? time : ''
                    }))}
                    size="sm"
                  />
                ))}
              </div>
            </div>

            {/* Cuisine Type */}
            <div className="mb-4">
              <h4 className="text-body-sm font-medium text-foreground mb-2">Cuisine</h4>
              <div className="space-y-2">
                {cuisineOptions?.map((option) => (
                  <Checkbox
                    key={option?.value}
                    label={option?.label}
                    checked={selectedFilters?.cuisine?.includes(option?.value)}
                    onChange={(e) => handleCuisineChange(option?.value, e?.target?.checked)}
                    size="sm"
                  />
                ))}
              </div>
            </div>

            {/* Filter Actions */}
            <div className="flex space-x-2">
              <Button
                variant="default"
                size="sm"
                onClick={handleApplyFilters}
                className="flex-1"
              >
                Apply Filters
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={clearFilters}
                className="flex-1"
              >
                Clear
              </Button>
            </div>
          </div>

          {/* Recent Recipes */}
          <div>
            <h3 className="font-heading font-medium text-heading-sm text-foreground mb-3">
              Recent Recipes
            </h3>
            <div className="space-y-3">
              {recentRecipes?.map((recipe) => (
                <div
                  key={recipe?.id}
                  className="flex items-center space-x-3 p-2 rounded-lg hover:bg-muted cursor-pointer transition-colors duration-200"
                >
                  <img
                    src={recipe?.image}
                    alt={recipe?.name}
                    className="w-12 h-12 rounded-lg object-cover"
                    onError={(e) => {
                      e.target.src = '/assets/images/no_image.png';
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-body-sm text-foreground truncate">
                      {recipe?.name}
                    </h4>
                    <div className="flex items-center space-x-2 text-caption text-muted-foreground">
                      <span>{recipe?.cookTime}</span>
                      <span>•</span>
                      <div className="flex items-center space-x-1">
                        <Icon name="Star" size={10} />
                        <span>{recipe?.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ConversationSidebar;