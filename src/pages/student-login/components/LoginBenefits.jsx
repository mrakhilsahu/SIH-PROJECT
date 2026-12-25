import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginBenefits = () => {
  const benefits = [
    {
      icon: 'Target',
      title: 'Personalized Career Guidance',
      description: 'Get AI-powered recommendations based on your interests and aptitude'
    },
    {
      icon: 'BookOpen',
      title: 'Comprehensive Resources',
      description: 'Access study materials, scholarship info, and career insights'
    },
    {
      icon: 'Users',
      title: 'Expert Mentorship',
      description: 'Connect with alumni, teachers, and career counselors'
    },
    {
      icon: 'TrendingUp',
      title: 'Track Your Progress',
      description: 'Monitor your career exploration journey and achievements'
    },
    {
      icon: 'MapPin',
      title: 'College Discovery',
      description: 'Find the best government and private colleges for your goals'
    },
    {
      icon: 'Award',
      title: 'Scholarship Alerts',
      description: 'Never miss important scholarship and exam deadlines'
    }
  ];

  return (
    <div className="w-full">
      <div className="text-center mb-8">
        <h2 className="font-heading text-2xl font-semibold text-foreground mb-3">
          Why Choose CareerPath Advisor?
        </h2>
        <p className="font-body text-muted-foreground max-w-md mx-auto">
          Join thousands of students who have found their perfect career path with our comprehensive guidance platform
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {benefits?.map((benefit, index) => (
          <div
            key={index}
            className="flex items-start space-x-4 p-6 bg-card border border-border rounded-xl hover:shadow-elevation-1 transition-smooth"
          >
            <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name={benefit?.icon} size={24} color="var(--color-primary)" />
            </div>
            <div className="flex-1">
              <h3 className="font-heading text-lg font-medium text-foreground mb-2">
                {benefit?.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {benefit?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      {/* Statistics */}
      <div className="mt-12 grid grid-cols-3 gap-8 text-center">
        <div>
          <div className="font-heading text-3xl font-bold text-primary mb-2">50K+</div>
          <div className="font-body text-sm text-muted-foreground">Students Guided</div>
        </div>
        <div>
          <div className="font-heading text-3xl font-bold text-accent mb-2">2K+</div>
          <div className="font-body text-sm text-muted-foreground">Colleges Listed</div>
        </div>
        <div>
          <div className="font-heading text-3xl font-bold text-success mb-2">95%</div>
          <div className="font-body text-sm text-muted-foreground">Success Rate</div>
        </div>
      </div>
    </div>
  );
};

export default LoginBenefits;