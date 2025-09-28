import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FloatingTimer = ({ activeTimers, onTimerComplete, onTimerCancel }) => {
  const [timers, setTimers] = useState({});

  useEffect(() => {
    Object.keys(activeTimers)?.forEach(stepId => {
      if (!timers?.[stepId]) {
        setTimers(prev => ({
          ...prev,
          [stepId]: {
            remaining: activeTimers?.[stepId] * 60, // Convert minutes to seconds
            total: activeTimers?.[stepId] * 60,
            isRunning: true
          }
        }));
      }
    });
  }, [activeTimers]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimers(prev => {
        const updated = { ...prev };
        let hasChanges = false;

        Object.keys(updated)?.forEach(stepId => {
          if (updated?.[stepId]?.isRunning && updated?.[stepId]?.remaining > 0) {
            updated[stepId].remaining -= 1;
            hasChanges = true;
            
            if (updated?.[stepId]?.remaining === 0) {
              updated[stepId].isRunning = false;
              onTimerComplete(stepId);
            }
          }
        });

        return hasChanges ? updated : prev;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [onTimerComplete]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins?.toString()?.padStart(2, '0')}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const pauseTimer = (stepId) => {
    setTimers(prev => ({
      ...prev,
      [stepId]: {
        ...prev?.[stepId],
        isRunning: !prev?.[stepId]?.isRunning
      }
    }));
  };

  const cancelTimer = (stepId) => {
    setTimers(prev => {
      const updated = { ...prev };
      delete updated?.[stepId];
      return updated;
    });
    onTimerCancel(stepId);
  };

  const activeTimersList = Object.keys(timers)?.filter(stepId => timers?.[stepId]);

  if (activeTimersList?.length === 0) {
    return null;
  }

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 z-50 space-y-2">
      {activeTimersList?.map(stepId => {
        const timer = timers?.[stepId];
        const progress = ((timer?.total - timer?.remaining) / timer?.total) * 100;
        const isCompleted = timer?.remaining === 0;
        
        return (
          <div
            key={stepId}
            className={`
              bg-card border border-border rounded-lg shadow-lg p-4 min-w-64
              ${isCompleted ? 'bg-success/10 border-success' : ''}
              animate-slide-in
            `}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <Icon 
                  name={isCompleted ? "CheckCircle" : "Timer"} 
                  size={16} 
                  color={isCompleted ? "var(--color-success)" : "var(--color-primary)"} 
                />
                <span className="text-sm font-medium text-foreground">
                  Step Timer
                </span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => cancelTimer(stepId)}
                className="h-6 w-6"
              >
                <Icon name="X" size={12} />
              </Button>
            </div>
            <div className="flex items-center justify-between mb-3">
              <div className={`text-lg font-mono font-bold ${isCompleted ? 'text-success' : 'text-foreground'}`}>
                {isCompleted ? "00:00" : formatTime(timer?.remaining)}
              </div>
              {!isCompleted && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => pauseTimer(stepId)}
                  iconName={timer?.isRunning ? "Pause" : "Play"}
                  iconPosition="left"
                >
                  {timer?.isRunning ? "Pause" : "Resume"}
                </Button>
              )}
            </div>
            <div className="w-full bg-border rounded-full h-2 mb-2">
              <div
                className={`h-2 rounded-full transition-all duration-1000 ${
                  isCompleted ? 'bg-success' : 'bg-primary'
                }`}
                style={{ width: `${progress}%` }}
              />
            </div>
            {isCompleted && (
              <div className="flex items-center space-x-2 text-success">
                <Icon name="Bell" size={14} />
                <span className="text-sm font-medium">Timer completed!</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default FloatingTimer;