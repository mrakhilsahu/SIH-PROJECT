import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import WelcomePanel from './components/WelcomePanel';
import QuickStatsCard from './components/QuickStatsCard';
import ActionCard from './components/ActionCard';
import NotificationPanel from './components/NotificationPanel';
import AchievementBadges from './components/AchievementBadges';
import RecentActivity from './components/RecentActivity';

const StudentDashboard = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  // Mock student data
  const studentData = {
    name: "Rahul Sharma",
    class: "12th Science",
    overallProgress: 75,
    lastActivity: "2 hours ago"
  };

  // Mock quick stats data
  const quickStats = [
    {
      icon: "ClipboardCheck",
      iconColor: "white",
      bgColor: "bg-primary",
      value: "3/5",
      label: "Assessments Done",
      trend: 12
    },
    {
      icon: "Compass",
      iconColor: "white", 
      bgColor: "bg-accent",
      value: "8",
      label: "Careers Explored",
      trend: 25
    },
    {
      icon: "GraduationCap",
      iconColor: "white",
      bgColor: "bg-success", 
      value: "12",
      label: "Colleges Shortlisted",
      trend: -5
    },
    {
      icon: "BookOpen",
      iconColor: "white",
      bgColor: "bg-warning",
      value: "24",
      label: "Resources Accessed",
      trend: 18
    }
  ];

  // Mock action cards data
  const actionCards = [
    {
      title: "Complete Career Assessment",
      description: "Discover your interests, aptitudes, and personality traits to find the perfect career match. Takes about 15-20 minutes to complete.",
      icon: "ClipboardList",
      iconColor: "white",
      bgGradient: "bg-gradient-to-r from-primary to-primary/80",
      progress: 60,
      actionText: "Continue Assessment",
      actionLink: "/assessment-quiz",
      status: "in-progress",
      lastUpdated: "Yesterday",
      isNew: false
    },
    {
      title: "Explore Career Paths",
      description: "Browse through hundreds of career options with detailed information about job roles, salary expectations, and growth prospects.",
      icon: "Compass",
      iconColor: "white", 
      bgGradient: "bg-gradient-to-r from-accent to-accent/80",
      progress: 30,
      actionText: "Start Exploring",
      actionLink: "/career-exploration",
      status: "pending",
      lastUpdated: "3 days ago",
      isNew: true
    },
    {
      title: "Find Your College",
      description: "Search and compare colleges based on your preferences, location, fees, and admission requirements. Get personalized recommendations.",
      icon: "GraduationCap", 
      iconColor: "white",
      bgGradient: "bg-gradient-to-r from-success to-success/80",
      progress: 45,
      actionText: "Browse Colleges",
      actionLink: "/college-directory",
      status: "in-progress",
      lastUpdated: "Today",
      isNew: false
    },
    {
      title: "Study Resources",
      description: "Access curated study materials, e-books, and skill development resources to enhance your knowledge and prepare for entrance exams.",
      icon: "BookOpen",
      iconColor: "white",
      bgGradient: "bg-gradient-to-r from-warning to-warning/80", 
      progress: 20,
      actionText: "Access Resources",
      actionLink: "/study-resources",
      status: "pending",
      lastUpdated: "1 week ago",
      isNew: false
    }
  ];

  // Mock notifications data
  const notifications = [
    {
      type: "deadline",
      priority: "high",
      title: "JEE Main Registration Deadline",
      message: "Only 5 days left to register for JEE Main 2024. Don\'t miss this important deadline for engineering admissions.",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      action: "Register Now"
    },
    {
      type: "scholarship",
      priority: "medium", 
      title: "Merit Scholarship Available",
      message: "You're eligible for the National Merit Scholarship worth ₹50,000. Application deadline is next month.",
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      action: "Apply Now"
    },
    {
      type: "mentor",
      priority: "low",
      title: "New Message from Mentor",
      message: "Dr. Priya Gupta has shared some valuable insights about your career assessment results. Check your messages.",
      timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
      action: "View Message"
    },
    {
      type: "achievement",
      priority: "low",
      title: "Achievement Unlocked!",
      message: "Congratulations! You've earned the 'Career Explorer' badge for exploring 5+ career paths.",
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
      action: "View Badge"
    },
    {
      type: "reminder",
      priority: "medium",
      title: "Complete Your Profile",
      message: "Add your academic preferences and extracurricular activities to get better college recommendations.",
      timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000),
      action: "Update Profile"
    }
  ];

  // Mock achievements data
  const achievements = [
    {
      name: "First Steps",
      category: "milestone",
      type: "bronze",
      description: "Completed your first career assessment",
      earnedDate: "Sep 8, 2024"
    },
    {
      name: "Career Explorer",
      category: "exploration", 
      type: "silver",
      description: "Explored 5+ different career paths",
      earnedDate: "Sep 9, 2024"
    },
    {
      name: "Quick Learner",
      category: "learning",
      type: "gold",
      description: "Completed 10 study sessions in a week",
      earnedDate: "Sep 10, 2024"
    },
    {
      name: "Assessment Master",
      category: "assessment",
      type: "silver", 
      description: "Scored 90%+ in aptitude test",
      earnedDate: "Sep 7, 2024"
    },
    {
      name: "Streak Champion",
      category: "streak",
      type: "bronze",
      description: "7-day login streak maintained",
      earnedDate: "Sep 6, 2024"
    }
  ];

  // Mock recent activity data
  const recentActivities = [
    {
      type: "assessment",
      title: "Personality Assessment Completed",
      description: "You\'ve completed the personality assessment and discovered you\'re an ENFP type - perfect for creative and people-oriented careers.",
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      progress: 100,
      link: "/assessment-results"
    },
    {
      type: "career",
      title: "Software Engineer Career Explored",
      description: "Learned about job responsibilities, required skills, and salary expectations for software engineering roles.",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      progress: 75,
      link: "/career-exploration"
    },
    {
      type: "college",
      title: "IIT Delhi Added to Shortlist",
      description: "Added Indian Institute of Technology Delhi to your college shortlist based on your engineering interests.",
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      link: "/college-directory"
    },
    {
      type: "resource",
      title: "Physics Study Material Downloaded",
      description: "Downloaded comprehensive physics notes for JEE preparation from our curated resource library.",
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
      link: "/study-resources"
    },
    {
      type: "achievement",
      title: "New Badge Earned",
      description: "Congratulations! You\'ve unlocked the \'Quick Learner\' achievement for your consistent study habits.",
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
      link: "/achievements"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Student Dashboard - CareerPath Advisor</title>
        <meta name="description" content="Your personalized career guidance dashboard with assessments, college recommendations, and study resources." />
      </Helmet>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Panel */}
        <WelcomePanel 
          studentName={studentData?.name}
          overallProgress={studentData?.overallProgress}
          lastActivity={studentData?.lastActivity}
        />

        {/* Quick Stats */}
        <QuickStatsCard stats={quickStats} />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Action Cards - Takes 2 columns on large screens */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {actionCards?.map((card, index) => (
                <ActionCard key={index} {...card} />
              ))}
            </div>
          </div>

          {/* Notifications Panel - Takes 1 column on large screens */}
          <div className="lg:col-span-1">
            <NotificationPanel notifications={notifications} />
          </div>
        </div>

        {/* Bottom Section Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Achievement Badges */}
          <AchievementBadges 
            achievements={achievements}
            totalBadges={20}
          />

          {/* Recent Activity */}
          <RecentActivity activities={recentActivities} />
        </div>

        {/* Mobile-specific Quick Actions */}
        <div className="lg:hidden mt-8">
          <div className="bg-card border border-border rounded-xl p-6">
            <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
              Quick Actions
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex flex-col items-center space-y-2 p-4 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-smooth">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">?</span>
                </div>
                <span className="text-sm font-body">Take Quiz</span>
              </button>
              <button className="flex flex-col items-center space-y-2 p-4 bg-accent/10 text-accent rounded-lg hover:bg-accent/20 transition-smooth">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">🎯</span>
                </div>
                <span className="text-sm font-body">Find Career</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;