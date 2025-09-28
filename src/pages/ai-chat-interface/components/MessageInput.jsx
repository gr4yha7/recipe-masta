import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MessageInput = ({ onSendMessage, disabled = false }) => {
  const [message, setMessage] = useState('');
  const [isListening, setIsListening] = useState(false);
  const textareaRef = useRef(null);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (message?.trim() && !disabled) {
      onSendMessage(message?.trim());
      setMessage('');
      if (textareaRef?.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSubmit(e);
    }
  };

  const handleTextareaChange = (e) => {
    setMessage(e?.target?.value);
    // Auto-resize textarea
    const textarea = e?.target;
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea?.scrollHeight, 120) + 'px';
  };

  const handleVoiceInput = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event) => {
        const transcript = event?.results?.[0]?.[0]?.transcript;
        setMessage(prev => prev + transcript);
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition?.start();
    }
  };

  const suggestedPrompts = [
    "What can I make with chicken and rice?",
    "Quick dinner ideas under 30 minutes",
    "Vegetarian pasta recipes",
    "Healthy breakfast options",
    "Desserts with chocolate"
  ];

  return (
    <div className="border-t border-border bg-background p-4">
      {/* Suggested Prompts */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          {suggestedPrompts?.map((prompt, index) => (
            <Button
              key={index}
              variant="ghost"
              size="xs"
              className="text-xs text-muted-foreground hover:text-foreground hover:bg-muted"
              onClick={() => setMessage(prompt)}
            >
              {prompt}
            </Button>
          ))}
        </div>
      </div>
      {/* Message Input Form */}
      <form onSubmit={handleSubmit} className="flex items-end space-x-3">
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={handleTextareaChange}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything about cooking, recipes, or ingredients..."
            disabled={disabled}
            className="w-full min-h-[44px] max-h-[120px] px-4 py-3 pr-12 bg-input border border-border rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent text-body-md placeholder-muted-foreground disabled:opacity-50 disabled:cursor-not-allowed"
            rows={1}
          />
          
          {/* Voice Input Button */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8"
            onClick={handleVoiceInput}
            disabled={disabled || isListening}
          >
            <Icon 
              name={isListening ? "MicOff" : "Mic"} 
              size={16} 
              color={isListening ? "var(--color-accent)" : "var(--color-muted-foreground)"}
            />
          </Button>
        </div>

        {/* Send Button */}
        <Button
          type="submit"
          variant="default"
          size="icon"
          disabled={!message?.trim() || disabled}
          className="w-12 h-12 rounded-full flex-shrink-0"
        >
          <Icon name="Send" size={20} />
        </Button>
      </form>
      {/* Voice Listening Indicator */}
      {isListening && (
        <div className="mt-2 flex items-center justify-center space-x-2 text-accent">
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
          <span className="text-caption">Listening...</span>
        </div>
      )}
    </div>
  );
};

export default MessageInput;