import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ComparisonPanel = ({ 
  selectedCareers, 
  onRemoveFromComparison, 
  onClearComparison, 
  isVisible 
}) => {
  if (!isVisible || selectedCareers?.length === 0) return null;

  const getSalaryColor = (range) => {
    if (range?.includes('15+')) return 'text-success';
    if (range?.includes('8-15')) return 'text-warning';
    return 'text-muted-foreground';
  };

  const getGrowthIcon = (growth) => {
    if (growth === 'High') return { icon: 'TrendingUp', color: 'text-success' };
    if (growth === 'Medium') return { icon: 'Minus', color: 'text-warning' };
    return { icon: 'TrendingDown', color: 'text-error' };
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Icon name="GitCompare" size={20} color="var(--color-primary)" />
          <h3 className="font-heading font-semibold text-lg text-foreground">
            Career Comparison ({selectedCareers?.length})
          </h3>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearComparison}
          iconName="X"
          iconPosition="left"
        >
          Clear All
        </Button>
      </div>
      <div className="overflow-x-auto">
        <div className="min-w-full">
          {/* Headers */}
          <div className="grid grid-cols-1 gap-4 mb-4">
            <div className="flex space-x-4">
              <div className="w-32 flex-shrink-0">
                <span className="font-body font-medium text-muted-foreground">Criteria</span>
              </div>
              {selectedCareers?.map((career) => (
                <div key={career?.id} className="flex-1 min-w-48">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${career?.iconBg}`}>
                        <Icon name={career?.icon} size={16} color="white" />
                      </div>
                      <span className="font-body font-medium text-foreground">{career?.title}</span>
                    </div>
                    <button
                      onClick={() => onRemoveFromComparison(career?.id)}
                      className="p-1 hover:bg-muted rounded transition-smooth"
                    >
                      <Icon name="X" size={14} color="var(--color-muted-foreground)" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Comparison Rows */}
          <div className="space-y-4">
            {/* Education Required */}
            <div className="flex space-x-4 py-3 border-b border-border">
              <div className="w-32 flex-shrink-0">
                <span className="font-body text-sm text-muted-foreground">Education</span>
              </div>
              {selectedCareers?.map((career) => (
                <div key={career?.id} className="flex-1 min-w-48">
                  <span className="font-body text-sm text-foreground">{career?.education}</span>
                </div>
              ))}
            </div>

            {/* Salary Range */}
            <div className="flex space-x-4 py-3 border-b border-border">
              <div className="w-32 flex-shrink-0">
                <span className="font-body text-sm text-muted-foreground">Salary Range</span>
              </div>
              {selectedCareers?.map((career) => (
                <div key={career?.id} className="flex-1 min-w-48">
                  <span className={`font-mono text-sm font-medium ${getSalaryColor(career?.salary)}`}>
                    ₹{career?.salary}
                  </span>
                </div>
              ))}
            </div>

            {/* Job Growth */}
            <div className="flex space-x-4 py-3 border-b border-border">
              <div className="w-32 flex-shrink-0">
                <span className="font-body text-sm text-muted-foreground">Job Growth</span>
              </div>
              {selectedCareers?.map((career) => {
                const growthInfo = getGrowthIcon(career?.growth);
                return (
                  <div key={career?.id} className="flex-1 min-w-48">
                    <div className="flex items-center space-x-1">
                      <Icon name={growthInfo?.icon} size={14} className={growthInfo?.color} />
                      <span className={`font-body text-sm font-medium ${growthInfo?.color}`}>
                        {career?.growth}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Work Mode */}
            <div className="flex space-x-4 py-3 border-b border-border">
              <div className="w-32 flex-shrink-0">
                <span className="font-body text-sm text-muted-foreground">Work Mode</span>
              </div>
              {selectedCareers?.map((career) => (
                <div key={career?.id} className="flex-1 min-w-48">
                  <span className="font-body text-sm text-foreground">{career?.workMode}</span>
                </div>
              ))}
            </div>

            {/* Key Skills */}
            <div className="flex space-x-4 py-3">
              <div className="w-32 flex-shrink-0">
                <span className="font-body text-sm text-muted-foreground">Key Skills</span>
              </div>
              {selectedCareers?.map((career) => (
                <div key={career?.id} className="flex-1 min-w-48">
                  <div className="flex flex-wrap gap-1">
                    {career?.skills?.slice(0, 3)?.map((skill, index) => (
                      <span 
                        key={index}
                        className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md font-body"
                      >
                        {skill}
                      </span>
                    ))}
                    {career?.skills?.length > 3 && (
                      <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md font-body">
                        +{career?.skills?.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3 mt-6 pt-4 border-t border-border">
        <Button
          variant="default"
          size="sm"
          iconName="MessageCircle"
          iconPosition="left"
        >
          Get Guidance on Selection
        </Button>
        <Button
          variant="outline"
          size="sm"
          iconName="Download"
          iconPosition="left"
        >
          Download Comparison
        </Button>
        <Button
          variant="ghost"
          size="sm"
          iconName="Share"
          iconPosition="left"
        >
          Share Comparison
        </Button>
      </div>
    </div>
  );
};

export default ComparisonPanel;