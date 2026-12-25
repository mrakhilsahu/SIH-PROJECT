import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuestionCard = ({ 
  question, 
  selectedAnswer, 
  onAnswerSelect, 
  isVoiceEnabled, 
  onPlayAudio 
}) => {
  const handleOptionSelect = (optionId) => {
    onAnswerSelect(optionId);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      {/* Question Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-2 h-2 bg-primary rounded-full" />
            <span className="font-caption text-xs text-muted-foreground uppercase tracking-wide">
              {question?.category}
            </span>
          </div>
          <h2 className="font-heading text-lg font-semibold text-foreground leading-relaxed">
            {question?.text}
          </h2>
        </div>
        
        {isVoiceEnabled && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onPlayAudio(question?.text)}
            className="ml-4 flex-shrink-0"
          >
            <Icon name="Volume2" size={18} />
          </Button>
        )}
      </div>
      {/* Question Description */}
      {question?.description && (
        <p className="font-body text-sm text-muted-foreground mb-6 leading-relaxed">
          {question?.description}
        </p>
      )}
      {/* Answer Options */}
      <div className="space-y-3">
        {question?.options?.map((option) => (
          <div
            key={option?.id}
            onClick={() => handleOptionSelect(option?.id)}
            className={`
              relative p-4 rounded-lg border-2 cursor-pointer transition-all duration-200
              ${selectedAnswer === option?.id
                ? 'border-primary bg-primary/5 shadow-sm'
                : 'border-border bg-background hover:border-primary/50 hover:bg-muted/50'
              }
            `}
          >
            <div className="flex items-start space-x-3">
              {/* Radio Button */}
              <div className={`
                w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 flex-shrink-0
                ${selectedAnswer === option?.id
                  ? 'border-primary bg-primary' :'border-muted-foreground'
                }
              `}>
                {selectedAnswer === option?.id && (
                  <div className="w-2 h-2 bg-white rounded-full" />
                )}
              </div>
              
              {/* Option Content */}
              <div className="flex-1">
                <p className="font-body text-sm text-foreground leading-relaxed">
                  {option?.text}
                </p>
                {option?.description && (
                  <p className="font-caption text-xs text-muted-foreground mt-1">
                    {option?.description}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Question Instructions */}
      {question?.instructions && (
        <div className="mt-6 p-4 bg-muted/50 rounded-lg">
          <div className="flex items-start space-x-2">
            <Icon name="Info" size={16} color="var(--color-accent)" className="mt-0.5 flex-shrink-0" />
            <p className="font-caption text-xs text-muted-foreground leading-relaxed">
              {question?.instructions}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuestionCard;