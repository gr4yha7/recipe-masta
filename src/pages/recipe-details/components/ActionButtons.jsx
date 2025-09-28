import React from 'react';
import Button from '../../../components/ui/Button';

const ActionButtons = ({ 
  onAddToMealPlan, 
  onGenerateShoppingList, 
  onSaveToFavorites, 
  onShareRecipe,
  isFavorited,
  isLoading 
}) => {
  return (
    <div className="bg-card rounded-lg shadow-soft p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">
        Quick Actions
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Button
          variant="default"
          onClick={onAddToMealPlan}
          iconName="Calendar"
          iconPosition="left"
          fullWidth
          loading={isLoading?.mealPlan}
        >
          Add to Meal Plan
        </Button>
        
        <Button
          variant="outline"
          onClick={onGenerateShoppingList}
          iconName="ShoppingCart"
          iconPosition="left"
          fullWidth
          loading={isLoading?.shoppingList}
        >
          Shopping List
        </Button>
        
        <Button
          variant={isFavorited ? "destructive" : "secondary"}
          onClick={onSaveToFavorites}
          iconName={isFavorited ? "HeartOff" : "Heart"}
          iconPosition="left"
          fullWidth
          loading={isLoading?.favorites}
        >
          {isFavorited ? "Remove Favorite" : "Save Favorite"}
        </Button>
        
        <Button
          variant="ghost"
          onClick={onShareRecipe}
          iconName="Share2"
          iconPosition="left"
          fullWidth
          loading={isLoading?.share}
        >
          Share Recipe
        </Button>
      </div>
    </div>
  );
};

export default ActionButtons;