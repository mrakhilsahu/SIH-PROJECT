import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationPanel = ({ notifications }) => {
  const [visibleCount, setVisibleCount] = useState(3);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-error bg-error/10 border-error/20';
      case 'medium': return 'text-warning bg-warning/10 border-warning/20';
      case 'low': return 'text-accent bg-accent/10 border-accent/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high': return 'AlertTriangle';
      case 'medium': return 'Info';
      case 'low': return 'Bell';
      default: return 'Bell';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'deadline': return 'Calendar';
      case 'scholarship': return 'Award';
      case 'mentor': return 'MessageCircle';
      case 'achievement': return 'Trophy';
      case 'reminder': return 'Clock';
      default: return 'Bell';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInHours = Math.floor((now - time) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-heading font-semibold text-foreground">
          Recent Notifications
        </h2>
        <div className="flex items-center space-x-2">
          <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-mono rounded-full">
            {notifications?.length} new
          </span>
          <Button variant="ghost" size="sm">
            <Icon name="Settings" size={16} />
          </Button>
        </div>
      </div>
      <div className="space-y-3">
        {notifications?.slice(0, visibleCount)?.map((notification, index) => (
          <div 
            key={index} 
            className={`border rounded-lg p-4 transition-smooth hover:shadow-elevation-1 ${getPriorityColor(notification?.priority)}`}
          >
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 mt-1">
                <Icon name={getTypeIcon(notification?.type)} size={16} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-body font-medium text-foreground truncate">
                    {notification?.title}
                  </h4>
                  <div className="flex items-center space-x-2 flex-shrink-0 ml-2">
                    <Icon name={getPriorityIcon(notification?.priority)} size={12} />
                    <span className="text-xs text-muted-foreground">
                      {formatTimeAgo(notification?.timestamp)}
                    </span>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground mb-2 leading-relaxed">
                  {notification?.message}
                </p>
                
                {notification?.action && (
                  <Button variant="ghost" size="xs" className="text-xs">
                    {notification?.action}
                    <Icon name="ExternalLink" size={12} className="ml-1" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {notifications?.length > visibleCount && (
        <div className="mt-4 text-center">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setVisibleCount(prev => prev + 3)}
          >
            Show More ({notifications?.length - visibleCount} remaining)
            <Icon name="ChevronDown" size={16} className="ml-1" />
          </Button>
        </div>
      )}
      {notifications?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Bell" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-3" />
          <p className="text-muted-foreground font-body">No new notifications</p>
        </div>
      )}
    </div>
  );
};

export default NotificationPanel;