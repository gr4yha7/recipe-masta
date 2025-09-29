import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const LoginHeader = () => {
  return (
    <div className="relative z-10 w-full">
      <div className="flex items-center justify-between p-6">
        {/* Logo */}
        <Link 
          to="/ai-chat-interface" 
          className="flex items-center space-x-2 hover:opacity-80 transition-opacity duration-200"
        >
          <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center">
            <Icon name="ChefHat" size={24} color="var(--color-primary-foreground)" />
          </div>
          <span className="font-semibold text-xl text-foreground">
            RecipeMasta
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden sm:flex items-center space-x-6">
          <Link 
            to="/ai-chat-interface" 
            className="text-muted-foreground hover:text-primary transition-colors duration-200"
          >
            Home
          </Link>
          <Link 
            to="/recipe-details" 
            className="text-muted-foreground hover:text-primary transition-colors duration-200"
          >
            Recipes
          </Link>
          <Link 
            to="/register" 
            className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors duration-200"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="sm:hidden">
          <Link 
            to="/register" 
            className="bg-primary text-primary-foreground px-3 py-2 rounded-md text-sm hover:bg-primary/90 transition-colors duration-200"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginHeader;