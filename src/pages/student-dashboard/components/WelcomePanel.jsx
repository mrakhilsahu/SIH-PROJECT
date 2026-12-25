import React from 'react';
import Icon from '../../../components/AppIcon';

const WelcomePanel = ({ studentName, overallProgress, lastActivity }) => {
  const getGreeting = () => {
    const hour = new Date()?.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="bg-gradient-to-r from-primary to-accent rounded-xl p-6 text-white mb-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div className="mb-4 md:mb-0">
          <h1 className="text-2xl md:text-3xl font-heading font-bold mb-2">
            {getGreeting()}, {studentName}!
          </h1>
          <p className="text-white/90 font-body">
            Ready to explore your future? Let's continue your career journey.
          </p>
          <div className="flex items-center space-x-2 mt-3">
            <Icon name="Clock" size={16} color="white" />
            <span className="text-sm text-white/80">Last active: {lastActivity}</span>
          </div>
        </div>
        
        <div className="flex flex-col items-center md:items-end">
          <div className="relative w-20 h-20 mb-2">
            <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 36 36">
              <path
                d="m18,2.0845 a 15.9155,15.9155 0 0,1 0,31.831 a 15.9155,15.9155 0 0,1 0,-31.831"
                fill="none"
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="2"
              />
              <path
                d="m18,2.0845 a 15.9155,15.9155 0 0,1 0,31.831 a 15.9155,15.9155 0 0,1 0,-31.831"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeDasharray={`${overallProgress}, 100`}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-lg font-mono font-bold">{overallProgress}%</span>
            </div>
          </div>
          <span className="text-sm text-white/80 font-body">Overall Progress</span>
        </div>
      </div>
    </div>
  );
};

export default WelcomePanel;