import React from 'react';


const LoginBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/30 to-primary/5"></div>
      
      {/* Decorative Food Elements */}
      <div className="absolute top-10 left-10 opacity-10 rotate-12 hidden lg:block">
        <div className="w-32 h-32 bg-primary/20 rounded-full flex items-center justify-center">
          <div className="w-20 h-20 bg-primary/30 rounded-full"></div>
        </div>
      </div>
      
      <div className="absolute bottom-20 right-16 opacity-10 -rotate-12 hidden lg:block">
        <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center">
          <div className="w-16 h-16 bg-accent/30 rounded-full"></div>
        </div>
      </div>
      
      <div className="absolute top-1/3 right-10 opacity-10 rotate-45 hidden lg:block">
        <div className="w-16 h-16 bg-secondary/20 rounded-full"></div>
      </div>
      
      <div className="absolute bottom-1/3 left-16 opacity-10 -rotate-45 hidden lg:block">
        <div className="w-20 h-20 bg-success/20 rounded-full"></div>
      </div>

      {/* Subtle Food Imagery */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full bg-gradient-to-tr from-transparent via-primary/5 to-transparent"></div>
      </div>
      
      {/* Mobile Background Elements */}
      <div className="lg:hidden">
        <div className="absolute top-20 right-8 opacity-10">
          <div className="w-16 h-16 bg-primary/20 rounded-full"></div>
        </div>
        <div className="absolute bottom-32 left-8 opacity-10">
          <div className="w-12 h-12 bg-accent/20 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default LoginBackground;