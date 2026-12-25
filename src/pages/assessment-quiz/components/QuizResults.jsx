import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuizResults = ({ results, onRetakeQuiz, onViewDetailedReport, onExploreCareers }) => {
  const { 
    quizType, 
    score, 
    percentile, 
    strengths, 
    recommendations, 
    careerMatches,
    personalityTraits,
    completedAt 
  } = results;

  const getScoreColor = (score) => {
    if (score >= 80) return 'var(--color-success)';
    if (score >= 60) return 'var(--color-warning)';
    return 'var(--color-error)';
  };

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="CheckCircle" size={32} color="var(--color-success)" />
          </div>
          <h1 className="font-heading text-2xl font-bold text-foreground mb-2">
            Assessment Complete!
          </h1>
          <p className="font-body text-muted-foreground mb-4">
            Your {quizType} assessment has been successfully completed and analyzed.
          </p>
          <div className="flex items-center justify-center space-x-6">
            <div className="text-center">
              <div 
                className="text-3xl font-bold mb-1"
                style={{ color: getScoreColor(score) }}
              >
                {score}%
              </div>
              <span className="font-caption text-xs text-muted-foreground">Overall Score</span>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-1">
                {percentile}
              </div>
              <span className="font-caption text-xs text-muted-foreground">Percentile</span>
            </div>
          </div>
        </div>
      </div>
      {/* Strengths Section */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Star" size={20} color="var(--color-warning)" />
          <h2 className="font-heading text-lg font-semibold text-foreground">
            Your Key Strengths
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {strengths?.map((strength, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 bg-muted/50 rounded-lg">
              <div className="w-2 h-2 bg-warning rounded-full mt-2 flex-shrink-0" />
              <div>
                <h3 className="font-body font-medium text-foreground text-sm">
                  {strength?.title}
                </h3>
                <p className="font-caption text-xs text-muted-foreground mt-1">
                  {strength?.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Career Matches */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Briefcase" size={20} color="var(--color-primary)" />
          <h2 className="font-heading text-lg font-semibold text-foreground">
            Top Career Matches
          </h2>
        </div>
        <div className="space-y-4">
          {careerMatches?.slice(0, 3)?.map((career, index) => (
            <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name="Target" size={20} color="var(--color-primary)" />
                </div>
                <div>
                  <h3 className="font-body font-medium text-foreground">
                    {career?.title}
                  </h3>
                  <p className="font-caption text-xs text-muted-foreground">
                    {career?.field} • {career?.growthRate} growth
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-primary">
                  {career?.matchPercentage}%
                </div>
                <span className="font-caption text-xs text-muted-foreground">Match</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Personality Traits (if personality assessment) */}
      {personalityTraits && (
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Icon name="User" size={20} color="var(--color-accent)" />
            <h2 className="font-heading text-lg font-semibold text-foreground">
              Personality Profile
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {personalityTraits?.map((trait, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-body text-sm text-foreground">{trait?.name}</span>
                  <span className="font-mono text-sm font-medium text-accent">
                    {trait?.score}%
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-accent h-2 rounded-full transition-all duration-300"
                    style={{ width: `${trait?.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Recommendations */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Lightbulb" size={20} color="var(--color-success)" />
          <h2 className="font-heading text-lg font-semibold text-foreground">
            Recommendations
          </h2>
        </div>
        <div className="space-y-3">
          {recommendations?.map((recommendation, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-success/10 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                <Icon name="ArrowRight" size={12} color="var(--color-success)" />
              </div>
              <p className="font-body text-sm text-foreground leading-relaxed">
                {recommendation}
              </p>
            </div>
          ))}
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Button
          variant="default"
          onClick={onViewDetailedReport}
          iconName="FileText"
          iconPosition="left"
          fullWidth
        >
          View Detailed Report
        </Button>
        <Button
          variant="outline"
          onClick={onExploreCareers}
          iconName="Compass"
          iconPosition="left"
          fullWidth
        >
          Explore Careers
        </Button>
        <Button
          variant="ghost"
          onClick={onRetakeQuiz}
          iconName="RotateCcw"
          iconPosition="left"
          fullWidth
        >
          Retake Assessment
        </Button>
      </div>
      {/* Completion Info */}
      <div className="text-center pt-4 border-t border-border">
        <p className="font-caption text-xs text-muted-foreground">
          Assessment completed on {new Date(completedAt)?.toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </p>
      </div>
    </div>
  );
};

export default QuizResults;