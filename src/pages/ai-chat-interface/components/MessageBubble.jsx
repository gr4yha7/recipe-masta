import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const MessageBubble = ({ message, onSaveRecipe, onViewRecipe }) => {
  const isUser = message?.sender === 'user';
  const isAI = message?.sender === 'ai';

  const formatTime = (timestamp) => {
    return new Date(timestamp)?.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`flex max-w-[80%] ${isUser ? 'flex-row-reverse' : 'flex-row'} items-start space-x-3`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isUser ? 'bg-primary ml-3' : 'bg-secondary mr-3'
        }`}>
          <Icon 
            name={isUser ? 'User' : 'ChefHat'} 
            size={16} 
            color="var(--color-primary-foreground)" 
          />
        </div>

        {/* Message Content */}
        <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
          <div className={`rounded-2xl px-4 py-3 ${
            isUser 
              ? 'bg-primary text-primary-foreground' 
              : 'bg-card text-card-foreground border border-border'
          }`}>
            {/* Text Content */}
            {message?.text && (
              <p className="text-body-md leading-relaxed whitespace-pre-wrap">
                {message?.text}
              </p>
            )}

            {/* Recipe Card */}
            {message?.recipe && (
              <div className="mt-3 bg-background rounded-lg p-4 border border-border">
                <div className="flex items-start space-x-3">
                  <Image
                    src={message?.recipe?.image}
                    alt={message?.recipe?.name}
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-heading font-semibold text-heading-sm text-foreground mb-1">
                      {message?.recipe?.name}
                    </h4>
                    <div className="flex items-center space-x-4 text-caption text-muted-foreground mb-2">
                      <span className="flex items-center space-x-1">
                        <Icon name="Clock" size={12} />
                        <span>{message?.recipe?.cookTime}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Icon name="Users" size={12} />
                        <span>{message?.recipe?.servings} servings</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Icon name="Star" size={12} />
                        <span>{message?.recipe?.rating}</span>
                      </span>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="xs"
                        iconName="Heart"
                        iconPosition="left"
                        onClick={() => onSaveRecipe(message?.recipe)}
                      >
                        Save
                      </Button>
                      <Button
                        variant="default"
                        size="xs"
                        iconName="Eye"
                        iconPosition="left"
                        onClick={() => onViewRecipe(message?.recipe)}
                      >
                        View
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Ingredient List */}
            {message?.ingredients && (
              <div className="mt-3 bg-background rounded-lg p-4 border border-border">
                <h4 className="font-heading font-semibold text-heading-sm text-foreground mb-3">
                  Ingredients Found:
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {message?.ingredients?.map((ingredient, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      <span className="text-body-sm text-foreground">{ingredient}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Actions */}
            {message?.quickActions && (
              <div className="mt-3 flex flex-wrap gap-2">
                {message?.quickActions?.map((action, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    size="xs"
                    className="text-xs"
                  >
                    {action}
                  </Button>
                ))}
              </div>
            )}
          </div>

          {/* Timestamp */}
          <span className="text-caption text-muted-foreground mt-1 px-2">
            {formatTime(message?.timestamp)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;