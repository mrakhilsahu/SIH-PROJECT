import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActionCard = ({ 
  title, 
  description, 
  icon, 
  iconColor, 
  bgGradient, 
  progress, 
  actionText, 
  actionLink, 
  status, 
  lastUpdated,
  isNew = false 
}) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-success bg-success/10';
      case 'in-progress': return 'text-warning bg-warning/10';
      case 'pending': return 'text-muted-foreground bg-muted';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 hover:shadow-elevation-2 transition-smooth group">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${bgGradient}`}>
          <Icon name={icon} size={24} color={iconColor} />
        </div>
        <div className="flex items-center space-x-2">
          {isNew && (
            <span className="px-2 py-1 bg-accent text-white text-xs font-mono rounded-full">
              NEW
            </span>
          )}
          <span className={`px-2 py-1 text-xs font-mono rounded-full ${getStatusColor(status)}`}>
            {status?.toUpperCase()}
          </span>
        </div>
      </div>
      <div className="space-y-3 mb-4">
        <h3 className="text-lg font-heading font-semibold text-foreground group-hover:text-primary transition-smooth">
          {title}
        </h3>
        <p className="text-sm font-body text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
      {progress !== undefined && (
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-body text-muted-foreground">Progress</span>
            <span className="text-sm font-mono font-medium text-foreground">{progress}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-primary rounded-full h-2 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
      {lastUpdated && (
        <div className="flex items-center space-x-2 mb-4 text-xs text-muted-foreground">
          <Icon name="Clock" size={12} />
          <span>Last updated: {lastUpdated}</span>
        </div>
      )}
      <Link to={actionLink}>
        <Button 
          variant="outline" 
          fullWidth 
          iconName="ArrowRight" 
          iconPosition="right"
          className="group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-smooth"
        >
          {actionText}
        </Button>
      </Link>
    </div>
  );
};

export default ActionCard;