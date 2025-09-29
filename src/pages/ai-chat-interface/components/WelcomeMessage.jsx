import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WelcomeMessage = ({ onQuickStart }) => {
  const quickStartOptions = [
    {
      icon: 'Search',
      title: 'Find Recipes',
      description: 'Search by ingredients you have',
      prompt: 'What can I make with the ingredients I have?'
    },
    {
      icon: 'Clock',
      title: 'Quick Meals',
      description: 'Recipes under 30 minutes',
      prompt: 'Show me quick dinner ideas under 30 minutes'
    },
    {
      icon: 'Heart',
      title: 'Healthy Options',
      description: 'Nutritious and delicious',
      prompt: 'I want healthy meal ideas for this week'
    },
    {
      icon: 'Utensils',
      title: 'Cooking Tips',
      description: 'Learn new techniques',
      prompt: 'Can you teach me some basic cooking techniques?'
    }
  ];

  const featuredRecipes = [
    {
      name: 'Mediterranean Chicken Bowl',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400',
      cookTime: '25 min',
      difficulty: 'Easy'
    },
    {
      name: 'Creamy Garlic Pasta',
      image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400',
      cookTime: '20 min',
      difficulty: 'Easy'
    },
    {
      name: 'Asian Stir Fry',
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400',
      cookTime: '15 min',
      difficulty: 'Easy'
    }
  ];

  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full text-center">
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="ChefHat" size={32} color="var(--color-primary-foreground)" />
          </div>
          <h1 className="font-heading font-bold text-heading-lg text-foreground mb-2">
            Welcome to RecipeMasta
          </h1>
          <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
            Your intelligent cooking companion is here to help you discover amazing recipes, 
            get cooking tips, and make meal planning effortless. What would you like to cook today?
          </p>
        </div>

        {/* Quick Start Options */}
        <div className="mb-8">
          <h2 className="font-heading font-semibold text-heading-md text-foreground mb-4">
            Quick Start
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickStartOptions?.map((option, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-lg p-4 hover:shadow-md transition-all duration-200 cursor-pointer group"
                onClick={() => onQuickStart(option?.prompt)}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors duration-200">
                  <Icon name={option?.icon} size={24} color="var(--color-primary)" />
                </div>
                <h3 className="font-heading font-medium text-heading-sm text-foreground mb-1">
                  {option?.title}
                </h3>
                <p className="text-caption text-muted-foreground">
                  {option?.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Recipes */}
        <div className="mb-8">
          <h2 className="font-heading font-semibold text-heading-md text-foreground mb-4">
            Popular Recipes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {featuredRecipes?.map((recipe, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-md transition-all duration-200 cursor-pointer group"
                onClick={() => onQuickStart(`Tell me about ${recipe?.name} recipe`)}
              >
                <img
                  src={recipe?.image}
                  alt={recipe?.name}
                  className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-200"
                  onError={(e) => {
                    e.target.src = '/assets/images/no_image.png';
                  }}
                />
                <div className="p-3">
                  <h3 className="font-heading font-medium text-heading-sm text-foreground mb-2">
                    {recipe?.name}
                  </h3>
                  <div className="flex items-center justify-between text-caption text-muted-foreground">
                    <span className="flex items-center space-x-1">
                      <Icon name="Clock" size={12} />
                      <span>{recipe?.cookTime}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Icon name="BarChart3" size={12} />
                      <span>{recipe?.difficulty}</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-6">
          <h3 className="font-heading font-semibold text-heading-md text-foreground mb-2">
            Ready to Start Cooking?
          </h3>
          <p className="text-body-md text-muted-foreground mb-4">
            Ask me anything about recipes, ingredients, cooking techniques, or meal planning!
          </p>
          <Button
            variant="default"
            iconName="MessageCircle"
            iconPosition="left"
            onClick={() => onQuickStart('I want to start cooking something delicious!')}
          >
            Start Chatting
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeMessage;