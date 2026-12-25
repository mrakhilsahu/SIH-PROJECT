import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Icon from '../../components/AppIcon';
import ChildProgressCard from './components/ChildProgressCard';
import CommunicationPanel from './components/CommunicationPanel';
import ResourcesPanel from './components/ResourcesPanel';
import NotificationCenter from './components/NotificationCenter';
import FinancialPlanningCard from './components/FinancialPlanningCard';
import GoalSettingPanel from './components/GoalSettingPanel';

const ParentDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedChild, setSelectedChild] = useState('child1');
  const [notifications, setNotifications] = useState([]);

  // Mock data for parent and children
  const parentData = {
    name: "Mr. Rajesh Sharma",
    email: "rajesh.sharma@email.com",
    phone: "+91-9876543210"
  };

  const childrenData = {
    child1: {
      id: 'child1',
      name: 'Rahul Sharma',
      class: '12th Science',
      age: 17,
      profileImage: '/api/placeholder/80/80',
      overallProgress: 75,
      assessmentCompletion: 80,
      careerExploration: 70,
      collegeApplications: 60,
      studyHours: 45,
      mentorSessions: 8,
      lastActivity: '2 hours ago',
      careerInterests: ['Engineering', 'Computer Science', 'Physics'],
      academicPerformance: {
        physics: 85,
        chemistry: 78,
        mathematics: 92,
        english: 80
      },
      recentAchievements: [
        {
          title: 'Assessment Master',
          description: 'Completed all career assessments',
          date: 'Sep 8, 2024',
          type: 'assessment'
        },
        {
          title: 'College Explorer',
          description: 'Shortlisted 5 engineering colleges',
          date: 'Sep 10, 2024',
          type: 'college'
        }
      ],
      upcomingDeadlines: [
        {
          title: 'JEE Main Registration',
          date: 'Sep 15, 2024',
          type: 'exam',
          priority: 'high'
        },
        {
          title: 'College Application - IIT Delhi',
          date: 'Sep 20, 2024',
          type: 'application',
          priority: 'medium'
        }
      ]
    }
  };

  const currentChild = childrenData?.[selectedChild];

  useEffect(() => {
    // Mock notifications
    const mockNotifications = [
      {
        id: 1,
        type: 'deadline',
        priority: 'high',
        title: 'JEE Main Registration Closing Soon',
        message: 'Only 3 days left for JEE Main registration. Ensure Rahul completes the application.',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        childId: 'child1',
        actionRequired: true
      },
      {
        id: 2,
        type: 'achievement',
        priority: 'low',
        title: 'New Achievement Unlocked',
        message: 'Rahul earned the "Quick Learner" badge for consistent study habits.',
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
        childId: 'child1',
        actionRequired: false
      },
      {
        id: 3,
        type: 'counselor',
        priority: 'medium',
        title: 'Counselor Meeting Scheduled',
        message: 'Career counseling session scheduled for tomorrow at 4 PM.',
        timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
        childId: 'child1',
        actionRequired: false
      },
      {
        id: 4,
        type: 'scholarship',
        priority: 'high',
        title: 'Scholarship Opportunity',
        message: 'Merit scholarship available for engineering students. Deadline: Sep 25.',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
        childId: 'child1',
        actionRequired: true
      }
    ];

    setNotifications(mockNotifications);
  }, []);

  const communicationData = {
    recentMessages: [
      {
        id: 1,
        from: 'Dr. Priya Gupta',
        role: 'Career Counselor',
        message: 'Rahul showed excellent problem-solving skills in our last session. I recommend focusing on advanced physics topics.',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
        priority: 'medium',
        hasAttachment: false
      },
      {
        id: 2,
        from: 'Prof. Ankit Mehta',
        role: 'Academic Mentor',
        message: 'Monthly progress report attached. Rahul is performing well in mathematics.',
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        priority: 'low',
        hasAttachment: true
      }
    ],
    upcomingMeetings: [
      {
        id: 1,
        title: 'Career Counseling Session',
        counselor: 'Dr. Priya Gupta',
        date: new Date(Date.now() + 24 * 60 * 60 * 1000),
        duration: '45 minutes',
        type: 'video'
      },
      {
        id: 2,
        title: 'Parent-Teacher Meeting',
        counselor: 'Prof. Ankit Mehta',
        date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        duration: '30 minutes',
        type: 'in-person'
      }
    ]
  };

  const resourcesData = {
    careerTrends: [
      {
        title: 'Engineering Career Outlook 2024',
        description: 'Latest trends and opportunities in engineering fields',
        category: 'career-trends',
        downloadUrl: '#',
        fileSize: '2.4 MB'
      },
      {
        title: 'College Admission Guide',
        description: 'Complete guide for engineering college admissions',
        category: 'admission-guide',
        downloadUrl: '#',
        fileSize: '1.8 MB'
      }
    ],
    parentalGuidance: [
      {
        title: 'Supporting Your Teen\'s Career Journey',
        description: 'How to guide your child through career decisions',
        category: 'guidance',
        downloadUrl: '#',
        fileSize: '1.2 MB'
      },
      {
        title: 'Understanding Career Assessments',
        description: 'Interpreting your child\'s assessment results',
        category: 'assessment',
        downloadUrl: '#',
        fileSize: '900 KB'
      }
    ]
  };

  const financialData = {
    estimatedCosts: {
      engineering: {
        government: 250000,
        private: 1500000,
        abroad: 5000000
      }
    },
    scholarships: [
      {
        name: 'National Merit Scholarship',
        amount: 50000,
        eligibility: '90%+ in 12th',
        deadline: 'Sep 30, 2024'
      },
      {
        name: 'Engineering Excellence Award',
        amount: 100000,
        eligibility: 'JEE Advanced qualified',
        deadline: 'Oct 15, 2024'
      }
    ],
    savingsGoal: 800000,
    currentSavings: 450000
  };

  const tabOptions = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'communication', label: 'Communication', icon: 'MessageSquare' },
    { id: 'resources', label: 'Resources', icon: 'BookOpen' },
    { id: 'financial', label: 'Financial Planning', icon: 'Calculator' },
    { id: 'goals', label: 'Goal Setting', icon: 'Target' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <ChildProgressCard child={currentChild} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <NotificationCenter notifications={notifications?.slice(0, 4)} />
              <div className="space-y-4">
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                    Quick Actions
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => setActiveTab('communication')}
                      className="flex flex-col items-center space-y-2 p-4 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-smooth"
                    >
                      <Icon name="MessageSquare" size={24} />
                      <span className="text-sm font-body">Message Counselor</span>
                    </button>
                    <button 
                      onClick={() => setActiveTab('financial')}
                      className="flex flex-col items-center space-y-2 p-4 bg-accent/10 text-accent rounded-lg hover:bg-accent/20 transition-smooth"
                    >
                      <Icon name="Calculator" size={24} />
                      <span className="text-sm font-body">Financial Planning</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'communication':
        return <CommunicationPanel data={communicationData} />;
      case 'resources':
        return <ResourcesPanel data={resourcesData} />;
      case 'financial':
        return <FinancialPlanningCard data={financialData} />;
      case 'goals':
        return <GoalSettingPanel child={currentChild} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Parent Dashboard - CareerPath Advisor</title>
        <meta name="description" content="Monitor your child's career development progress, communicate with counselors, and access parental guidance resources." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="mb-4 md:mb-0">
              <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
                Parent Dashboard
              </h1>
              <p className="text-muted-foreground font-body">
                Welcome back, {parentData?.name}. Track {currentChild?.name}'s career journey and stay involved in their success.
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Clock" size={16} />
                <span>Last updated: {currentChild?.lastActivity}</span>
              </div>
              {notifications?.filter(n => n?.actionRequired)?.length > 0 && (
                <div className="flex items-center space-x-2 px-3 py-2 bg-warning/10 text-warning rounded-lg">
                  <Icon name="AlertTriangle" size={16} />
                  <span className="text-sm font-body">
                    {notifications?.filter(n => n?.actionRequired)?.length} actions needed
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Child Selector */}
          <div className="mt-4">
            <div className="flex items-center space-x-4 p-4 bg-card border border-border rounded-lg">
              <img
                src={currentChild?.profileImage}
                alt={currentChild?.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="flex-1">
                <h3 className="font-body font-medium text-foreground">
                  {currentChild?.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {currentChild?.class} • Overall Progress: {currentChild?.overallProgress}%
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-16 h-16 relative">
                  <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      d="m18,2.0845 a 15.9155,15.9155 0 0,1 0,31.831 a 15.9155,15.9155 0 0,1 0,-31.831"
                      fill="none"
                      stroke="rgba(var(--color-muted-foreground), 0.3)"
                      strokeWidth="2"
                    />
                    <path
                      d="m18,2.0845 a 15.9155,15.9155 0 0,1 0,31.831 a 15.9155,15.9155 0 0,1 0,-31.831"
                      fill="none"
                      stroke="rgb(var(--color-primary))"
                      strokeWidth="2"
                      strokeDasharray={`${currentChild?.overallProgress}, 100`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs font-mono font-bold text-primary">
                      {currentChild?.overallProgress}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 p-1 bg-muted rounded-lg">
            {tabOptions?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md font-body text-sm transition-smooth ${
                  activeTab === tab?.id
                    ? 'bg-card text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={tab?.icon} size={16} />
                <span>{tab?.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="mb-8">
          {renderTabContent()}
        </div>

        {/* Mobile Quick Actions */}
        <div className="lg:hidden">
          <div className="bg-card border border-border rounded-xl p-6">
            <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
              Quick Actions
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setActiveTab('communication')}
                className="flex flex-col items-center space-y-2 p-4 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-smooth"
              >
                <Icon name="MessageSquare" size={24} />
                <span className="text-sm font-body">Contact Counselor</span>
              </button>
              <button 
                onClick={() => setActiveTab('goals')}
                className="flex flex-col items-center space-y-2 p-4 bg-accent/10 text-accent rounded-lg hover:bg-accent/20 transition-smooth"
              >
                <Icon name="Target" size={24} />
                <span className="text-sm font-body">Set Goals</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParentDashboard;