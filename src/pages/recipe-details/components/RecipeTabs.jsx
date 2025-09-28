import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const RecipeTabs = ({ activeTab, onTabChange, tabs }) => {
  return (
    <div className="bg-card rounded-lg shadow-soft">
      <div className="border-b border-border">
        <nav className="flex overflow-x-auto">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => onTabChange(tab?.id)}
              className={`
                flex items-center space-x-2 px-6 py-4 text-sm font-medium whitespace-nowrap
                border-b-2 transition-all duration-200
                ${activeTab === tab?.id
                  ? 'border-primary text-primary bg-primary/5' :'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
                }
              `}
            >
              <Icon name={tab?.icon} size={18} />
              <span>{tab?.label}</span>
              {tab?.count && (
                <span className="bg-muted text-muted-foreground px-2 py-1 rounded-full text-xs">
                  {tab?.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default RecipeTabs;