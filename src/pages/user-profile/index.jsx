import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import AccountSection from './components/AccountSection';
import DietaryPreferences from './components/DietaryPreferences';
import CookingProfile from './components/CookingProfile';
import CookingStats from './components/CookingStats';
import NotificationSettings from './components/NotificationSettings';
import PrivacyControls from './components/PrivacyControls';

const UserProfile = () => {
  // Mock user profile data
  const [userProfile, setUserProfile] = useState({
    displayName: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    memberSince: "January 15, 2024",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
  });

  // Mock dietary preferences
  const [dietaryPreferences, setDietaryPreferences] = useState({
    restrictions: ['vegetarian', 'glutenFree'],
    allergens: ['nuts', 'shellfish'],
    cuisineIntensity: {
      italian: 4,
      asian: 5,
      mexican: 3,
      indian: 2,
      mediterranean: 4,
      american: 3
    }
  });

  // Mock cooking profile
  const [cookingProfile, setCookingProfile] = useState({
    skillLevel: 'intermediate',
    timePreferences: ['quick', 'standard'],
    maxCookingTime: 60,
    cookingGoals: ['healthyEating', 'skillImprovement', 'familyMeals']
  });

  // Mock cooking statistics
  const cookingStats = {
    totalRecipes: 67,
    favoriteRecipes: 23,
    currentStreak: 5,
    avgCookingTime: 42,
    favoriteCuisines: [
      { name: 'Italian', count: 18 },
      { name: 'Asian', count: 15 },
      { name: 'Mediterranean', count: 12 },
      { name: 'Mexican', count: 8 },
      { name: 'Indian', count: 6 }
    ],
    mostCookedRecipes: [
      { name: 'Spaghetti Carbonara', count: 8, lastCooked: '2024-09-25' },
      { name: 'Chicken Stir Fry', count: 6, lastCooked: '2024-09-23' },
      { name: 'Greek Salad', count: 5, lastCooked: '2024-09-20' },
      { name: 'Beef Tacos', count: 4, lastCooked: '2024-09-18' }
    ]
  };

  // Mock notification settings
  const [notificationSettings, setNotificationSettings] = useState({
    aiChat: {
      dailyReminder: true,
      mealPlanReminder: false,
      recipeUpdates: true
    },
    mealPlanning: {
      weeklyPlan: true,
      shoppingList: true,
      mealPrep: false
    },
    ingredients: {
      expirationWarnings: true,
      lowStock: false,
      shoppingReminders: true
    },
    cooking: {
      timerAlerts: true,
      stepReminders: false,
      tipsSuggestions: true
    },
    social: {
      recipeShares: false,
      communityUpdates: false,
      achievements: true
    },
    deliveryMethods: {
      push: true,
      email: true,
      sms: false
    },
    quietHours: {
      enabled: true,
      startTime: '22:00',
      endTime: '08:00'
    }
  });

  // Mock privacy settings
  const [privacySettings, setPrivacySettings] = useState({
    recipeSharing: false,
    cookingHistory: false,
    profileDiscovery: false,
    recipeRecommendations: true,
    analyticsData: true,
    marketingCommunications: false,
    dataRetention: 365
  });

  const handleUpdateProfile = (updatedProfile) => {
    setUserProfile(prev => ({ ...prev, ...updatedProfile }));
    // Mock success notification
    alert('Profile updated successfully!');
  };

  const handleUpdateDietaryPreferences = (updatedPreferences) => {
    setDietaryPreferences(updatedPreferences);
    alert('Dietary preferences updated successfully!');
  };

  const handleUpdateCookingProfile = (updatedProfile) => {
    setCookingProfile(updatedProfile);
    alert('Cooking profile updated successfully!');
  };

  const handleUpdateNotificationSettings = (updatedSettings) => {
    setNotificationSettings(updatedSettings);
    alert('Notification settings updated successfully!');
  };

  const handleUpdatePrivacySettings = (updatedSettings) => {
    setPrivacySettings(updatedSettings);
    alert('Privacy settings updated successfully!');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Main Content */}
      <main className="pt-16 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-foreground">
                  {userProfile?.displayName?.split(' ')?.map(n => n?.[0])?.join('')}
                </span>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">{userProfile?.displayName}</h1>
                <p className="text-muted-foreground">Member since {userProfile?.memberSince}</p>
              </div>
            </div>
            <p className="text-lg text-muted-foreground">
              Manage your account settings, dietary preferences, and cooking profile for personalized AI recipe recommendations.
            </p>
          </div>

          {/* Profile Sections */}
          <div className="space-y-8">
            {/* Account Information */}
            <AccountSection 
              userProfile={userProfile}
              onUpdateProfile={handleUpdateProfile}
            />

            {/* Two Column Layout for Desktop */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-8">
                <DietaryPreferences 
                  preferences={dietaryPreferences}
                  onUpdatePreferences={handleUpdateDietaryPreferences}
                />
                
                <NotificationSettings 
                  settings={notificationSettings}
                  onUpdateSettings={handleUpdateNotificationSettings}
                />
              </div>

              {/* Right Column */}
              <div className="space-y-8">
                <CookingProfile 
                  profile={cookingProfile}
                  onUpdateProfile={handleUpdateCookingProfile}
                />
                
                <CookingStats stats={cookingStats} />
              </div>
            </div>

            {/* Full Width Privacy Controls */}
            <PrivacyControls 
              settings={privacySettings}
              onUpdateSettings={handleUpdatePrivacySettings}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserProfile;