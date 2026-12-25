import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuizNavigation = ({ 
  currentQuestion, 
  totalQuestions, 
  selectedAnswer, 
  onPrevious, 
  onNext, 
  onSaveAndExit,
  isFirstQuestion,
  isLastQuestion,
  isSaving
}) => {
  const canProceed = selectedAnswer !== null;

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex items-center justify-between">
        {/* Previous Button */}
        <Button
          variant="outline"
          onClick={onPrevious}
          disabled={isFirstQuestion}
          iconName="ChevronLeft"
          iconPosition="left"
          className="min-w-[120px]"
        >
          Previous
        </Button>

        {/* Save & Exit */}
        <Button
          variant="ghost"
          onClick={onSaveAndExit}
          loading={isSaving}
          iconName="Save"
          iconPosition="left"
          className="hidden md:flex"
        >
          Save & Exit
        </Button>

        {/* Next/Submit Button */}
        <Button
          variant={isLastQuestion ? "default" : "default"}
          onClick={onNext}
          disabled={!canProceed}
          iconName={isLastQuestion ? "Check" : "ChevronRight"}
          iconPosition="right"
          className="min-w-[120px]"
        >
          {isLastQuestion ? "Submit Quiz" : "Next"}
        </Button>
      </div>

      {/* Mobile Save Button */}
      <div className="md:hidden mt-3 pt-3 border-t border-border">
        <Button
          variant="ghost"
          onClick={onSaveAndExit}
          loading={isSaving}
          iconName="Save"
          iconPosition="left"
          fullWidth
        >
          Save & Continue Later
        </Button>
      </div>

      {/* Answer Required Message */}
      {!canProceed && (
        <div className="mt-3 pt-3 border-t border-border">
          <div className="flex items-center space-x-2 text-warning">
            <Icon name="AlertCircle" size={16} />
            <span className="font-caption text-xs">
              Please select an answer to continue
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizNavigation;