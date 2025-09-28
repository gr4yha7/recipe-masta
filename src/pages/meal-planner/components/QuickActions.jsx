import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActions = ({ mealPlan, onGenerateShoppingList, onCopyWeek, onClearWeek }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [showShoppingList, setShowShoppingList] = useState(false);

  // Mock shopping list generation
  const generateShoppingList = async () => {
    setIsGenerating(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsGenerating(false);
    setShowShoppingList(true);
    onGenerateShoppingList();
  };

  // Mock shopping list data
  const shoppingList = {
    produce: [
      { item: "Avocados", quantity: "4 pieces", checked: false },
      { item: "Spinach", quantity: "2 bags", checked: false },
      { item: "Tomatoes", quantity: "6 pieces", checked: false },
      { item: "Bell Peppers", quantity: "3 pieces", checked: false },
      { item: "Onions", quantity: "2 pieces", checked: false }
    ],
    proteins: [
      { item: "Salmon Fillets", quantity: "1 lb", checked: false },
      { item: "Chicken Breast", quantity: "2 lbs", checked: false },
      { item: "Greek Yogurt", quantity: "2 containers", checked: false },
      { item: "Eggs", quantity: "1 dozen", checked: false }
    ],
    pantry: [
      { item: "Quinoa", quantity: "1 bag", checked: false },
      { item: "Olive Oil", quantity: "1 bottle", checked: false },
      { item: "Garlic", quantity: "1 bulb", checked: false },
      { item: "Rice", quantity: "1 bag", checked: false }
    ],
    dairy: [
      { item: "Milk", quantity: "1 gallon", checked: false },
      { item: "Cheese", quantity: "1 block", checked: false },
      { item: "Butter", quantity: "1 stick", checked: false }
    ]
  };

  const getTotalMeals = () => {
    let count = 0;
    Object.values(mealPlan)?.forEach(dayMeals => {
      Object.values(dayMeals)?.forEach(meal => {
        if (meal) count++;
      });
    });
    return count;
  };

  const getEstimatedCost = () => {
    const totalMeals = getTotalMeals();
    return Math.round(totalMeals * 8.5); // Rough estimate of $8.5 per meal
  };

  const quickActionButtons = [
    {
      label: 'Generate AI Meal Plan',
      icon: 'Sparkles',
      variant: 'default',
      description: 'Let AI create a balanced weekly meal plan',
      action: () => console.log('Generate AI meal plan')
    },
    {
      label: 'Copy Previous Week',
      icon: 'Copy',
      variant: 'outline',
      description: 'Duplicate last week\'s successful meal plan',
      action: onCopyWeek
    },
    {
      label: 'Clear This Week',
      icon: 'Trash2',
      variant: 'outline',
      description: 'Remove all planned meals and start fresh',
      action: onClearWeek
    },
    {
      label: 'Import from Recipe',
      icon: 'Download',
      variant: 'secondary',
      description: 'Add meals from saved recipe collections',
      action: () => console.log('Import from recipe')
    }
  ];

  return (
    <div className="space-y-6">
      {/* Quick Action Buttons */}
      <div className="bg-card rounded-lg border border-border shadow-sm p-6">
        <h3 className="text-heading-md font-heading font-semibold text-foreground mb-4">
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quickActionButtons?.map((action, index) => (
            <Button
              key={index}
              variant={action?.variant}
              className="h-auto p-4 flex flex-col items-start space-y-2 text-left"
              onClick={action?.action}
            >
              <div className="flex items-center space-x-2 w-full">
                <Icon name={action?.icon} size={20} />
                <span className="font-medium">{action?.label}</span>
              </div>
              <p className="text-caption text-muted-foreground">
                {action?.description}
              </p>
            </Button>
          ))}
        </div>
      </div>
      {/* Shopping List Generator */}
      <div className="bg-card rounded-lg border border-border shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-heading-md font-heading font-semibold text-foreground">
            Shopping List
          </h3>
          <div className="flex items-center space-x-2 text-caption text-muted-foreground">
            <Icon name="DollarSign" size={14} />
            <span>Est. ${getEstimatedCost()}</span>
          </div>
        </div>

        {!showShoppingList ? (
          <div className="text-center py-8">
            <Icon name="ShoppingCart" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
            <p className="text-muted-foreground text-body-md mb-4">
              Generate a shopping list from your planned meals
            </p>
            <Button
              variant="default"
              iconName="ShoppingCart"
              iconPosition="left"
              loading={isGenerating}
              onClick={generateShoppingList}
            >
              {isGenerating ? 'Generating List...' : 'Generate Shopping List'}
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {Object.entries(shoppingList)?.map(([category, items]) => (
              <div key={category} className="bg-background rounded-lg border border-border p-4">
                <h4 className="text-body-md font-medium text-foreground mb-3 capitalize flex items-center space-x-2">
                  <Icon 
                    name={
                      category === 'produce' ? 'Apple' :
                      category === 'proteins' ? 'Beef' :
                      category === 'pantry' ? 'Package' : 'Milk'
                    } 
                    size={16} 
                    color="var(--color-primary)" 
                  />
                  <span>{category}</span>
                </h4>
                <div className="space-y-2">
                  {items?.map((item, index) => (
                    <div key={index} className="flex items-center space-x-3 p-2 hover:bg-muted/50 rounded-md transition-colors duration-200">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
                        defaultChecked={item?.checked}
                      />
                      <div className="flex-1">
                        <span className="text-body-sm text-foreground">{item?.item}</span>
                        <span className="text-caption text-muted-foreground ml-2">({item?.quantity})</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            
            <div className="flex space-x-3 pt-4 border-t border-border">
              <Button
                variant="outline"
                iconName="Download"
                iconPosition="left"
                fullWidth
              >
                Export List
              </Button>
              <Button
                variant="secondary"
                iconName="Share2"
                iconPosition="left"
                fullWidth
              >
                Share List
              </Button>
              <Button
                variant="outline"
                iconName="Smartphone"
                iconPosition="left"
                fullWidth
              >
                Send to Phone
              </Button>
            </div>
          </div>
        )}
      </div>
      {/* Meal Prep Tips */}
      <div className="bg-card rounded-lg border border-border shadow-sm p-6">
        <h3 className="text-heading-md font-heading font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="ChefHat" size={20} color="var(--color-accent)" />
          <span>Meal Prep Tips</span>
        </h3>
        <div className="space-y-3">
          <div className="flex items-start space-x-3 p-3 bg-success/10 rounded-lg">
            <Icon name="Clock" size={16} color="var(--color-success)" className="mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-body-sm font-medium text-foreground">Batch Cooking Sunday</p>
              <p className="text-caption text-muted-foreground">
                Prepare grains, proteins, and chopped vegetables in advance to save time during the week.
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3 p-3 bg-warning/10 rounded-lg">
            <Icon name="Refrigerator" size={16} color="var(--color-warning)" className="mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-body-sm font-medium text-foreground">Smart Storage</p>
              <p className="text-caption text-muted-foreground">
                Store prepped ingredients in glass containers and label with dates for optimal freshness.
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3 p-3 bg-primary/10 rounded-lg">
            <Icon name="Repeat" size={16} color="var(--color-primary)" className="mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-body-sm font-medium text-foreground">Leftover Magic</p>
              <p className="text-caption text-muted-foreground">
                Plan meals that can be repurposed - roasted chicken becomes salad protein the next day.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;