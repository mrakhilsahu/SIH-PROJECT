import React from 'react';
import Icon from '../../../components/AppIcon';

const AchievementBadges = ({ achievements, totalBadges }) => {
  const getBadgeColor = (type) => {
    switch (type) {
      case 'gold': return 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white';
      case 'silver': return 'bg-gradient-to-r from-gray-300 to-gray-500 text-white';
      case 'bronze': return 'bg-gradient-to-r from-amber-600 to-amber-800 text-white';
      default: return 'bg-gradient-to-r from-primary to-accent text-white';
    }
  };

  const getIconForCategory = (category) => {
    switch (category) {
      case 'assessment': return 'ClipboardCheck';
      case 'exploration': return 'Compass';
      case 'learning': return 'BookOpen';
      case 'milestone': return 'Target';
      case 'streak': return 'Flame';
      default: return 'Award';
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-heading font-semibold text-foreground">
          Achievement Badges
        </h2>
        <div className="flex items-center space-x-2">
          <span className="text-sm font-body text-muted-foreground">
            {achievements?.length} of {totalBadges}
          </span>
          <div className="w-16 bg-muted rounded-full h-2">
            <div 
              className="bg-accent rounded-full h-2 transition-all duration-500"
              style={{ width: `${(achievements?.length / totalBadges) * 100}%` }}
            />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {achievements?.map((achievement, index) => (
          <div 
            key={index}
            className="group cursor-pointer"
            title={achievement?.description}
          >
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2 ${getBadgeColor(achievement?.type)} group-hover:scale-110 transition-transform duration-300`}>
              <Icon name={getIconForCategory(achievement?.category)} size={24} />
            </div>
            <div className="text-center">
              <h4 className="text-sm font-body font-medium text-foreground mb-1">
                {achievement?.name}
              </h4>
              <p className="text-xs text-muted-foreground">
                {achievement?.earnedDate}
              </p>
            </div>
          </div>
        ))}

        {/* Placeholder for locked badges */}
        {Array.from({ length: Math.max(0, 8 - achievements?.length) })?.map((_, index) => (
          <div key={`locked-${index}`} className="group cursor-pointer opacity-40">
            <div className="w-16 h-16 rounded-full bg-muted border-2 border-dashed border-border flex items-center justify-center mx-auto mb-2">
              <Icon name="Lock" size={20} color="var(--color-muted-foreground)" />
            </div>
            <div className="text-center">
              <h4 className="text-sm font-body font-medium text-muted-foreground mb-1">
                Locked
              </h4>
              <p className="text-xs text-muted-foreground">
                Keep exploring!
              </p>
            </div>
          </div>
        ))}
      </div>
      {achievements?.length > 0 && (
        <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
              <Icon name="Trophy" size={20} color="white" />
            </div>
            <div>
              <h4 className="text-sm font-body font-medium text-foreground">
                Latest Achievement
              </h4>
              <p className="text-sm text-muted-foreground">
                {achievements?.[achievements?.length - 1]?.name} - {achievements?.[achievements?.length - 1]?.earnedDate}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AchievementBadges;