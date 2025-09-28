import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PrivacyControls = ({ settings, onUpdateSettings }) => {
  const [localSettings, setLocalSettings] = useState(settings);
  const [isEditing, setIsEditing] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);

  const privacyOptions = [
    {
      id: 'recipeSharing',
      title: 'Recipe Sharing',
      description: 'Allow others to see recipes you\'ve shared publicly',
      icon: 'Share2',
      enabled: localSettings?.recipeSharing || false
    },
    {
      id: 'cookingHistory',
      title: 'Cooking History Visibility',
      description: 'Make your cooking achievements visible to other users',
      icon: 'History',
      enabled: localSettings?.cookingHistory || false
    },
    {
      id: 'profileDiscovery',
      title: 'Profile Discovery',
      description: 'Allow other users to find and follow your cooking profile',
      icon: 'Search',
      enabled: localSettings?.profileDiscovery || false
    },
    {
      id: 'recipeRecommendations',
      title: 'Personalized Recommendations',
      description: 'Use your cooking data to improve AI recipe suggestions',
      icon: 'Target',
      enabled: localSettings?.recipeRecommendations !== false
    },
    {
      id: 'analyticsData',
      title: 'Analytics & Usage Data',
      description: 'Help improve the app by sharing anonymous usage statistics',
      icon: 'BarChart3',
      enabled: localSettings?.analyticsData !== false
    },
    {
      id: 'marketingCommunications',
      title: 'Marketing Communications',
      description: 'Receive updates about new features and cooking tips',
      icon: 'Mail',
      enabled: localSettings?.marketingCommunications || false
    }
  ];

  const dataRetentionOptions = [
    { id: '1month', label: '1 Month', value: 30 },
    { id: '3months', label: '3 Months', value: 90 },
    { id: '6months', label: '6 Months', value: 180 },
    { id: '1year', label: '1 Year', value: 365 },
    { id: 'indefinite', label: 'Indefinite', value: -1 }
  ];

  const handlePrivacyToggle = (optionId, enabled) => {
    setLocalSettings(prev => ({
      ...prev,
      [optionId]: enabled
    }));
  };

  const handleDataRetentionChange = (value) => {
    setLocalSettings(prev => ({
      ...prev,
      dataRetention: value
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

  const handleExportData = () => {
    // Mock data export functionality
    const exportData = {
      profile: {
        name: "Sarah Johnson",
        email: "sarah.johnson@email.com",
        memberSince: "2024-01-15"
      },
      preferences: localSettings,
      cookingHistory: {
        totalRecipes: 67,
        favoriteRecipes: 23,
        achievements: 6
      },
      exportDate: new Date()?.toISOString()
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'culinary-ai-data-export.json';
    link?.click();
    URL.revokeObjectURL(url);
    setShowExportModal(false);
  };

  const handleDeleteAccount = () => {
    // Mock account deletion - in real app, this would show a confirmation modal
    alert('Account deletion would require additional confirmation steps in a real application.');
  };

  const handleClearHistory = () => {
    // Mock history clearing
    if (window.confirm('Are you sure you want to clear your cooking history? This action cannot be undone.')) {
      alert('Cooking history cleared successfully.');
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-error rounded-full flex items-center justify-center">
            <Icon name="Shield" size={24} color="var(--color-error-foreground)" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Privacy & Data Controls</h2>
            <p className="text-sm text-muted-foreground">Manage your privacy settings and data usage</p>
          </div>
        </div>
        {!isEditing && (
          <Button
            variant="outline"
            iconName="Edit"
            iconPosition="left"
            onClick={() => setIsEditing(true)}
          >
            Edit Privacy
          </Button>
        )}
      </div>
      <div className="space-y-8">
        {/* Privacy Options */}
        <div>
          <h3 className="text-lg font-medium text-foreground mb-4 flex items-center space-x-2">
            <Icon name="Lock" size={20} />
            <span>Privacy Settings</span>
          </h3>
          <div className="space-y-4">
            {privacyOptions?.map((option) => (
              <div key={option?.id} className="flex items-start justify-between p-4 bg-muted/30 rounded-lg">
                <div className="flex items-start space-x-3 flex-1">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mt-1">
                    <Icon name={option?.icon} size={16} color="var(--color-primary)" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground">{option?.title}</h4>
                    <p className="text-sm text-muted-foreground">{option?.description}</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer ml-4">
                  <input
                    type="checkbox"
                    checked={option?.enabled}
                    onChange={(e) => handlePrivacyToggle(option?.id, e?.target?.checked)}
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

        {/* Data Retention */}
        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-medium text-foreground mb-4 flex items-center space-x-2">
            <Icon name="Database" size={20} />
            <span>Data Retention</span>
          </h3>
          <div className="p-4 bg-muted/30 rounded-lg">
            <p className="text-sm text-muted-foreground mb-4">
              Choose how long we keep your cooking data and preferences
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
              {dataRetentionOptions?.map((option) => (
                <label key={option?.id} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="dataRetention"
                    value={option?.value}
                    checked={localSettings?.dataRetention === option?.value}
                    onChange={(e) => handleDataRetentionChange(parseInt(e?.target?.value))}
                    disabled={!isEditing}
                    className="w-4 h-4 text-primary bg-background border-border focus:ring-primary focus:ring-2 disabled:cursor-not-allowed"
                  />
                  <span className="text-sm text-foreground">{option?.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-medium text-foreground mb-4 flex items-center space-x-2">
            <Icon name="Download" size={20} />
            <span>Data Management</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-muted/30 rounded-lg">
              <h4 className="font-medium text-foreground mb-2">Export Your Data</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Download a copy of all your data including preferences, cooking history, and achievements
              </p>
              <Button
                variant="outline"
                iconName="Download"
                iconPosition="left"
                onClick={() => setShowExportModal(true)}
                className="w-full"
              >
                Export Data
              </Button>
            </div>
            
            <div className="p-4 bg-muted/30 rounded-lg">
              <h4 className="font-medium text-foreground mb-2">Clear Cooking History</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Remove all your cooking history while keeping your account and preferences
              </p>
              <Button
                variant="outline"
                iconName="Trash2"
                iconPosition="left"
                onClick={handleClearHistory}
                className="w-full"
              >
                Clear History
              </Button>
            </div>
          </div>
        </div>

        {/* Account Deletion */}
        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-medium text-error mb-4 flex items-center space-x-2">
            <Icon name="AlertTriangle" size={20} color="var(--color-error)" />
            <span>Danger Zone</span>
          </h3>
          <div className="p-4 bg-error/5 border border-error/20 rounded-lg">
            <h4 className="font-medium text-error mb-2">Delete Account</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Permanently delete your account and all associated data. This action cannot be undone.
            </p>
            <Button
              variant="destructive"
              iconName="Trash2"
              iconPosition="left"
              onClick={handleDeleteAccount}
            >
              Delete Account
            </Button>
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
      {/* Export Modal */}
      {showExportModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg border border-border p-6 max-w-md w-full">
            <div className="flex items-center space-x-3 mb-4">
              <Icon name="Download" size={24} color="var(--color-primary)" />
              <h3 className="text-lg font-semibold text-foreground">Export Your Data</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              Your data will be exported as a JSON file containing your profile information, 
              preferences, cooking history, and achievements.
            </p>
            <div className="flex items-center space-x-4">
              <Button
                variant="default"
                iconName="Download"
                iconPosition="left"
                onClick={handleExportData}
              >
                Download Data
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowExportModal(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PrivacyControls;