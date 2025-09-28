import React from 'react';
import Icon from '../../../components/AppIcon';

const NutritionTab = ({ nutrition, allergens, servings, originalServings }) => {
  const adjustNutritionValue = (value) => {
    const multiplier = servings / originalServings;
    const adjustedValue = value * multiplier;
    return Math.round(adjustedValue);
  };

  const getNutritionPercentage = (value, dailyValue) => {
    if (!dailyValue) return null;
    return Math.round((adjustNutritionValue(value) / dailyValue) * 100);
  };

  const allergenIcons = {
    'Gluten': 'Wheat',
    'Dairy': 'Milk',
    'Nuts': 'Nut',
    'Eggs': 'Egg',
    'Soy': 'Bean',
    'Fish': 'Fish',
    'Shellfish': 'Shell'
  };

  const macronutrients = [
    {
      name: 'Calories',
      value: nutrition?.calories,
      unit: 'kcal',
      dailyValue: 2000,
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      name: 'Protein',
      value: nutrition?.protein,
      unit: 'g',
      dailyValue: 50,
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      name: 'Carbs',
      value: nutrition?.carbohydrates,
      unit: 'g',
      dailyValue: 300,
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      name: 'Fat',
      value: nutrition?.fat,
      unit: 'g',
      dailyValue: 65,
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    }
  ];

  const micronutrients = [
    { name: 'Fiber', value: nutrition?.fiber, unit: 'g', dailyValue: 25 },
    { name: 'Sugar', value: nutrition?.sugar, unit: 'g', dailyValue: null },
    { name: 'Sodium', value: nutrition?.sodium, unit: 'mg', dailyValue: 2300 },
    { name: 'Cholesterol', value: nutrition?.cholesterol, unit: 'mg', dailyValue: 300 },
    { name: 'Vitamin C', value: nutrition?.vitaminC, unit: 'mg', dailyValue: 90 },
    { name: 'Iron', value: nutrition?.iron, unit: 'mg', dailyValue: 18 },
    { name: 'Calcium', value: nutrition?.calcium, unit: 'mg', dailyValue: 1000 }
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">
          Nutritional Information
        </h3>
        <span className="text-sm text-muted-foreground">
          Per serving ({servings} servings)
        </span>
      </div>
      {/* Macronutrients */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {macronutrients?.map((macro) => {
          const percentage = getNutritionPercentage(macro?.value, macro?.dailyValue);
          return (
            <div key={macro?.name} className={`p-4 rounded-lg ${macro?.bgColor}`}>
              <div className="text-center">
                <div className={`text-2xl font-bold ${macro?.color}`}>
                  {adjustNutritionValue(macro?.value)}
                </div>
                <div className="text-xs text-muted-foreground mb-1">
                  {macro?.unit}
                </div>
                <div className="text-sm font-medium text-foreground">
                  {macro?.name}
                </div>
                {percentage && (
                  <div className="text-xs text-muted-foreground mt-1">
                    {percentage}% DV
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {/* Micronutrients */}
      <div className="mb-8">
        <h4 className="text-md font-semibold text-foreground mb-4">
          Detailed Nutrition
        </h4>
        <div className="bg-muted rounded-lg p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {micronutrients?.map((micro) => {
              const percentage = getNutritionPercentage(micro?.value, micro?.dailyValue);
              return (
                <div key={micro?.name} className="flex items-center justify-between py-2 border-b border-border last:border-b-0">
                  <span className="text-sm text-foreground">{micro?.name}</span>
                  <div className="text-right">
                    <span className="text-sm font-medium text-foreground">
                      {adjustNutritionValue(micro?.value)} {micro?.unit}
                    </span>
                    {percentage && (
                      <div className="text-xs text-muted-foreground">
                        {percentage}% DV
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {/* Allergens */}
      {allergens && allergens?.length > 0 && (
        <div className="mb-6">
          <h4 className="text-md font-semibold text-foreground mb-4 flex items-center">
            <Icon name="AlertTriangle" size={18} color="var(--color-warning)" className="mr-2" />
            Allergen Information
          </h4>
          <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
            <div className="flex flex-wrap gap-3">
              {allergens?.map((allergen) => (
                <div key={allergen} className="flex items-center space-x-2 bg-warning/20 px-3 py-2 rounded-full">
                  <Icon 
                    name={allergenIcons?.[allergen] || 'AlertCircle'} 
                    size={16} 
                    color="var(--color-warning)" 
                  />
                  <span className="text-sm font-medium text-warning">
                    {allergen}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-xs text-warning mt-3">
              This recipe contains the allergens listed above. Please check all ingredients carefully if you have food allergies.
            </p>
          </div>
        </div>
      )}
      {/* Daily Values Note */}
      <div className="text-xs text-muted-foreground bg-muted p-3 rounded-lg">
        <p className="mb-1">
          * Percent Daily Values (DV) are based on a 2,000 calorie diet.
        </p>
        <p>
          Your daily values may be higher or lower depending on your calorie needs.
        </p>
      </div>
      {servings !== originalServings && (
        <div className="mt-4 p-4 bg-accent/10 border border-accent/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="Info" size={16} color="var(--color-accent)" />
            <span className="text-sm text-accent font-medium">
              Nutritional values adjusted for {servings} servings (original: {originalServings})
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default NutritionTab;