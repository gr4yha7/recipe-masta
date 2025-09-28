import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RegistrationForm from './components/RegistrationForm';
import SocialRegistration from './components/SocialRegistration';
import CookingPreferences from './components/CookingPreferences';

const Register = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState('registration'); // 'registration', 'preferences'
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState(null);

  // Mock credentials for testing
  const mockCredentials = {
    email: "chef@culinaryai.com",
    password: "CookingMaster123",
    displayName: "Master Chef"
  };

  const handleRegistrationSubmit = async (formData) => {
    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock validation - check if email already exists
      if (formData?.email === "existing@example.com") {
        alert("This email is already registered. Please use a different email or sign in.");
        setLoading(false);
        return;
      }

      // Store user data and proceed to preferences
      setUserData(formData);
      setCurrentStep('preferences');
      
    } catch (error) {
      console.error('Registration error:', error);
      alert("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSocialRegister = async (provider) => {
    setLoading(true);
    
    try {
      // Simulate social registration
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock social user data
      const socialUserData = {
        email: `user@${provider}.com`,
        displayName: `${provider?.charAt(0)?.toUpperCase() + provider?.slice(1)} User`,
        provider: provider
      };
      
      setUserData(socialUserData);
      setCurrentStep('preferences');
      
    } catch (error) {
      console.error('Social registration error:', error);
      alert(`${provider?.charAt(0)?.toUpperCase() + provider?.slice(1)} registration failed. Please try again.`);
    } finally {
      setLoading(false);
    }
  };

  const handlePreferencesSubmit = async (preferences) => {
    setLoading(true);
    
    try {
      // Simulate saving preferences
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Store complete user profile in localStorage (mock)
      const completeProfile = {
        ...userData,
        preferences,
        registrationDate: new Date()?.toISOString(),
        id: Math.random()?.toString(36)?.substr(2, 9)
      };
      
      localStorage.setItem('culinaryai_user', JSON.stringify(completeProfile));
      localStorage.setItem('culinaryai_auth', 'true');
      
      // Navigate to main app
      navigate('/ai-chat-interface');
      
    } catch (error) {
      console.error('Preferences save error:', error);
      alert("Failed to save preferences. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSkipPreferences = () => {
    // Save user without preferences
    const basicProfile = {
      ...userData,
      preferences: {},
      registrationDate: new Date()?.toISOString(),
      id: Math.random()?.toString(36)?.substr(2, 9)
    };
    
    localStorage.setItem('culinaryai_user', JSON.stringify(basicProfile));
    localStorage.setItem('culinaryai_auth', 'true');
    
    navigate('/ai-chat-interface');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Progress Indicator */}
      <div className="bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-center space-x-4">
            <div className={`
              flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium
              ${currentStep === 'registration' ?'bg-primary text-primary-foreground' :'bg-success text-success-foreground'
              }
            `}>
              1
            </div>
            <div className={`
              h-1 w-16 rounded-full
              ${currentStep === 'preferences' ? 'bg-primary' : 'bg-border'}
            `}></div>
            <div className={`
              flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium
              ${currentStep === 'preferences' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground'
              }
            `}>
              2
            </div>
          </div>
          <div className="flex justify-center mt-2">
            <div className="text-center">
              <p className="text-sm font-medium text-foreground">
                {currentStep === 'registration' ? 'Create Account' : 'Set Preferences'}
              </p>
              <p className="text-xs text-muted-foreground">
                {currentStep === 'registration' ?'Enter your basic information' :'Customize your cooking experience'
                }
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-4xl">
          {currentStep === 'registration' ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Registration Form */}
              <div className="order-2 lg:order-1">
                <RegistrationForm 
                  onSubmit={handleRegistrationSubmit}
                  loading={loading}
                />
              </div>
              
              {/* Social Registration */}
              <div className="order-1 lg:order-2">
                <SocialRegistration 
                  onSocialRegister={handleSocialRegister}
                  loading={loading}
                />
              </div>
            </div>
          ) : (
            /* Cooking Preferences */
            (<CookingPreferences 
              onPreferencesSubmit={handlePreferencesSubmit}
              onSkip={handleSkipPreferences}
              loading={loading}
            />)
          )}
        </div>
      </div>
      {/* Mock Credentials Info (Development Only) */}
      {import.meta.env?.NODE_ENV === 'development' && (
        <div className="fixed bottom-4 right-4 bg-card border border-border rounded-lg p-4 shadow-lg max-w-sm">
          <h4 className="font-medium text-foreground mb-2">Test Credentials:</h4>
          <div className="text-sm text-muted-foreground space-y-1">
            <p><strong>Email:</strong> {mockCredentials?.email}</p>
            <p><strong>Password:</strong> {mockCredentials?.password}</p>
            <p><strong>Name:</strong> {mockCredentials?.displayName}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Register;