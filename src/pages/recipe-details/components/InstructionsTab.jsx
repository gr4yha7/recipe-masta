import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InstructionsTab = ({ instructions, onStartTimer }) => {
  const [completedSteps, setCompletedSteps] = useState(new Set());
  const [activeTimers, setActiveTimers] = useState({});

  const toggleStep = (stepId) => {
    const newCompleted = new Set(completedSteps);
    if (newCompleted?.has(stepId)) {
      newCompleted?.delete(stepId);
    } else {
      newCompleted?.add(stepId);
    }
    setCompletedSteps(newCompleted);
  };

  const startStepTimer = (stepId, duration) => {
    setActiveTimers(prev => ({
      ...prev,
      [stepId]: duration
    }));
    onStartTimer(stepId, duration);
  };

  const formatTime = (minutes) => {
    if (minutes < 60) {
      return `${minutes} min`;
    }
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">
          Instructions ({instructions?.length} steps)
        </h3>
        <div className="text-sm text-muted-foreground">
          {completedSteps?.size} of {instructions?.length} completed
        </div>
      </div>
      <div className="space-y-6">
        {instructions?.map((step, index) => (
          <div key={step?.id} className="relative">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <button
                  onClick={() => toggleStep(step?.id)}
                  className={`
                    w-8 h-8 rounded-full border-2 flex items-center justify-center
                    transition-all duration-200 hover:scale-105
                    ${completedSteps?.has(step?.id)
                      ? 'bg-success border-success text-success-foreground'
                      : 'border-border hover:border-primary'
                    }
                  `}
                >
                  {completedSteps?.has(step?.id) ? (
                    <Icon name="Check" size={16} />
                  ) : (
                    <span className="text-sm font-medium">{index + 1}</span>
                  )}
                </button>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className={`${completedSteps?.has(step?.id) ? 'opacity-60' : ''}`}>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-foreground">
                      Step {index + 1}
                    </h4>
                    {step?.duration && (
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-muted-foreground">
                          {formatTime(step?.duration)}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => startStepTimer(step?.id, step?.duration)}
                          iconName="Timer"
                          iconPosition="left"
                          disabled={activeTimers?.[step?.id]}
                        >
                          {activeTimers?.[step?.id] ? 'Timer Active' : 'Start Timer'}
                        </Button>
                      </div>
                    )}
                  </div>
                  
                  <p className="text-foreground leading-relaxed mb-3">
                    {step?.instruction}
                  </p>
                  
                  {step?.tips && (
                    <div className="p-3 bg-accent/10 border border-accent/20 rounded-md">
                      <div className="flex items-start space-x-2">
                        <Icon name="Lightbulb" size={16} color="var(--color-accent)" className="mt-0.5" />
                        <div>
                          <h5 className="text-sm font-medium text-accent mb-1">Chef's Tip</h5>
                          <p className="text-sm text-foreground">{step?.tips}</p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {step?.temperature && (
                    <div className="flex items-center space-x-4 mt-3 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Icon name="Thermometer" size={14} />
                        <span>Temperature: {step?.temperature}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            {index < instructions?.length - 1 && (
              <div className="absolute left-4 top-10 w-0.5 h-6 bg-border" />
            )}
          </div>
        ))}
      </div>
      <div className="mt-8 p-4 bg-success/10 border border-success/20 rounded-lg">
        <div className="flex items-center space-x-2">
          <Icon name="CheckCircle" size={16} color="var(--color-success)" />
          <span className="text-sm text-success font-medium">
            Great job! You've completed {completedSteps?.size} out of {instructions?.length} steps.
          </span>
        </div>
      </div>
    </div>
  );
};

export default InstructionsTab;