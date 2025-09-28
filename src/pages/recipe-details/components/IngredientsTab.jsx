import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const IngredientsTab = ({ ingredients, servings, originalServings, onAddToShoppingList }) => {
  const [checkedIngredients, setCheckedIngredients] = useState(new Set());
  const [showSubstitutions, setShowSubstitutions] = useState({});

  const toggleIngredient = (ingredientId) => {
    const newChecked = new Set(checkedIngredients);
    if (newChecked?.has(ingredientId)) {
      newChecked?.delete(ingredientId);
    } else {
      newChecked?.add(ingredientId);
    }
    setCheckedIngredients(newChecked);
  };

  const toggleSubstitutions = (ingredientId) => {
    setShowSubstitutions(prev => ({
      ...prev,
      [ingredientId]: !prev?.[ingredientId]
    }));
  };

  const adjustQuantity = (quantity, unit) => {
    const multiplier = servings / originalServings;
    const adjustedQuantity = quantity * multiplier;
    
    if (adjustedQuantity < 1 && unit !== 'pinch' && unit !== 'dash') {
      return `${adjustedQuantity?.toFixed(2)}`;
    }
    return adjustedQuantity % 1 === 0 ? adjustedQuantity?.toString() : adjustedQuantity?.toFixed(1);
  };

  const addAllToShoppingList = () => {
    onAddToShoppingList(ingredients);
  };

  const addSelectedToShoppingList = () => {
    const selectedIngredients = ingredients?.filter(ing => checkedIngredients?.has(ing?.id));
    onAddToShoppingList(selectedIngredients);
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">
          Ingredients ({ingredients?.length})
        </h3>
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={addSelectedToShoppingList}
            disabled={checkedIngredients?.size === 0}
            iconName="ShoppingCart"
            iconPosition="left"
          >
            Add Selected
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={addAllToShoppingList}
            iconName="Plus"
            iconPosition="left"
          >
            Add All
          </Button>
        </div>
      </div>
      <div className="space-y-4">
        {ingredients?.map((ingredient) => (
          <div key={ingredient?.id} className="border border-border rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Checkbox
                checked={checkedIngredients?.has(ingredient?.id)}
                onChange={() => toggleIngredient(ingredient?.id)}
                className="mt-1"
              />
              
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div className={`${checkedIngredients?.has(ingredient?.id) ? 'line-through opacity-60' : ''}`}>
                    <span className="font-medium text-foreground">
                      {adjustQuantity(ingredient?.quantity, ingredient?.unit)} {ingredient?.unit}
                    </span>
                    <span className="ml-2 text-foreground">{ingredient?.name}</span>
                  </div>
                  
                  {ingredient?.substitutions && ingredient?.substitutions?.length > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleSubstitutions(ingredient?.id)}
                      iconName={showSubstitutions?.[ingredient?.id] ? "ChevronUp" : "ChevronDown"}
                      iconPosition="right"
                    >
                      Substitutes
                    </Button>
                  )}
                </div>
                
                {ingredient?.notes && (
                  <p className="text-sm text-muted-foreground mt-1">
                    {ingredient?.notes}
                  </p>
                )}
                
                {showSubstitutions?.[ingredient?.id] && ingredient?.substitutions && (
                  <div className="mt-3 p-3 bg-muted rounded-md animate-expand">
                    <h4 className="text-sm font-medium text-foreground mb-2">
                      Possible substitutions:
                    </h4>
                    <ul className="space-y-1">
                      {ingredient?.substitutions?.map((sub, index) => (
                        <li key={index} className="text-sm text-muted-foreground flex items-center">
                          <Icon name="ArrowRight" size={14} className="mr-2 text-primary" />
                          {sub}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {servings !== originalServings && (
        <div className="mt-6 p-4 bg-accent/10 border border-accent/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="Info" size={16} color="var(--color-accent)" />
            <span className="text-sm text-accent font-medium">
              Quantities adjusted for {servings} servings (original: {originalServings})
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default IngredientsTab;