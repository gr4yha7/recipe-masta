import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const RecipeSidebar = ({ isOpen, onToggle, onRecipeSelect }) => {
  const [activeTab, setActiveTab] = useState('favorites');
  const [searchQuery, setSearchQuery] = useState('');

  const favoriteRecipes = [
    {
      id: 1,
      name: "Avocado Toast with Poached Egg",
      image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=300&h=200&fit=crop",
      cookTime: "15 min",
      difficulty: "Easy",
      cuisine: "American",
      calories: 320
    },
    {
      id: 2,
      name: "Mediterranean Quinoa Bowl",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=200&fit=crop",
      cookTime: "25 min",
      difficulty: "Medium",
      cuisine: "Mediterranean",
      calories: 450
    },
    {
      id: 3,
      name: "Grilled Salmon with Asparagus",
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=300&h=200&fit=crop",
      cookTime: "30 min",
      difficulty: "Medium",
      cuisine: "American",
      calories: 380
    },
    {
      id: 4,
      name: "Chicken Tikka Masala",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&h=200&fit=crop",
      cookTime: "45 min",
      difficulty: "Hard",
      cuisine: "Indian",
      calories: 520
    }
  ];

  const recentRecipes = [
    {
      id: 5,
      name: "Greek Yogurt Parfait",
      image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300&h=200&fit=crop",
      cookTime: "5 min",
      difficulty: "Easy",
      cuisine: "Greek",
      calories: 280
    },
    {
      id: 6,
      name: "Beef Stir Fry",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300&h=200&fit=crop",
      cookTime: "20 min",
      difficulty: "Medium",
      cuisine: "Asian",
      calories: 420
    },
    {
      id: 7,
      name: "Caprese Salad",
      image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=300&h=200&fit=crop",
      cookTime: "10 min",
      difficulty: "Easy",
      cuisine: "Italian",
      calories: 250
    }
  ];

  const aiSuggestions = [
    {
      id: 8,
      name: "Protein-Rich Buddha Bowl",
      image: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=300&h=200&fit=crop",
      cookTime: "30 min",
      difficulty: "Medium",
      cuisine: "Healthy",
      calories: 480,
      reason: "Based on your protein goals"
    },
    {
      id: 9,
      name: "Low-Carb Zucchini Noodles",
      image: "https://images.unsplash.com/photo-1621510456681-2330135e5871?w=300&h=200&fit=crop",
      cookTime: "15 min",
      difficulty: "Easy",
      cuisine: "Healthy",
      calories: 180,
      reason: "Matches your dietary preferences"
    }
  ];

  const tabs = [
    { id: 'favorites', label: 'Favorites', icon: 'Heart', data: favoriteRecipes },
    { id: 'recent', label: 'Recent', icon: 'Clock', data: recentRecipes },
    { id: 'suggestions', label: 'AI Picks', icon: 'Sparkles', data: aiSuggestions }
  ];

  const getCurrentData = () => {
    const currentTab = tabs?.find(tab => tab?.id === activeTab);
    if (!searchQuery) return currentTab?.data;
    
    return currentTab?.data?.filter(recipe =>
      recipe?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      recipe?.cuisine?.toLowerCase()?.includes(searchQuery?.toLowerCase())
    );
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy': return 'text-success bg-success/10';
      case 'medium': return 'text-warning bg-warning/10';
      case 'hard': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const handleDragStart = (e, recipe) => {
    e?.dataTransfer?.setData('text/plain', JSON.stringify(recipe));
    e.dataTransfer.effectAllowed = 'copy';
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
      {/* Sidebar */}
      <div className={`
        fixed lg:relative top-0 right-0 h-full w-80 bg-card border-l border-border shadow-lg z-50
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="text-heading-md font-heading font-semibold text-foreground">
            Recipe Library
          </h3>
          <Button
            variant="ghost"
            size="icon"
            iconName="X"
            className="lg:hidden"
            onClick={onToggle}
          />
        </div>

        {/* Search */}
        <div className="p-4 border-b border-border">
          <Input
            type="search"
            placeholder="Search recipes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
            className="w-full"
          />
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              className={`
                flex-1 flex items-center justify-center space-x-2 px-4 py-3 text-body-sm font-medium
                transition-colors duration-200 border-b-2
                ${activeTab === tab?.id
                  ? 'text-primary border-primary bg-primary/5' :'text-muted-foreground border-transparent hover:text-foreground hover:bg-muted/50'
                }
              `}
              onClick={() => setActiveTab(tab?.id)}
            >
              <Icon name={tab?.icon} size={16} />
              <span className="hidden sm:inline">{tab?.label}</span>
            </button>
          ))}
        </div>

        {/* Recipe List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {getCurrentData()?.map((recipe) => (
            <div
              key={recipe?.id}
              className="group bg-background border border-border rounded-lg p-3 cursor-move hover:shadow-md transition-all duration-200 hover:border-primary/50"
              draggable
              onDragStart={(e) => handleDragStart(e, recipe)}
              onClick={() => onRecipeSelect(recipe)}
            >
              <div className="flex space-x-3">
                <Image
                  src={recipe?.image}
                  alt={recipe?.name}
                  className="w-16 h-16 rounded-md object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground text-body-sm mb-1 group-hover:text-primary transition-colors duration-200">
                    {recipe?.name}
                  </h4>
                  
                  {recipe?.reason && (
                    <p className="text-caption text-primary mb-2 flex items-center space-x-1">
                      <Icon name="Sparkles" size={12} />
                      <span>{recipe?.reason}</span>
                    </p>
                  )}
                  
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="flex items-center space-x-1 text-caption text-muted-foreground">
                      <Icon name="Clock" size={12} />
                      <span>{recipe?.cookTime}</span>
                    </span>
                    <span className="flex items-center space-x-1 text-caption text-muted-foreground">
                      <Icon name="Flame" size={12} />
                      <span>{recipe?.calories} cal</span>
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getDifficultyColor(recipe?.difficulty)}`}>
                      {recipe?.difficulty}
                    </span>
                    <span className="text-caption text-muted-foreground">
                      {recipe?.cuisine}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {getCurrentData()?.length === 0 && (
            <div className="text-center py-8">
              <Icon name="Search" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
              <p className="text-muted-foreground text-body-md">No recipes found</p>
              <p className="text-muted-foreground text-caption">Try adjusting your search terms</p>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="p-4 border-t border-border space-y-2">
          <Button
            variant="outline"
            fullWidth
            iconName="Sparkles"
            iconPosition="left"
          >
            Generate AI Meal Plan
          </Button>
          <Button
            variant="secondary"
            fullWidth
            iconName="ShoppingCart"
            iconPosition="left"
          >
            Create Shopping List
          </Button>
        </div>
      </div>
    </>
  );
};

export default RecipeSidebar;