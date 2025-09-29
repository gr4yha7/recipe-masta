import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginForm from './components/LoginForm';
import LoginBackground from './components/LoginBackground';
import LoginHeader from './components/LoginHeader';

const Login = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already authenticated
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated === 'true') {
      // TODO: authenticate user
      // TODO: fetch user's replicas
      // TODO: fetch paginated chat history
      navigate('/ai-chat-interface');
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Elements */}
      <LoginBackground />
      {/* Header */}
      <LoginHeader />
      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-88px)] px-4 py-8">
        <div className="w-full max-w-md">
          <LoginForm />
        </div>
      </div>
      {/* Footer */}
      <div className="relative z-10 text-center py-6 border-t border-border/50 bg-background/80 backdrop-blur-sm">
        <p className="text-muted-foreground text-sm">
          © {new Date()?.getFullYear()} RecipeMasta. All rights reserved.
        </p>
        <div className="flex items-center justify-center space-x-6 mt-2">
          <a 
            href="#" 
            className="text-muted-foreground hover:text-primary text-sm transition-colors duration-200"
          >
            Privacy Policy
          </a>
          <a 
            href="#" 
            className="text-muted-foreground hover:text-primary text-sm transition-colors duration-200"
          >
            Terms of Service
          </a>
          <a 
            href="#" 
            className="text-muted-foreground hover:text-primary text-sm transition-colors duration-200"
          >
            Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default Login;