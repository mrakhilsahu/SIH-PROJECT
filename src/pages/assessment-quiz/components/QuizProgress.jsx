import React from 'react';
import Icon from '../../../components/AppIcon';

const QuizProgress = ({ currentQuestion, totalQuestions, timeRemaining, isTimerActive }) => {
  const progressPercentage = ((currentQuestion - 1) / totalQuestions) * 100;
  
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes?.toString()?.padStart(2, '0')}:${remainingSeconds?.toString()?.padStart(2, '0')}`;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Icon name="ClipboardList" size={20} color="var(--color-primary)" />
          <span className="font-body font-medium text-foreground">
            Question {currentQuestion} of {totalQuestions}
          </span>
        </div>
        
        {isTimerActive && (
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={18} color="var(--color-warning)" />
            <span className="font-mono text-sm font-medium text-warning">
              {formatTime(timeRemaining)}
            </span>
          </div>
        )}
      </div>
      
      <div className="w-full bg-muted rounded-full h-2">
        <div 
          className="bg-primary h-2 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
      
      <div className="flex justify-between items-center mt-2">
        <span className="font-caption text-xs text-muted-foreground">
          {Math.round(progressPercentage)}% Complete
        </span>
        <span className="font-caption text-xs text-muted-foreground">
          {totalQuestions - currentQuestion + 1} questions remaining
        </span>
      </div>
    </div>
  );
};

export default QuizProgress;