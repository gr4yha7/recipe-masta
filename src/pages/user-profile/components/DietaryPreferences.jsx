import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const DietaryPreferences = ({ preferences, onUpdatePreferences }) => {
  const [localPreferences, setLocalPreferences] = useState(preferences);
  const [isEditing, setIsEditing] = useState(false);

  const dietaryRestrictions = [
    { id: 'vegetarian', label: 'Vegetarian', description: 'No meat or fish' },
    { id: 'vegan', label: 'Vegan', description: 'No animal products' },
    { id: 'glutenFree', label: 'Gluten-Free', description: 'No gluten-containing ingredients' },
    { id: 'keto', label: 'Ketogenic', description: 'Low-carb, high-fat diet' },
    { id: 'paleo', label: 'Paleo', description: 'Whole foods, no processed items' },
    { id: 'dairyFree', label: 'Dairy-Free', description: 'No dairy products' },
    { id: 'nutFree', label: 'Nut-Free', description: 'No nuts or nut products' },
    { id: 'lowSodium', label: 'Low Sodium', description: 'Reduced salt content' }
  ];

  const allergens = [
    { id: 'nuts', label: 'Tree Nuts', severity: 'high' },
    { id: 'peanuts', label: 'Peanuts', severity: 'high' },
    { id: 'shellfish', label: 'Shellfish', severity: 'medium' },
    { id: 'fish', label: 'Fish', severity: 'medium' },
    { id: 'eggs', label: 'Eggs', severity: 'low' },
    { id: 'soy', label: 'Soy', severity: 'low' },
    { id: 'sesame', label: 'Sesame', severity: 'medium' }
  ];

  const cuisinePreferences = [
    { id: 'italian', label: 'Italian', intensity: localPreferences?.cuisineIntensity?.italian || 3 },
    { id: 'asian', label: 'Asian', intensity: localPreferences?.cuisineIntensity?.asian || 3 },
    { id: 'mexican', label: 'Mexican', intensity: localPreferences?.cuisineIntensity?.mexican || 3 },
    { id: 'indian', label: 'Indian', intensity: localPreferences?.cuisineIntensity?.indian || 3 },
    { id: 'mediterranean', label: 'Mediterranean', intensity: localPreferences?.cuisineIntensity?.mediterranean || 3 },
    { id: 'american', label: 'American', intensity: localPreferences?.cuisineIntensity?.american || 3 }
  ];

  const handleRestrictionChange = (restrictionId, checked) => {
    setLocalPreferences(prev => ({
      ...prev,
      restrictions: checked 
        ? [...prev?.restrictions, restrictionId]
        : prev?.restrictions?.filter(id => id !== restrictionId)
    }));
  };

  const handleAllergenChange = (allergenId, checked) => {
    setLocalPreferences(prev => ({
      ...prev,
      allergens: checked 
        ? [...prev?.allergens, allergenId]
        : prev?.allergens?.filter(id => id !== allergenId)
    }));
  };

  const handleCuisineIntensityChange = (cuisineId, intensity) => {
    setLocalPreferences(prev => ({
      ...prev,
      cuisineIntensity: {
        ...prev?.cuisineIntensity,
        [cuisineId]: intensity
      }
    }));
  };

  const handleSave = () => {
    onUpdatePreferences(localPreferences);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setLocalPreferences(preferences);
    setIsEditing(false);
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-error';
      case 'medium': return 'text-warning';
      case 'low': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-success rounded-full flex items-center justify-center">
            <Icon name="Leaf" size={24} color="var(--color-success-foreground)" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Dietary Preferences</h2>
            <p className="text-sm text-muted-foreground">Customize your dietary restrictions and preferences</p>
          </div>
        </div>
        {!isEditing && (
          <Button
            variant="outline"
            iconName="Edit"
            iconPosition="left"
            onClick={() => setIsEditing(true)}
          >
            Edit Preferences
          </Button>
        )}
      </div>
      <div className="space-y-8">
        {/* Dietary Restrictions */}
        <div>
          <h3 className="text-lg font-medium text-foreground mb-4 flex items-center space-x-2">
            <Icon name="Shield" size={20} />
            <span>Dietary Restrictions</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dietaryRestrictions?.map((restriction) => (
              <Checkbox
                key={restriction?.id}
                label={restriction?.label}
                description={restriction?.description}
                checked={localPreferences?.restrictions?.includes(restriction?.id)}
                onChange={(e) => handleRestrictionChange(restriction?.id, e?.target?.checked)}
                disabled={!isEditing}
              />
            ))}
          </div>
        </div>

        {/* Allergen Alerts */}
        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-medium text-foreground mb-4 flex items-center space-x-2">
            <Icon name="AlertTriangle" size={20} />
            <span>Allergen Alerts</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {allergens?.map((allergen) => (
              <div key={allergen?.id} className="flex items-center space-x-3">
                <Checkbox
                  checked={localPreferences?.allergens?.includes(allergen?.id)}
                  onChange={(e) => handleAllergenChange(allergen?.id, e?.target?.checked)}
                  disabled={!isEditing}
                />
                <div className="flex-1">
                  <span className="text-sm font-medium text-foreground">{allergen?.label}</span>
                  <span className={`ml-2 text-xs ${getSeverityColor(allergen?.severity)}`}>
                    ({allergen?.severity} risk)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cuisine Preferences */}
        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-medium text-foreground mb-4 flex items-center space-x-2">
            <Icon name="Globe" size={20} />
            <span>Cuisine Preferences</span>
          </h3>
          <div className="space-y-4">
            {cuisinePreferences?.map((cuisine) => (
              <div key={cuisine?.id} className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">{cuisine?.label}</span>
                <div className="flex items-center space-x-4">
                  <span className="text-xs text-muted-foreground">Low</span>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={localPreferences?.cuisineIntensity?.[cuisine?.id] || 3}
                    onChange={(e) => handleCuisineIntensityChange(cuisine?.id, parseInt(e?.target?.value))}
                    disabled={!isEditing}
                    className="w-24 h-2 bg-muted rounded-lg appearance-none cursor-pointer disabled:cursor-not-allowed"
                  />
                  <span className="text-xs text-muted-foreground">High</span>
                  <span className="text-sm font-medium text-primary w-8 text-center">
                    {localPreferences?.cuisineIntensity?.[cuisine?.id] || 3}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {isEditing && (
          <div className="flex items-center space-x-4 pt-6 border-t border-border">
            <Button
              variant="default"
              iconName="Save"
              iconPosition="left"
              onClick={handleSave}
            >
              Save Preferences
            </Button>
            <Button
              variant="outline"
              iconName="X"
              iconPosition="left"
              onClick={handleCancel}
            >
              Cancel
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DietaryPreferences;