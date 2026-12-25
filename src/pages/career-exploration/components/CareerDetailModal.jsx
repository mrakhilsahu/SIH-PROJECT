import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CareerDetailModal = ({ career, isOpen, onClose, onSaveToFavorites, isFavorite }) => {
  if (!isOpen || !career) return null;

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

  const growthInfo = getGrowthIcon(career?.growth);

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-4">
            <div className={`w-16 h-16 rounded-lg flex items-center justify-center ${career?.iconBg}`}>
              <Icon name={career?.icon} size={32} color="white" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-2xl text-foreground">{career?.title}</h2>
              <p className="font-body text-muted-foreground">{career?.category}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onSaveToFavorites(career?.id)}
              className="p-2 hover:bg-muted rounded-lg transition-smooth"
            >
              <Icon 
                name="Heart" 
                size={24} 
                color={isFavorite ? "var(--color-error)" : "var(--color-muted-foreground)"} 
                strokeWidth={isFavorite ? 0 : 2}
                fill={isFavorite ? "var(--color-error)" : "none"}
              />
            </button>
            <Button variant="ghost" size="sm" onClick={onClose} iconName="X" />
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Overview */}
              <div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-3">Career Overview</h3>
                <p className="font-body text-muted-foreground leading-relaxed">
                  {career?.description}
                </p>
              </div>

              {/* Day-to-Day Responsibilities */}
              <div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-3">
                  Day-to-Day Responsibilities
                </h3>
                <ul className="space-y-2">
                  {career?.responsibilities?.map((responsibility, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <Icon name="CheckCircle" size={16} color="var(--color-success)" className="mt-0.5 flex-shrink-0" />
                      <span className="font-body text-muted-foreground">{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Career Progression */}
              <div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-3">
                  Career Progression Path
                </h3>
                <div className="space-y-3">
                  {career?.progression?.map((level, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="font-mono text-sm font-medium text-primary">{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-body font-medium text-foreground">{level?.title}</p>
                        <p className="font-body text-sm text-muted-foreground">{level?.experience}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pros and Cons */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-3 flex items-center space-x-2">
                    <Icon name="ThumbsUp" size={20} color="var(--color-success)" />
                    <span>Pros</span>
                  </h3>
                  <ul className="space-y-2">
                    {career?.pros?.map((pro, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <Icon name="Plus" size={14} color="var(--color-success)" className="mt-1 flex-shrink-0" />
                        <span className="font-body text-sm text-muted-foreground">{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-3 flex items-center space-x-2">
                    <Icon name="ThumbsDown" size={20} color="var(--color-warning)" />
                    <span>Considerations</span>
                  </h3>
                  <ul className="space-y-2">
                    {career?.cons?.map((con, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <Icon name="Minus" size={14} color="var(--color-warning)" className="mt-1 flex-shrink-0" />
                        <span className="font-body text-sm text-muted-foreground">{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <div className="bg-muted rounded-lg p-4">
                <h3 className="font-heading font-semibold text-foreground mb-4">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-body text-sm text-muted-foreground">Education</span>
                    <span className="font-body text-sm font-medium text-foreground">{career?.education}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-body text-sm text-muted-foreground">Salary Range</span>
                    <span className={`font-mono text-sm font-medium ${getSalaryColor(career?.salary)}`}>
                      ₹{career?.salary}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-body text-sm text-muted-foreground">Job Growth</span>
                    <div className="flex items-center space-x-1">
                      <Icon name={growthInfo?.icon} size={14} className={growthInfo?.color} />
                      <span className={`font-body text-sm font-medium ${growthInfo?.color}`}>
                        {career?.growth}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-body text-sm text-muted-foreground">Work Mode</span>
                    <span className="font-body text-sm font-medium text-foreground">{career?.workMode}</span>
                  </div>
                </div>
              </div>

              {/* Required Skills */}
              <div>
                <h3 className="font-heading font-semibold text-foreground mb-3">Required Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {career?.skills?.map((skill, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full font-body"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Education Path */}
              <div>
                <h3 className="font-heading font-semibold text-foreground mb-3">Education Pathway</h3>
                <div className="space-y-2">
                  {career?.educationPath?.map((path, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Icon name="GraduationCap" size={16} color="var(--color-accent)" />
                      <span className="font-body text-sm text-muted-foreground">{path}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Button
                  variant="default"
                  fullWidth
                  iconName="MessageCircle"
                  iconPosition="left"
                >
                  Get Career Guidance
                </Button>
                <Button
                  variant="outline"
                  fullWidth
                  iconName="GraduationCap"
                  iconPosition="left"
                >
                  Find Related Colleges
                </Button>
                <Button
                  variant="ghost"
                  fullWidth
                  iconName="Share"
                  iconPosition="left"
                >
                  Share Career Info
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareerDetailModal;