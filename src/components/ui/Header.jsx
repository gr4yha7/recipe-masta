import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    {
      label: 'Chat',
      path: '/ai-chat-interface',
      icon: 'MessageCircle',
      tooltip: 'AI-powered recipe discovery and cooking guidance'
    },
    {
      label: 'Recipes',
      path: '/recipe-details',
      icon: 'ChefHat',
      tooltip: 'Detailed cooking information and step-by-step guidance'
    },
    {
      label: 'Meal Plan',
      path: '/meal-planner',
      icon: 'Calendar',
      tooltip: 'Weekly meal organization and planning tools'
    },
    {
      label: 'Profile',
      path: '/user-profile',
      icon: 'User',
      tooltip: 'Account settings and cooking preferences'
    }
  ];

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-100 bg-background border-b border-border shadow-soft">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between h-16 px-4 lg:px-6">
          {/* Logo */}
          <Link 
            to="/ai-chat-interface" 
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity duration-200"
            onClick={closeMobileMenu}
          >
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <Icon name="ChefHat" size={20} color="var(--color-primary-foreground)" />
            </div>
            <span className="font-heading font-semibold text-heading-md text-foreground">
              RecipeMasta
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`
                  flex items-center space-x-2 px-4 py-2 rounded-md text-body-md font-body
                  transition-all duration-200 hover:bg-muted group
                  ${isActivePath(item?.path) 
                    ? 'bg-primary text-primary-foreground shadow-soft' 
                    : 'text-foreground hover:text-primary'
                  }
                `}
                title={item?.tooltip}
              >
                <Icon 
                  name={item?.icon} 
                  size={18} 
                  color={isActivePath(item?.path) ? 'var(--color-primary-foreground)' : 'currentColor'}
                />
                <span>{item?.label}</span>
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
          >
            <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={20} />
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-background border-t border-border animate-slide-in">
            <nav className="px-4 py-2 space-y-1">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  className={`
                    flex items-center space-x-3 px-4 py-3 rounded-md text-body-md font-body
                    transition-all duration-200 hover:bg-muted
                    ${isActivePath(item?.path) 
                      ? 'bg-primary text-primary-foreground shadow-soft' 
                      : 'text-foreground hover:text-primary'
                    }
                  `}
                  onClick={closeMobileMenu}
                  title={item?.tooltip}
                >
                  <Icon 
                    name={item?.icon} 
                    size={20} 
                    color={isActivePath(item?.path) ? 'var(--color-primary-foreground)' : 'currentColor'}
                  />
                  <div>
                    <div className="font-medium">{item?.label}</div>
                    <div className={`text-caption ${isActivePath(item?.path) ? 'text-primary-foreground opacity-80' : 'text-muted-foreground'}`}>
                      {item?.tooltip}
                    </div>
                  </div>
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
      {/* Mobile Bottom Navigation (visible on small screens) */}
      <div className="fixed bottom-0 left-0 right-0 z-100 bg-background border-t border-border shadow-soft-lg md:hidden">
        <nav className="flex items-center justify-around px-2 py-2">
          {navigationItems?.map((item) => (
            <Link
              key={item?.path}
              to={item?.path}
              className={`
                flex flex-col items-center space-y-1 px-3 py-2 rounded-md text-caption font-caption
                transition-all duration-200 hover:bg-muted min-w-0 flex-1
                ${isActivePath(item?.path) 
                  ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-primary'
                }
              `}
              title={item?.tooltip}
            >
              <Icon 
                name={item?.icon} 
                size={20} 
                color={isActivePath(item?.path) ? 'var(--color-primary)' : 'currentColor'}
              />
              <span className="truncate text-xs">{item?.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;