import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const RegistrationForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    email: '',
    // password: '',
    // confirmPassword: '',
    name: '',
    displayName: '',
    agreeToTerms: false
  });

  const [errors, setErrors] = useState({});
  // const [showPassword, setShowPassword] = useState(false);
  // const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // if (!formData?.password) {
    //   newErrors.password = 'Password is required';
    // } else if (formData?.password?.length < 8) {
    //   newErrors.password = 'Password must be at least 8 characters long';
    // }

    // if (!formData?.confirmPassword) {
    //   newErrors.confirmPassword = 'Please confirm your password';
    // } else if (formData?.password !== formData?.confirmPassword) {
    //   newErrors.confirmPassword = 'Passwords do not match';
    // }

    if (!formData?.name) {
      newErrors.name = 'Name is required';
    } else if (formData?.name?.length < 2) {
      newErrors.name = 'Name must be at least 2 characters long';
    }

    if (!formData?.displayName) {
      newErrors.displayName = 'Display name is required';
    } else if (formData?.displayName?.length < 2) {
      newErrors.displayName = 'Display name must be at least 2 characters long';
    }

    if (!formData?.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="ChefHat" size={32} color="var(--color-primary-foreground)" />
        </div>
        <h1 className="text-3xl font-semibold text-foreground mb-2">Join RecipeMasta</h1>
        <p className="text-muted-foreground">Create your account and start your culinary journey</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="Display Name"
          type="text"
          placeholder="Enter your display name"
          value={formData?.displayName}
          onChange={(e) => handleInputChange('displayName', e?.target?.value)}
          error={errors?.displayName}
          required
        />

        <Input
          label="Name"
          type="text"
          placeholder="Enter your name"
          value={formData?.name}
          onChange={(e) => handleInputChange('name', e?.target?.value)}
          error={errors?.name}
          required
        />

        <Input
          label="Email Address"
          type="email"
          placeholder="Enter your email address"
          value={formData?.email}
          onChange={(e) => handleInputChange('email', e?.target?.value)}
          error={errors?.email}
          required
        />

        {/* <div className="relative">
          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            placeholder="Create a strong password"
            value={formData?.password}
            onChange={(e) => handleInputChange('password', e?.target?.value)}
            error={errors?.password}
            required
          />
          <button
            type="button"
            className="absolute right-3 top-9 text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setShowPassword(!showPassword)}
          >
            <Icon name={showPassword ? "EyeOff" : "Eye"} size={20} />
          </button>
        </div>

        <div className="relative">
          <Input
            label="Confirm Password"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm your password"
            value={formData?.confirmPassword}
            onChange={(e) => handleInputChange('confirmPassword', e?.target?.value)}
            error={errors?.confirmPassword}
            required
          />
          <button
            type="button"
            className="absolute right-3 top-9 text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            <Icon name={showConfirmPassword ? "EyeOff" : "Eye"} size={20} />
          </button>
        </div> */}

        <Checkbox
          label="I agree to the Terms of Service and Privacy Policy"
          checked={formData?.agreeToTerms}
          onChange={(e) => handleInputChange('agreeToTerms', e?.target?.checked)}
          error={errors?.agreeToTerms}
          required
        />

        <Button
          type="submit"
          variant="default"
          size="lg"
          fullWidth
          loading={loading}
          className="mt-8"
        >
          Create Account
        </Button>
      </form>
      <div className="mt-6 text-center">
        <p className="text-muted-foreground">
          Already have an account?{' '}
          <Link 
            to="/login" 
            className="text-primary hover:text-primary/80 font-medium transition-colors"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegistrationForm;