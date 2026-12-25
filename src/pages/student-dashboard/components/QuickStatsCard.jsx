import React from 'react';
import Icon from '../../../components/AppIcon';

const QuickStatsCard = ({ stats }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {stats?.map((stat, index) => (
        <div key={index} className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat?.bgColor}`}>
              <Icon name={stat?.icon} size={20} color={stat?.iconColor} />
            </div>
            {stat?.trend && (
              <div className={`flex items-center space-x-1 ${stat?.trend > 0 ? 'text-success' : 'text-error'}`}>
                <Icon name={stat?.trend > 0 ? 'TrendingUp' : 'TrendingDown'} size={14} />
                <span className="text-xs font-mono">{Math.abs(stat?.trend)}%</span>
              </div>
            )}
          </div>
          <div className="space-y-1">
            <p className="text-2xl font-heading font-bold text-foreground">{stat?.value}</p>
            <p className="text-sm font-body text-muted-foreground">{stat?.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuickStatsCard;