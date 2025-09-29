import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';
import { adminClient } from 'utils/sensayAPI';

const LoginForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    displayName: '',
    rememberMe: false
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Mock credentials for testing
  // const mockCredentials = {
  //   email: 'chef@recipemasta.com',
  //   password: 'CookingMaster123'
  // };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData?.displayName) {
      newErrors.displayName = 'Display name is required';
    } else if (formData?.displayName?.length < 2) {
      newErrors.displayName = 'Display name must be at least 2 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    try {
      const userID = formData?.displayName;
      adminClient.authenticateAsUser(userID);
      const user = await adminClient.getUser(userID);
      console.log("user", user);
      if (user) {
        try {
          localStorage.setItem('userId', userID);
        } catch {}
        navigate('/ai-chat-interface');
      } else {
        setErrors({
          general: `User not found. Please create an account.`
        });
      }
    } catch (error) {
      console.error('Login error:', error);
      alert("Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
    
    // Simulate API call
    // setTimeout(() => {
    //   if (formData?.email === mockCredentials?.email && formData?.password === mockCredentials?.password) {
    //     // Store login state
    //     localStorage.setItem('isAuthenticated', 'true');
    //     localStorage.setItem('userEmail', formData?.email);
    //     if (formData?.rememberMe) {
    //       localStorage.setItem('rememberMe', 'true');
    //     }
    //     navigate('/ai-chat-interface');
    //   } else {
    //     setErrors({
    //       general: `Invalid credentials. Use email: ${mockCredentials?.email} and password: ${mockCredentials?.password}`
    //     });
    //   }
    //   setIsLoading(false);
    // }, 1500);
  };

  // const handleSocialLogin = (provider) => {
  //   setIsLoading(true);
  //   // Simulate social login
  //   setTimeout(() => {
  //     localStorage.setItem('isAuthenticated', 'true');
  //     localStorage.setItem('userEmail', `user@${provider}.com`);
  //     navigate('/ai-chat-interface');
  //   }, 1000);
  // };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-card rounded-lg shadow-soft p-8 border border-border">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="ChefHat" size={32} color="var(--color-primary-foreground)" />
          </div>
          <h1 className="text-2xl font-semibold text-foreground mb-2">Welcome Back</h1>
          <p className="text-muted-foreground">Sign in to your RecipeMasta account</p>
        </div>

        {/* Error Message */}
        {errors?.general && (
          <div className="bg-error/10 border border-error/20 rounded-md p-4 mb-6">
            <div className="flex items-start space-x-3">
              <Icon name="AlertCircle" size={20} color="var(--color-error)" className="mt-0.5 flex-shrink-0" />
              <p className="text-error text-sm">{errors?.general}</p>
            </div>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Email Address"
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData?.email}
            onChange={handleInputChange}
            error={errors?.email}
            required
            disabled={isLoading}
          />
          <Input
            label="Display Name"
            type="text"
            name="displayName"
            placeholder="Enter your display name"
            value={formData?.displayName}
            onChange={handleInputChange}
            error={errors?.displayName}
            required
          />

          <div className="flex items-center justify-between">
            <Checkbox
              label="Remember me"
              name="rememberMe"
              checked={formData?.rememberMe}
              onChange={handleInputChange}
              disabled={isLoading}
            />
            
            <Link 
              to="/forgot-password" 
              className="text-sm text-primary hover:text-primary/80 transition-colors duration-200"
            >
              Forgot password?
            </Link>
          </div>

          <Button
            type="submit"
            variant="default"
            fullWidth
            loading={isLoading}
            disabled={isLoading}
          >
            Sign In
          </Button>
        </form>

        {/* Divider */}
        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-card text-muted-foreground">Or continue with</span>
          </div>
        </div>

        {/* Social Login */}
        {/* <div className="space-y-3">
          <Button
            variant="outline"
            fullWidth
            onClick={() => handleSocialLogin('google')}
            disabled={isLoading}
            iconName="Chrome"
            iconPosition="left"
          >
            Continue with Google
          </Button>
          
          <Button
            variant="outline"
            fullWidth
            onClick={() => handleSocialLogin('facebook')}
            disabled={isLoading}
            iconName="Facebook"
            iconPosition="left"
          >
            Continue with Facebook
          </Button>
        </div> */}

        {/* Sign Up Link */}
        <div className="text-center mt-8 pt-6 border-t border-border">
          <p className="text-muted-foreground">
            Don't have an account?{' '}
            <Link 
              to="/register" 
              className="text-primary hover:text-primary/80 font-medium transition-colors duration-200"
            >
              Create one now
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;