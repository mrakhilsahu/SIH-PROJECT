import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuizTypeSelector = ({ onSelectQuizType, selectedType, onStartQuiz }) => {
  const quizTypes = [
    {
      id: 'aptitude',
      title: 'Aptitude Assessment',
      description: 'Evaluate your logical reasoning, numerical ability, and problem-solving skills',
      duration: '45 minutes',
      questions: 60,
      icon: 'Brain',
      color: 'var(--color-primary)',
      features: ['Logical Reasoning', 'Numerical Ability', 'Verbal Skills', 'Pattern Recognition']
    },
    {
      id: 'personality',
      title: 'Personality Assessment',
      description: 'Discover your personality traits and how they align with different career paths',
      duration: '30 minutes',
      questions: 40,
      icon: 'User',
      color: 'var(--color-accent)',
      features: ['Personality Traits', 'Work Style', 'Communication', 'Leadership Potential']
    },
    {
      id: 'interest',
      title: 'Interest Assessment',
      description: 'Identify your interests and passions to find matching career opportunities',
      duration: '25 minutes',
      questions: 35,
      icon: 'Heart',
      color: 'var(--color-success)',
      features: ['Career Interests', 'Subject Preferences', 'Activity Choices', 'Value Alignment']
    },
    {
      id: 'comprehensive',
      title: 'Comprehensive Assessment',
      description: 'Complete evaluation combining aptitude, personality, and interest assessments',
      duration: '90 minutes',
      questions: 135,
      icon: 'Target',
      color: 'var(--color-warning)',
      features: ['All-in-One', 'Detailed Analysis', 'Career Mapping', 'Personalized Report']
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="font-heading text-2xl font-bold text-foreground mb-2">
          Choose Your Assessment Type
        </h1>
        <p className="font-body text-muted-foreground max-w-2xl mx-auto">
          Select the type of assessment that best fits your needs. Each assessment is designed to provide personalized career guidance based on your unique profile.
        </p>
      </div>
      {/* Quiz Type Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {quizTypes?.map((quiz) => (
          <div
            key={quiz?.id}
            onClick={() => onSelectQuizType(quiz?.id)}
            className={`
              relative p-6 rounded-lg border-2 cursor-pointer transition-all duration-200
              ${selectedType === quiz?.id
                ? 'border-primary bg-primary/5 shadow-lg'
                : 'border-border bg-card hover:border-primary/50 hover:shadow-md'
              }
            `}
          >
            {/* Quiz Icon */}
            <div className="flex items-center space-x-3 mb-4">
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${quiz?.color}15` }}
              >
                <Icon name={quiz?.icon} size={24} color={quiz?.color} />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {quiz?.title}
                </h3>
                <div className="flex items-center space-x-4 mt-1">
                  <span className="font-caption text-xs text-muted-foreground flex items-center space-x-1">
                    <Icon name="Clock" size={12} />
                    <span>{quiz?.duration}</span>
                  </span>
                  <span className="font-caption text-xs text-muted-foreground flex items-center space-x-1">
                    <Icon name="FileText" size={12} />
                    <span>{quiz?.questions} questions</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="font-body text-sm text-muted-foreground mb-4 leading-relaxed">
              {quiz?.description}
            </p>

            {/* Features */}
            <div className="space-y-2">
              <span className="font-caption text-xs text-muted-foreground uppercase tracking-wide">
                What you'll discover:
              </span>
              <div className="grid grid-cols-2 gap-2">
                {quiz?.features?.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                    <span className="font-caption text-xs text-foreground">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Selection Indicator */}
            {selectedType === quiz?.id && (
              <div className="absolute top-4 right-4">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="Check" size={14} color="white" />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Start Button */}
      {selectedType && (
        <div className="text-center pt-6">
          <Button
            variant="default"
            size="lg"
            onClick={onStartQuiz}
            iconName="Play"
            iconPosition="left"
            className="min-w-[200px]"
          >
            Start Assessment
          </Button>
          <p className="font-caption text-xs text-muted-foreground mt-2">
            Your progress will be automatically saved
          </p>
        </div>
      )}
    </div>
  );
};

export default QuizTypeSelector;