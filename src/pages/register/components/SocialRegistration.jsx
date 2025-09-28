import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const SocialRegistration = ({ onSocialRegister, loading }) => {
  const socialOptions = [
    {
      provider: 'google',
      label: 'Continue with Google',
      icon: 'Chrome',
      bgColor: 'bg-white',
      textColor: 'text-gray-700',
      borderColor: 'border-gray-300'
    },
    {
      provider: 'facebook',
      label: 'Continue with Facebook',
      icon: 'Facebook',
      bgColor: 'bg-blue-600',
      textColor: 'text-white',
      borderColor: 'border-blue-600'
    }
  ];

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="relative mb-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-background text-muted-foreground">Or continue with</span>
        </div>
      </div>
      <div className="space-y-3">
        {socialOptions?.map((option) => (
          <Button
            key={option?.provider}
            variant="outline"
            size="lg"
            fullWidth
            onClick={() => onSocialRegister(option?.provider)}
            disabled={loading}
            className={`
              ${option?.bgColor} ${option?.textColor} ${option?.borderColor}
              hover:opacity-90 transition-opacity duration-200
            `}
          >
            <div className="flex items-center justify-center space-x-3">
              <Icon name={option?.icon} size={20} />
              <span className="font-medium">{option?.label}</span>
            </div>
          </Button>
        ))}
      </div>
      <div className="mt-6 text-center">
        <p className="text-xs text-muted-foreground">
          By continuing, you agree to our{' '}
          <a href="#" className="text-primary hover:text-primary/80 underline">
            Terms of Service
          </a>{' '}
          and{' '}
          <a href="#" className="text-primary hover:text-primary/80 underline">
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  );
};

export default SocialRegistration;