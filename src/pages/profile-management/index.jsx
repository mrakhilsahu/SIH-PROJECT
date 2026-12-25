import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Icon from '../../components/AppIcon';
import PersonalInfoTab from './components/PersonalInfoTab';
import AcademicDetailsTab from './components/AcademicDetailsTab';
import CareerPreferencesTab from './components/CareerPreferencesTab';
import PrivacySettingsTab from './components/PrivacySettingsTab';
import AccountSecurityTab from './components/AccountSecurityTab';
import NotificationPreferencesTab from './components/NotificationPreferencesTab';

const ProfileManagement = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const [profileData, setProfileData] = useState({});
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Mock profile data
    const mockProfile = {
      personal: {
        firstName: 'Rahul',
        lastName: 'Sharma',
        email: 'rahul.sharma@email.com',
        phone: '+91-9876543210',
        dateOfBirth: '2007-03-15',
        gender: 'male',
        profilePhoto: '/api/placeholder/120/120',
        address: {
          street: '123 MG Road',
          city: 'Delhi',
          state: 'Delhi',
          pincode: '110001',
          country: 'India'
        },
        languages: ['Hindi', 'English', 'Punjabi']
      },
      academic: {
        currentClass: '12th',
        stream: 'Science',
        school: 'Delhi Public School',
        board: 'CBSE',
        subjects: ['Physics', 'Chemistry', 'Mathematics', 'English', 'Computer Science'],
        grades: {
          '10th': { percentage: 92, year: 2023 },
          '11th': { percentage: 87, year: 2024 }
        },
        achievements: [
          {
            title: 'Science Olympiad Winner',
            description: 'State level science olympiad first position',
            date: '2023-11-15',
            category: 'academic'
          },
          {
            title: 'Math Competition Finalist',
            description: 'Regional mathematics competition finalist',
            date: '2024-02-20',
            category: 'academic'
          }
        ],
        extracurricular: ['Debate Club', 'Robotics Club', 'Photography']
      },
      career: {
        primaryInterests: ['Engineering', 'Computer Science', 'Technology'],
        secondaryInterests: ['Mathematics', 'Physics', 'Innovation'],
        careerGoals: [
          'Become a Software Engineer',
          'Work in a top tech company',
          'Pursue higher studies abroad'
        ],
        targetColleges: ['IIT Delhi', 'IIT Bombay', 'BITS Pilani'],
        assessmentResults: {
          personality: 'INTJ',
          aptitude: {
            logical: 92,
            numerical: 89,
            verbal: 85,
            spatial: 94
          },
          interests: {
            engineering: 95,
            science: 88,
            technology: 96,
            business: 45
          }
        },
        mentorPreferences: ['Industry Professional', 'Alumni', 'Senior Student']
      },
      privacy: {
        profileVisibility: 'friends',
        showAcademicInfo: true,
        showCareerGoals: true,
        showContactInfo: false,
        allowMentorContact: true,
        shareProgressWithParents: true,
        dataExportEnabled: true,
        thirdPartyIntegrations: {
          linkedin: false,
          github: true,
          google: true
        }
      },
      security: {
        twoFactorEnabled: false,
        loginAlerts: true,
        sessionTimeout: 30,
        recentLogins: [
          {
            device: 'Chrome on Windows',
            location: 'Delhi, India',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000)
          },
          {
            device: 'Mobile App on Android',
            location: 'Delhi, India',
            timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000)
          }
        ]
      },
      notifications: {
        emailNotifications: {
          assessmentReminders: true,
          applicationDeadlines: true,
          mentorMessages: true,
          systemUpdates: false,
          marketingEmails: false
        },
        pushNotifications: {
          chatMessages: true,
          groupUpdates: true,
          achievementAlerts: true,
          dailyReminders: true
        },
        frequency: 'daily',
        quietHours: {
          enabled: true,
          start: '22:00',
          end: '07:00'
        }
      }
    };

    setProfileData(mockProfile);
  }, []);

  const tabOptions = [
    { 
      id: 'personal', 
      label: 'Personal Info', 
      icon: 'User',
      description: 'Basic information and contact details'
    },
    { 
      id: 'academic', 
      label: 'Academic', 
      icon: 'GraduationCap',
      description: 'Education, grades, and achievements'
    },
    { 
      id: 'career', 
      label: 'Career Preferences', 
      icon: 'Target',
      description: 'Interests, goals, and assessment results'
    },
    { 
      id: 'privacy', 
      label: 'Privacy', 
      icon: 'Shield',
      description: 'Data sharing and visibility settings'
    },
    { 
      id: 'security', 
      label: 'Security', 
      icon: 'Lock',
      description: 'Account security and login settings'
    },
    { 
      id: 'notifications', 
      label: 'Notifications', 
      icon: 'Bell',
      description: 'Alert preferences and communication'
    }
  ];

  const handleDataChange = (section, newData) => {
    setProfileData(prev => ({
      ...prev,
      [section]: { ...prev?.[section], ...newData }
    }));
    setHasUnsavedChanges(true);
  };

  const handleSaveChanges = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setHasUnsavedChanges(false);
      // Show success message
    } catch (error) {
      console.error('Failed to save changes:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportData = () => {
    const dataStr = JSON.stringify(profileData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'profile-data.json';
    document.body?.appendChild(link);
    link?.click();
    document.body?.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'personal':
        return (
          <PersonalInfoTab
            data={profileData?.personal || {}}
            onChange={(data) => handleDataChange('personal', data)}
          />
        );
      case 'academic':
        return (
          <AcademicDetailsTab
            data={profileData?.academic || {}}
            onChange={(data) => handleDataChange('academic', data)}
          />
        );
      case 'career':
        return (
          <CareerPreferencesTab
            data={profileData?.career || {}}
            onChange={(data) => handleDataChange('career', data)}
          />
        );
      case 'privacy':
        return (
          <PrivacySettingsTab
            data={profileData?.privacy || {}}
            onChange={(data) => handleDataChange('privacy', data)}
          />
        );
      case 'security':
        return (
          <AccountSecurityTab
            data={profileData?.security || {}}
            onChange={(data) => handleDataChange('security', data)}
          />
        );
      case 'notifications':
        return (
          <NotificationPreferencesTab
            data={profileData?.notifications || {}}
            onChange={(data) => handleDataChange('notifications', data)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Profile Management - CareerPath Advisor</title>
        <meta name="description" content="Manage your personal information, academic details, career preferences, and account settings for optimal platform experience." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="mb-4 md:mb-0">
              <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
                Profile Management
              </h1>
              <p className="text-muted-foreground font-body">
                Customize your profile and account settings for the best experience
              </p>
            </div>
            <div className="flex items-center space-x-4">
              {hasUnsavedChanges && (
                <div className="flex items-center space-x-2 px-3 py-2 bg-warning/10 text-warning rounded-lg">
                  <Icon name="AlertCircle" size={16} />
                  <span className="text-sm font-body">Unsaved changes</span>
                </div>
              )}
              <button
                onClick={handleExportData}
                className="flex items-center space-x-2 px-4 py-2 bg-muted text-foreground rounded-lg hover:bg-muted/80 transition-smooth"
              >
                <Icon name="Download" size={16} />
                <span className="font-body text-sm">Export Data</span>
              </button>
              {hasUnsavedChanges && (
                <button
                  onClick={handleSaveChanges}
                  disabled={isLoading}
                  className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <Icon name="Loader2" size={16} className="animate-spin" />
                  ) : (
                    <Icon name="Save" size={16} />
                  )}
                  <span className="font-body text-sm">
                    {isLoading ? 'Saving...' : 'Save Changes'}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-xl p-6 sticky top-8">
              <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                Settings
              </h3>
              <nav className="space-y-2">
                {tabOptions?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`w-full flex items-start space-x-3 px-3 py-3 rounded-lg text-left transition-smooth ${
                      activeTab === tab?.id
                        ? 'bg-primary/10 text-primary border-l-2 border-primary' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    <Icon name={tab?.icon} size={20} className="mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-body font-medium">
                        {tab?.label}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {tab?.description}
                      </div>
                    </div>
                  </button>
                ))}
              </nav>

              {/* Profile Completion */}
              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-body text-foreground">Profile Completion</span>
                  <span className="text-sm font-mono text-primary font-bold">85%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Add more details to improve your recommendations
                </p>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-card border border-border rounded-xl">
              {/* Tab Header */}
              <div className="border-b border-border p-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon 
                      name={tabOptions?.find(tab => tab?.id === activeTab)?.icon || 'Settings'} 
                      size={20} 
                      className="text-primary" 
                    />
                  </div>
                  <div>
                    <h2 className="text-xl font-heading font-semibold text-foreground">
                      {tabOptions?.find(tab => tab?.id === activeTab)?.label}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {tabOptions?.find(tab => tab?.id === activeTab)?.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Tab Content */}
              <div className="p-6">
                {renderTabContent()}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Save Button */}
        {hasUnsavedChanges && (
          <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 lg:hidden">
            <button
              onClick={handleSaveChanges}
              disabled={isLoading}
              className="flex items-center space-x-2 px-6 py-3 bg-primary text-white rounded-full shadow-lg hover:bg-primary/90 transition-smooth disabled:opacity-50"
            >
              {isLoading ? (
                <Icon name="Loader2" size={20} className="animate-spin" />
              ) : (
                <Icon name="Save" size={20} />
              )}
              <span className="font-body font-medium">
                {isLoading ? 'Saving...' : 'Save Changes'}
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileManagement;