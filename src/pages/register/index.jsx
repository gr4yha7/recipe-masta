import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RegistrationForm from './components/RegistrationForm';
// import SocialRegistration from './components/SocialRegistration';
import CookingPreferences from './components/CookingPreferences';
import { adminClient } from 'utils/sensayAPI';
import { generateKnowledgeBaseEntry } from 'utils/kbGenerator';

const KNOWLEDGE_BASE_MEALS = [
  "https://www.allrecipes.com/bulgogi-ground-beef-stir-fry-recipe-11797163",
  "https://www.allrecipes.com/ratatouille-baked-chicken-recipe-11769363",
  "https://www.allrecipes.com/recipe/284281/hawaiian-beef-teriyaki-stir-fry-bowl",
  "https://www.allrecipes.com/shiitake-mushroom-stir-fry-recipe-8722745",
  "https://www.allrecipes.com/recipe/286155/korean-ground-beef-stir-fry",
]
const Register = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState('registration'); // 'registration', 'preferences'
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState(null);

  // Mock credentials for testing
  // const mockCredentials = {
  //   email: "chef@recipemasta.com",
  //   password: "CookingMaster123",
  //   displayName: "Master Chef"
  // };

  const handleRegistrationSubmit = async (formData) => {
    setLoading(true);
    
    try {
      // Simulate API call
      // await new Promise(resolve => setTimeout(resolve, 2000));
      
      // // Mock validation - check if email already exists
      // if (formData?.email === "existing@example.com") {
      //   alert("This email is already registered. Please use a different email or sign in.");
      //   setLoading(false);
      //   return;
      // }

      // create user
      const user = await adminClient.createUser({
        email: formData?.email,
        id: formData?.displayName,
        name: formData?.name,
      })
      // console.log("user", user); // legion (userID)
      // create replica
      const replica = await adminClient.createReplica({
        name: "recipe-masta-1",
        shortDescription: "RecipeMasta is a recipes assistant & meal planner",
        greeting: "Hi, I'm RecipeMasta! How can I assist you today?",
        tags: [
          "recipes",
          "cooking",
          "chatbot",
          "meal-planning"
        ],
        slug: `${formData?.displayName?.toLowerCase()}-replica-${Date.now()}`,
        ownerID: formData?.displayName,
        llm: {
          model: "gpt-4o",
          systemMessage: "Concise, knowledgeable, empathetic and cheerful.",
        },
        voicePreviewText: "Hi, I'm RecipeMasta! How can I assist you today?",
      })
      // console.log("replica", replica?.uuid); // f44009a9-df05-45dd-bfa2-a4c7f8d6e8ba (replicaUUID)
      // set replica uuid to local storage
      try {
        if (replica?.data?.uuid) {
          localStorage.setItem('replicaUUID', replica?.data?.uuid);
        } else if (replica?.uuid) {
          localStorage.setItem('replicaUUID', replica?.uuid);
        }
      } catch {}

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

  // const handleSocialRegister = async (provider) => {
  //   setLoading(true);
    
  //   try {
  //     // Simulate social registration
  //     await new Promise(resolve => setTimeout(resolve, 1500));
      
  //     // Mock social user data
  //     const socialUserData = {
  //       email: `user@${provider}.com`,
  //       displayName: `${provider?.charAt(0)?.toUpperCase() + provider?.slice(1)} User`,
  //       provider: provider
  //     };
      
  //     setUserData(socialUserData);
  //     setCurrentStep('preferences');
      
  //   } catch (error) {
  //     console.error('Social registration error:', error);
  //     alert(`${provider?.charAt(0)?.toUpperCase() + provider?.slice(1)} registration failed. Please try again.`);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handlePreferencesSubmit = async (preferences) => {
    setLoading(true);
    
    try {
      // Simulate saving preferences
      await new Promise(resolve => setTimeout(resolve, 1500));

      const knowledgeBaseEntryText = generateKnowledgeBaseEntry({
        ...preferences,
        userId: userData?.displayName,
        name: userData?.name
      })
      console.log("knowledgeBaseEntryText", knowledgeBaseEntryText);

      // create knowledge base entry
      const storedReplicaUUID = (() => { try { return localStorage.getItem('replicaUUID'); } catch { return null; } })();
      if (storedReplicaUUID) {
        // create initial text entry
        const knowledgeBaseEntry = await adminClient.createKnowledgeEntry(storedReplicaUUID, {
          title: `${userData?.displayName}-knowledge-base`,
          text: knowledgeBaseEntryText,
        });
        console.log("knowledgeBaseEntry", knowledgeBaseEntry);

        // create knowledge base entries from URLs
        for (const url of KNOWLEDGE_BASE_MEALS) {
          try {
            await adminClient.createKnowledgeEntry(storedReplicaUUID, {
              title: `seed:${url}`,
              url,
              autoRefresh: false,
            });
          } catch (e) {
            console.warn('KB URL create failed', url, e);
          }
        }
      }
      
      // Store complete user profile in localStorage (mock)
      // const completeProfile = {
      //   ...userData,
      //   preferences,
      //   registrationDate: new Date()?.toISOString(),
      //   id: Math.random()?.toString(36)?.substr(2, 9)
      // };
      
      // localStorage.setItem('recipemasta_user', JSON.stringify(completeProfile));
      // localStorage.setItem('recipemasta_auth', 'true');
      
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
    
    localStorage.setItem('recipemasta_user', JSON.stringify(basicProfile));
    localStorage.setItem('recipemasta_auth', 'true');
    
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
            <div className="grid grid-cols-1 gap-12 items-start">
              {/* Registration Form */}
              <div className="order-2 lg:order-1">
                <RegistrationForm 
                  onSubmit={handleRegistrationSubmit}
                  loading={loading}
                />
              </div>
              
              {/* Social Registration */}
              {/* <div className="order-1 lg:order-2">
                <SocialRegistration 
                  onSocialRegister={handleSocialRegister}
                  loading={loading}
                />
              </div> */}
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
      {/* {import.meta.env?.NODE_ENV === 'development' && (
        <div className="fixed bottom-4 right-4 bg-card border border-border rounded-lg p-4 shadow-lg max-w-sm">
          <h4 className="font-medium text-foreground mb-2">Test Credentials:</h4>
          <div className="text-sm text-muted-foreground space-y-1">
            <p><strong>Email:</strong> {mockCredentials?.email}</p>
            <p><strong>Password:</strong> {mockCredentials?.password}</p>
            <p><strong>Name:</strong> {mockCredentials?.displayName}</p>
          </div>
        </div>
      )} */}
    </div>
  );
};

export default Register;