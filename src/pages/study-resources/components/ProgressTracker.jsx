import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressTracker = ({ stats }) => {
  return (
    <div className="bg-gradient-to-r from-primary to-primary/80 rounded-xl p-6 mb-8 text-white">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-heading font-semibold">Your Study Progress</h2>
        <Icon name="TrendingUp" size={20} />
      </div>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="text-center">
          <div className="text-2xl font-heading font-bold mb-1">
            {stats?.totalResourcesAccessed}
          </div>
          <div className="text-sm text-white/80 font-body">
            Resources Accessed
          </div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-heading font-bold mb-1">
            {stats?.hoursStudied}h
          </div>
          <div className="text-sm text-white/80 font-body">
            Hours Studied
          </div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-heading font-bold mb-1">
            {stats?.completedResources}
          </div>
          <div className="text-sm text-white/80 font-body">
            Completed
          </div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-heading font-bold mb-1">
            {stats?.currentStreak} days
          </div>
          <div className="text-sm text-white/80 font-body">
            Current Streak
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-white/20">
        <div className="flex items-center justify-between text-sm">
          <span className="text-white/80">Weekly Goal Progress</span>
          <span className="font-medium">12/15 hours</span>
        </div>
        <div className="mt-2 bg-white/20 rounded-full h-2">
          <div 
            className="bg-white rounded-full h-2 transition-all duration-500"
            style={{ width: '80%' }}
          />
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;