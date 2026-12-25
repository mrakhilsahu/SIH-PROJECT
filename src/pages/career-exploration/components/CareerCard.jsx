import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CareerCard = ({ career, onViewDetails, onSaveToFavorites, isFavorite }) => {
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
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-elevation-2 transition-smooth">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${career?.iconBg}`}>
            <Icon name={career?.icon} size={24} color="white" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-lg text-foreground">{career?.title}</h3>
            <p className="font-body text-sm text-muted-foreground">{career?.category}</p>
          </div>
        </div>
        <button
          onClick={() => onSaveToFavorites(career?.id)}
          className="p-2 hover:bg-muted rounded-lg transition-smooth"
        >
          <Icon 
            name={isFavorite ? "Heart" : "Heart"} 
            size={20} 
            color={isFavorite ? "var(--color-error)" : "var(--color-muted-foreground)"} 
            strokeWidth={isFavorite ? 0 : 2}
            fill={isFavorite ? "var(--color-error)" : "none"}
          />
        </button>
      </div>
      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between">
          <span className="font-body text-sm text-muted-foreground">Education Required</span>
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
            <Icon name={growthInfo?.icon} size={16} className={growthInfo?.color} />
            <span className={`font-body text-sm font-medium ${growthInfo?.color}`}>
              {career?.growth}
            </span>
          </div>
        </div>
      </div>
      <div className="mb-4">
        <p className="font-body text-sm text-muted-foreground mb-2">Key Skills Required:</p>
        <div className="flex flex-wrap gap-2">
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
              +{career?.skills?.length - 3} more
            </span>
          )}
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onViewDetails(career)}
          className="flex-1"
          iconName="Eye"
          iconPosition="left"
        >
          View Details
        </Button>
        <Button
          variant="default"
          size="sm"
          className="flex-1"
          iconName="MessageCircle"
          iconPosition="left"
        >
          Get Guidance
        </Button>
      </div>
    </div>
  );
};

export default CareerCard;