import React, { useState } from 'react';
import { Checkbox, CheckboxGroup } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const CookingPreferences = ({ onPreferencesSubmit, onSkip, loading }) => {
  const [preferences, setPreferences] = useState({
    dietaryPreferences: [],
    skillLevel: '',
    preferredMealTypes: [],
    allergens: [],
    cookingTimePreference: '',
    cuisinePreferences: []
  });

  const [expandedSections, setExpandedSections] = useState({
    dietary: true,
    skill: true,
    meals: false,
    allergens: false,
    time: false,
    cuisine: false
  });

  const dietaryOptions = [
    { value: 'vegetarian', label: 'Vegetarian' },
    { value: 'vegan', label: 'Vegan' },
    { value: 'gluten-free', label: 'Gluten-Free' },
    { value: 'keto', label: 'Keto' },
    { value: 'paleo', label: 'Paleo' },
    { value: 'dairy-free', label: 'Dairy-Free' },
    { value: 'low-carb', label: 'Low-Carb' },
    { value: 'mediterranean', label: 'Mediterranean' }
  ];

  const skillLevelOptions = [
    { value: 'beginner', label: 'Beginner - Just starting out' },
    { value: 'intermediate', label: 'Intermediate - Some experience' },
    { value: 'advanced', label: 'Advanced - Confident cook' },
    { value: 'expert', label: 'Expert - Professional level' }
  ];

  const mealTypeOptions = [
    { value: 'breakfast', label: 'Breakfast' },
    { value: 'lunch', label: 'Lunch' },
    { value: 'dinner', label: 'Dinner' },
    { value: 'snacks', label: 'Snacks' },
    { value: 'desserts', label: 'Desserts' },
    { value: 'appetizers', label: 'Appetizers' }
  ];

  const allergenOptions = [
    { value: 'nuts', label: 'Tree Nuts' },
    { value: 'peanuts', label: 'Peanuts' },
    { value: 'shellfish', label: 'Shellfish' },
    { value: 'fish', label: 'Fish' },
    { value: 'eggs', label: 'Eggs' },
    { value: 'soy', label: 'Soy' },
    { value: 'sesame', label: 'Sesame' }
  ];

  const timePreferenceOptions = [
    { value: 'quick', label: 'Quick Meals (15-30 minutes)' },
    { value: 'standard', label: 'Standard Prep (30-60 minutes)' },
    { value: 'elaborate', label: 'Elaborate Cooking (1+ hours)' },
    { value: 'mixed', label: 'Mixed - Depends on mood' }
  ];

  const cuisineOptions = [
    { value: 'italian', label: 'Italian' },
    { value: 'mexican', label: 'Mexican' },
    { value: 'asian', label: 'Asian' },
    { value: 'indian', label: 'Indian' },
    { value: 'mediterranean', label: 'Mediterranean' },
    { value: 'american', label: 'American' },
    { value: 'french', label: 'French' },
    { value: 'thai', label: 'Thai' }
  ];

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev?.[section]
    }));
  };

  const handleCheckboxChange = (field, value, checked) => {
    setPreferences(prev => ({
      ...prev,
      [field]: checked 
        ? [...prev?.[field], value]
        : prev?.[field]?.filter(item => item !== value)
    }));
  };

  const handleSelectChange = (field, value) => {
    setPreferences(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    onPreferencesSubmit(preferences);
  };

  const PreferenceSection = ({ title, section, children, icon }) => (
    <div className="border border-border rounded-lg overflow-hidden">
      <button
        type="button"
        onClick={() => toggleSection(section)}
        className="w-full px-6 py-4 bg-card hover:bg-muted transition-colors duration-200 flex items-center justify-between"
      >
        <div className="flex items-center space-x-3">
          <Icon name={icon} size={20} color="var(--color-primary)" />
          <h3 className="text-lg font-medium text-foreground">{title}</h3>
        </div>
        <Icon 
          name={expandedSections?.[section] ? "ChevronUp" : "ChevronDown"} 
          size={20} 
          color="var(--color-muted-foreground)" 
        />
      </button>
      {expandedSections?.[section] && (
        <div className="px-6 py-4 bg-background border-t border-border animate-expand">
          {children}
        </div>
      )}
    </div>
  );

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-foreground mb-2">Customize Your Experience</h2>
        <p className="text-muted-foreground">
          Help us personalize your recipe recommendations by sharing your cooking preferences
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <PreferenceSection title="Dietary Restrictions" section="dietary" icon="Leaf">
          <CheckboxGroup label="Select any dietary restrictions you follow:">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {dietaryOptions?.map((option) => (
                <Checkbox
                  key={option?.value}
                  label={option?.label}
                  checked={preferences?.dietaryPreferences?.includes(option?.value)}
                  onChange={(e) => handleCheckboxChange('dietaryPreferences', option?.value, e?.target?.checked)}
                />
              ))}
            </div>
          </CheckboxGroup>
        </PreferenceSection>

        <PreferenceSection title="Cooking Skill Level" section="skill" icon="Award">
          <Select
            label="What's your cooking experience level?"
            options={skillLevelOptions}
            value={preferences?.skillLevel}
            onChange={(value) => handleSelectChange('skillLevel', value)}
            placeholder="Select your skill level"
          />
        </PreferenceSection>

        <PreferenceSection title="Preferred Meal Types" section="meals" icon="Clock">
          <CheckboxGroup label="What types of meals do you cook most often?">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {mealTypeOptions?.map((option) => (
                <Checkbox
                  key={option?.value}
                  label={option?.label}
                  checked={preferences?.preferredMealTypes?.includes(option?.value)}
                  onChange={(e) => handleCheckboxChange('preferredMealTypes', option?.value, e?.target?.checked)}
                />
              ))}
            </div>
          </CheckboxGroup>
        </PreferenceSection>

        <PreferenceSection title="Food Allergies" section="allergens" icon="AlertTriangle">
          <CheckboxGroup label="Do you have any food allergies we should know about?">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {allergenOptions?.map((option) => (
                <Checkbox
                  key={option?.value}
                  label={option?.label}
                  checked={preferences?.allergens?.includes(option?.value)}
                  onChange={(e) => handleCheckboxChange('allergens', option?.value, e?.target?.checked)}
                />
              ))}
            </div>
          </CheckboxGroup>
        </PreferenceSection>

        <PreferenceSection title="Cooking Time Preference" section="time" icon="Timer">
          <Select
            label="How much time do you typically prefer to spend cooking?"
            options={timePreferenceOptions}
            value={preferences?.cookingTimePreference}
            onChange={(value) => handleSelectChange('cookingTimePreference', value)}
            placeholder="Select your time preference"
          />
        </PreferenceSection>

        <PreferenceSection title="Favorite Cuisines" section="cuisine" icon="Globe">
          <CheckboxGroup label="What cuisines do you enjoy most?">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {cuisineOptions?.map((option) => (
                <Checkbox
                  key={option?.value}
                  label={option?.label}
                  checked={preferences?.cuisinePreferences?.includes(option?.value)}
                  onChange={(e) => handleCheckboxChange('cuisinePreferences', option?.value, e?.target?.checked)}
                />
              ))}
            </div>
          </CheckboxGroup>
        </PreferenceSection>

        <div className="flex flex-col sm:flex-row gap-4 pt-6">
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={onSkip}
            className="flex-1"
          >
            Skip for Now
          </Button>
          <Button
            type="submit"
            variant="default"
            size="lg"
            loading={loading}
            className="flex-1"
          >
            Save Preferences
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CookingPreferences;