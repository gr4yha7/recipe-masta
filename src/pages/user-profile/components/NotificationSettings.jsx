import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationSettings = ({ settings, onUpdateSettings }) => {
  const [localSettings, setLocalSettings] = useState(settings);
  const [isEditing, setIsEditing] = useState(false);

  const notificationCategories = [
    {
      id: 'aiChat',
      title: 'AI Chat Reminders',
      description: 'Get reminded to ask for recipe suggestions',
      icon: 'MessageCircle',
      settings: [
        { id: 'dailyReminder', label: 'Daily cooking reminder', enabled: localSettings?.aiChat?.dailyReminder || false },
        { id: 'mealPlanReminder', label: 'Meal planning reminder', enabled: localSettings?.aiChat?.mealPlanReminder || false },
        { id: 'recipeUpdates', label: 'New recipe suggestions', enabled: localSettings?.aiChat?.recipeUpdates || true }
      ]
    },
    {
      id: 'mealPlanning',
      title: 'Meal Planning Alerts',
      description: 'Stay on top of your meal planning schedule',
      icon: 'Calendar',
      settings: [
        { id: 'weeklyPlan', label: 'Weekly meal plan reminder', enabled: localSettings?.mealPlanning?.weeklyPlan || true },
        { id: 'shoppingList', label: 'Shopping list updates', enabled: localSettings?.mealPlanning?.shoppingList || true },
        { id: 'mealPrep', label: 'Meal prep reminders', enabled: localSettings?.mealPlanning?.mealPrep || false }
      ]
    },
    {
      id: 'ingredients',
      title: 'Ingredient Management',
      description: 'Track your pantry and ingredient freshness',
      icon: 'Package',
      settings: [
        { id: 'expirationWarnings', label: 'Ingredient expiration warnings', enabled: localSettings?.ingredients?.expirationWarnings || true },
        { id: 'lowStock', label: 'Low stock alerts', enabled: localSettings?.ingredients?.lowStock || false },
        { id: 'shoppingReminders', label: 'Shopping reminders', enabled: localSettings?.ingredients?.shoppingReminders || true }
      ]
    },
    {
      id: 'cooking',
      title: 'Cooking Assistance',
      description: 'Get help while cooking your recipes',
      icon: 'ChefHat',
      settings: [
        { id: 'timerAlerts', label: 'Cooking timer alerts', enabled: localSettings?.cooking?.timerAlerts || true },
        { id: 'stepReminders', label: 'Recipe step reminders', enabled: localSettings?.cooking?.stepReminders || false },
        { id: 'tipsSuggestions', label: 'Cooking tips and suggestions', enabled: localSettings?.cooking?.tipsSuggestions || true }
      ]
    },
    {
      id: 'social',
      title: 'Social & Community',
      description: 'Connect with other cooking enthusiasts',
      icon: 'Users',
      settings: [
        { id: 'recipeShares', label: 'Recipe sharing notifications', enabled: localSettings?.social?.recipeShares || false },
        { id: 'communityUpdates', label: 'Community updates', enabled: localSettings?.social?.communityUpdates || false },
        { id: 'achievements', label: 'Achievement notifications', enabled: localSettings?.social?.achievements || true }
      ]
    }
  ];

  const deliveryMethods = [
    { id: 'push', label: 'Push Notifications', icon: 'Bell', enabled: localSettings?.deliveryMethods?.push || true },
    { id: 'email', label: 'Email Notifications', icon: 'Mail', enabled: localSettings?.deliveryMethods?.email || true },
    { id: 'sms', label: 'SMS Notifications', icon: 'MessageSquare', enabled: localSettings?.deliveryMethods?.sms || false }
  ];

  const handleCategorySettingChange = (categoryId, settingId, enabled) => {
    setLocalSettings(prev => ({
      ...prev,
      [categoryId]: {
        ...prev?.[categoryId],
        [settingId]: enabled
      }
    }));
  };

  const handleDeliveryMethodChange = (methodId, enabled) => {
    setLocalSettings(prev => ({
      ...prev,
      deliveryMethods: {
        ...prev?.deliveryMethods,
        [methodId]: enabled
      }
    }));
  };

  const handleQuietHoursChange = (field, value) => {
    setLocalSettings(prev => ({
      ...prev,
      quietHours: {
        ...prev?.quietHours,
        [field]: value
      }
    }));
  };

  const handleSave = () => {
    onUpdateSettings(localSettings);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setLocalSettings(settings);
    setIsEditing(false);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-warning rounded-full flex items-center justify-center">
            <Icon name="Bell" size={24} color="var(--color-warning-foreground)" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Notification Settings</h2>
            <p className="text-sm text-muted-foreground">Customize your notification preferences</p>
          </div>
        </div>
        {!isEditing && (
          <Button
            variant="outline"
            iconName="Edit"
            iconPosition="left"
            onClick={() => setIsEditing(true)}
          >
            Edit Settings
          </Button>
        )}
      </div>
      <div className="space-y-8">
        {/* Notification Categories */}
        {notificationCategories?.map((category) => (
          <div key={category?.id} className="border-b border-border pb-6 last:border-b-0">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name={category?.icon} size={18} color="var(--color-primary)" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-foreground">{category?.title}</h3>
                <p className="text-sm text-muted-foreground">{category?.description}</p>
              </div>
            </div>
            <div className="space-y-3 ml-11">
              {category?.settings?.map((setting) => (
                <div key={setting?.id} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">{setting?.label}</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={setting?.enabled}
                      onChange={(e) => handleCategorySettingChange(category?.id, setting?.id, e?.target?.checked)}
                      disabled={!isEditing}
                      className="sr-only peer"
                    />
                    <div className={`
                      relative w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 
                      peer-focus:ring-primary/25 rounded-full peer 
                      peer-checked:after:translate-x-full peer-checked:after:border-white 
                      after:content-[''] after:absolute after:top-[2px] after:left-[2px] 
                      after:bg-white after:border-gray-300 after:border after:rounded-full 
                      after:h-5 after:w-5 after:transition-all peer-checked:bg-primary
                      ${!isEditing ? 'cursor-not-allowed opacity-50' : ''}
                    `}></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Delivery Methods */}
        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-medium text-foreground mb-4 flex items-center space-x-2">
            <Icon name="Send" size={20} />
            <span>Delivery Methods</span>
          </h3>
          <div className="space-y-4">
            {deliveryMethods?.map((method) => (
              <div key={method?.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon name={method?.icon} size={20} color="var(--color-muted-foreground)" />
                  <span className="text-sm font-medium text-foreground">{method?.label}</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={method?.enabled}
                    onChange={(e) => handleDeliveryMethodChange(method?.id, e?.target?.checked)}
                    disabled={!isEditing}
                    className="sr-only peer"
                  />
                  <div className={`
                    relative w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 
                    peer-focus:ring-primary/25 rounded-full peer 
                    peer-checked:after:translate-x-full peer-checked:after:border-white 
                    after:content-[''] after:absolute after:top-[2px] after:left-[2px] 
                    after:bg-white after:border-gray-300 after:border after:rounded-full 
                    after:h-5 after:w-5 after:transition-all peer-checked:bg-primary
                    ${!isEditing ? 'cursor-not-allowed opacity-50' : ''}
                  `}></div>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Quiet Hours */}
        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-medium text-foreground mb-4 flex items-center space-x-2">
            <Icon name="Moon" size={20} />
            <span>Quiet Hours</span>
          </h3>
          <div className="p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center space-x-4 mb-4">
              <input
                type="checkbox"
                id="enableQuietHours"
                checked={localSettings?.quietHours?.enabled || false}
                onChange={(e) => handleQuietHoursChange('enabled', e?.target?.checked)}
                disabled={!isEditing}
                className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2 disabled:cursor-not-allowed"
              />
              <label htmlFor="enableQuietHours" className="text-sm font-medium text-foreground">
                Enable quiet hours (no notifications during this time)
              </label>
            </div>
            
            {localSettings?.quietHours?.enabled && (
              <div className="grid grid-cols-2 gap-4 ml-8">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Start Time</label>
                  <input
                    type="time"
                    value={localSettings?.quietHours?.startTime || '22:00'}
                    onChange={(e) => handleQuietHoursChange('startTime', e?.target?.value)}
                    disabled={!isEditing}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-primary disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">End Time</label>
                  <input
                    type="time"
                    value={localSettings?.quietHours?.endTime || '08:00'}
                    onChange={(e) => handleQuietHoursChange('endTime', e?.target?.value)}
                    disabled={!isEditing}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-primary disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>
              </div>
            )}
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
              Save Settings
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

export default NotificationSettings;