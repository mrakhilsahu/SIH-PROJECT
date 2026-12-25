import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecentActivity = ({ activities }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'assessment': return 'ClipboardList';
      case 'career': return 'Compass';
      case 'college': return 'GraduationCap';
      case 'resource': return 'BookOpen';
      case 'achievement': return 'Award';
      default: return 'Activity';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'assessment': return 'text-primary bg-primary/10';
      case 'career': return 'text-accent bg-accent/10';
      case 'college': return 'text-success bg-success/10';
      case 'resource': return 'text-warning bg-warning/10';
      case 'achievement': return 'text-secondary bg-secondary/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now - time) / (1000 * 60));
    
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-heading font-semibold text-foreground">
          Recent Activity
        </h2>
        <Button variant="ghost" size="sm">
          View All
          <Icon name="ArrowRight" size={16} className="ml-1" />
        </Button>
      </div>
      <div className="space-y-4">
        {activities?.map((activity, index) => (
          <div key={index} className="flex items-start space-x-3 group">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${getActivityColor(activity?.type)}`}>
              <Icon name={getActivityIcon(activity?.type)} size={16} />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h4 className="text-sm font-body font-medium text-foreground group-hover:text-primary transition-smooth">
                  {activity?.title}
                </h4>
                <span className="text-xs text-muted-foreground flex-shrink-0 ml-2">
                  {formatTimeAgo(activity?.timestamp)}
                </span>
              </div>
              
              <p className="text-sm text-muted-foreground mb-2 leading-relaxed">
                {activity?.description}
              </p>
              
              {activity?.progress && (
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-muted rounded-full h-1.5">
                    <div 
                      className="bg-primary rounded-full h-1.5 transition-all duration-300"
                      style={{ width: `${activity?.progress}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">
                    {activity?.progress}%
                  </span>
                </div>
              )}

              {activity?.link && (
                <Link 
                  to={activity?.link}
                  className="inline-flex items-center space-x-1 text-xs text-primary hover:text-primary/80 transition-smooth mt-2"
                >
                  <span>Continue</span>
                  <Icon name="ArrowRight" size={12} />
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
      {activities?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Activity" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-3" />
          <p className="text-muted-foreground font-body mb-2">No recent activity</p>
          <p className="text-sm text-muted-foreground">
            Start exploring to see your progress here
          </p>
        </div>
      )}
    </div>
  );
};

export default RecentActivity;