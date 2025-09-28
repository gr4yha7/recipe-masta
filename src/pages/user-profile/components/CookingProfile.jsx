import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CookingProfile = ({ profile, onUpdateProfile }) => {
  const [localProfile, setLocalProfile] = useState(profile);
  const [isEditing, setIsEditing] = useState(false);

  const skillLevels = [
    { 
      id: 'beginner', 
      label: 'Beginner', 
      description: 'Simple recipes with basic techniques',
      icon: 'BookOpen'
    },
    { 
      id: 'intermediate', 
      label: 'Intermediate', 
      description: 'Moderate complexity with some advanced techniques',
      icon: 'ChefHat'
    },
    { 
      id: 'advanced', 
      label: 'Advanced', 
      description: 'Complex recipes with professional techniques',
      icon: 'Award'
    },
    { 
      id: 'expert', 
      label: 'Expert', 
      description: 'Master-level cooking with innovative approaches',
      icon: 'Crown'
    }
  ];

  const timePreferences = [
    { id: 'quick', label: 'Quick Meals', description: '15-30 minutes', range: [15, 30] },
    { id: 'standard', label: 'Standard Prep', description: '30-60 minutes', range: [30, 60] },
    { id: 'elaborate', label: 'Elaborate Cooking', description: '60+ minutes', range: [60, 120] }
  ];

  const cookingGoals = [
    { id: 'healthyEating', label: 'Healthy Eating', icon: 'Heart' },
    { id: 'skillImprovement', label: 'Skill Improvement', icon: 'TrendingUp' },
    { id: 'familyMeals', label: 'Family Meals', icon: 'Users' },
    { id: 'entertaining', label: 'Entertaining', icon: 'PartyPopper' },
    { id: 'budgetFriendly', label: 'Budget-Friendly', icon: 'DollarSign' },
    { id: 'timeEfficient', label: 'Time Efficient', icon: 'Clock' }
  ];

  const handleSkillLevelChange = (skillLevel) => {
    setLocalProfile(prev => ({
      ...prev,
      skillLevel
    }));
  };

  const handleTimePreferenceChange = (timeId, checked) => {
    setLocalProfile(prev => ({
      ...prev,
      timePreferences: checked 
        ? [...prev?.timePreferences, timeId]
        : prev?.timePreferences?.filter(id => id !== timeId)
    }));
  };

  const handleGoalChange = (goalId, checked) => {
    setLocalProfile(prev => ({
      ...prev,
      cookingGoals: checked 
        ? [...prev?.cookingGoals, goalId]
        : prev?.cookingGoals?.filter(id => id !== goalId)
    }));
  };

  const handleMaxCookingTimeChange = (time) => {
    setLocalProfile(prev => ({
      ...prev,
      maxCookingTime: time
    }));
  };

  const handleSave = () => {
    onUpdateProfile(localProfile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setLocalProfile(profile);
    setIsEditing(false);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
            <Icon name="ChefHat" size={24} color="var(--color-accent-foreground)" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Cooking Profile</h2>
            <p className="text-sm text-muted-foreground">Set your cooking skill level and preferences</p>
          </div>
        </div>
        {!isEditing && (
          <Button
            variant="outline"
            iconName="Edit"
            iconPosition="left"
            onClick={() => setIsEditing(true)}
          >
            Edit Profile
          </Button>
        )}
      </div>
      <div className="space-y-8">
        {/* Skill Level */}
        <div>
          <h3 className="text-lg font-medium text-foreground mb-4 flex items-center space-x-2">
            <Icon name="Target" size={20} />
            <span>Cooking Skill Level</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skillLevels?.map((skill) => (
              <div
                key={skill?.id}
                className={`
                  p-4 rounded-lg border-2 cursor-pointer transition-all duration-200
                  ${localProfile?.skillLevel === skill?.id 
                    ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                  }
                  ${!isEditing ? 'cursor-default' : ''}
                `}
                onClick={() => isEditing && handleSkillLevelChange(skill?.id)}
              >
                <div className="flex items-start space-x-3">
                  <div className={`
                    w-10 h-10 rounded-lg flex items-center justify-center
                    ${localProfile?.skillLevel === skill?.id ? 'bg-primary' : 'bg-muted'}
                  `}>
                    <Icon 
                      name={skill?.icon} 
                      size={20} 
                      color={localProfile?.skillLevel === skill?.id ? 'var(--color-primary-foreground)' : 'var(--color-muted-foreground)'}
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground">{skill?.label}</h4>
                    <p className="text-sm text-muted-foreground">{skill?.description}</p>
                  </div>
                  {localProfile?.skillLevel === skill?.id && (
                    <Icon name="Check" size={20} color="var(--color-primary)" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Time Preferences */}
        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-medium text-foreground mb-4 flex items-center space-x-2">
            <Icon name="Clock" size={20} />
            <span>Time Preferences</span>
          </h3>
          <div className="space-y-4">
            {timePreferences?.map((time) => (
              <div key={time?.id} className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id={time?.id}
                  checked={localProfile?.timePreferences?.includes(time?.id)}
                  onChange={(e) => handleTimePreferenceChange(time?.id, e?.target?.checked)}
                  disabled={!isEditing}
                  className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2 disabled:cursor-not-allowed"
                />
                <label htmlFor={time?.id} className="flex-1 cursor-pointer">
                  <div className="font-medium text-foreground">{time?.label}</div>
                  <div className="text-sm text-muted-foreground">{time?.description}</div>
                </label>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <label className="block text-sm font-medium text-foreground mb-2">
              Maximum Cooking Time (minutes)
            </label>
            <div className="flex items-center space-x-4">
              <input
                type="range"
                min="15"
                max="180"
                step="15"
                value={localProfile?.maxCookingTime}
                onChange={(e) => handleMaxCookingTimeChange(parseInt(e?.target?.value))}
                disabled={!isEditing}
                className="flex-1 h-2 bg-muted rounded-lg appearance-none cursor-pointer disabled:cursor-not-allowed"
              />
              <span className="text-sm font-medium text-primary w-16 text-center">
                {localProfile?.maxCookingTime} min
              </span>
            </div>
          </div>
        </div>

        {/* Cooking Goals */}
        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-medium text-foreground mb-4 flex items-center space-x-2">
            <Icon name="Target" size={20} />
            <span>Cooking Goals</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cookingGoals?.map((goal) => (
              <div key={goal?.id} className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id={goal?.id}
                  checked={localProfile?.cookingGoals?.includes(goal?.id)}
                  onChange={(e) => handleGoalChange(goal?.id, e?.target?.checked)}
                  disabled={!isEditing}
                  className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2 disabled:cursor-not-allowed"
                />
                <label htmlFor={goal?.id} className="flex items-center space-x-2 cursor-pointer">
                  <Icon name={goal?.icon} size={16} color="var(--color-muted-foreground)" />
                  <span className="text-sm font-medium text-foreground">{goal?.label}</span>
                </label>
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
              Save Profile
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

export default CookingProfile;