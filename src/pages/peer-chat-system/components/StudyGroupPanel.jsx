import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StudyGroupPanel = () => {
  const [activeTab, setActiveTab] = useState('browse-groups');

  const studyGroups = [
    {
      id: 1,
      name: 'JEE Physics Problem Solving',
      description: 'Daily problem-solving sessions for JEE Physics with detailed explanations',
      members: 24,
      maxMembers: 30,
      subject: 'Physics',
      examTarget: 'JEE',
      schedule: 'Daily 6:00 PM - 7:00 PM',
      nextSession: '2025-09-15T18:00:00',
      difficulty: 'intermediate',
      admin: 'Arjun Patel',
      isJoined: false,
      tags: ['Problem Solving', 'JEE', 'Physics']
    },
    {
      id: 2,
      name: 'NEET Biology Study Circle',
      description: 'Comprehensive biology revision with mnemonics and visual aids',
      members: 18,
      maxMembers: 25,
      subject: 'Biology',
      examTarget: 'NEET',
      schedule: 'Mon, Wed, Fri 7:00 PM - 8:30 PM',
      nextSession: '2025-09-16T19:00:00',
      difficulty: 'advanced',
      admin: 'Priya Sharma',
      isJoined: true,
      tags: ['Biology', 'NEET', 'Revision']
    },
    {
      id: 3,
      name: 'Mathematics Olympiad Prep',
      description: 'Advanced mathematics problem solving for competitive exams',
      members: 12,
      maxMembers: 15,
      subject: 'Mathematics',
      examTarget: 'Olympiad',
      schedule: 'Sat, Sun 4:00 PM - 6:00 PM',
      nextSession: '2025-09-14T16:00:00',
      difficulty: 'advanced',
      admin: 'Rahul Kumar',
      isJoined: false,
      tags: ['Mathematics', 'Olympiad', 'Advanced']
    },
    {
      id: 4,
      name: 'English Communication Skills',
      description: 'Improve speaking and writing skills for interviews and presentations',
      members: 15,
      maxMembers: 20,
      subject: 'English',
      examTarget: 'General',
      schedule: 'Tue, Thu 8:00 PM - 9:00 PM',
      nextSession: '2025-09-17T20:00:00',
      difficulty: 'beginner',
      admin: 'Sneha Reddy',
      isJoined: false,
      tags: ['English', 'Communication', 'Soft Skills']
    }
  ];

  const myGroups = studyGroups?.filter(group => group?.isJoined);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return 'text-green-600 bg-green-50';
      case 'intermediate': return 'text-yellow-600 bg-yellow-50';
      case 'advanced': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getSubjectColor = (subject) => {
    switch (subject) {
      case 'Physics': return 'bg-blue-500';
      case 'Chemistry': return 'bg-green-500';
      case 'Biology': return 'bg-purple-500';
      case 'Mathematics': return 'bg-orange-500';
      case 'English': return 'bg-pink-500';
      default: return 'bg-gray-500';
    }
  };

  const formatNextSession = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow?.setDate(tomorrow?.getDate() + 1);
    
    if (date?.toDateString() === now?.toDateString()) {
      return `Today at ${date?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    } else if (date?.toDateString() === tomorrow?.toDateString()) {
      return `Tomorrow at ${date?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    } else {
      return date?.toLocaleDateString('en-IN', { 
        day: 'numeric', 
        month: 'short',
        hour: '2-digit', 
        minute: '2-digit' 
      });
    }
  };

  const handleJoinGroup = (groupId) => {
    console.log('Joining group:', groupId);
  };

  const handleCreateGroup = () => {
    console.log('Creating new study group');
  };

  const tabs = [
    { id: 'browse-groups', label: 'Browse Groups', icon: 'Search' },
    { id: 'my-groups', label: 'My Groups', icon: 'Users' },
    { id: 'create-group', label: 'Create Group', icon: 'Plus' }
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground mb-2">
          Study Groups
        </h2>
        <p className="text-muted-foreground font-body">
          Join collaborative learning sessions with peers preparing for the same goals
        </p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 mb-6 bg-muted p-1 rounded-lg">
        {tabs?.map((tab) => (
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

      {/* Browse Groups Tab */}
      {activeTab === 'browse-groups' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-muted-foreground">
              Found {studyGroups?.length} active study groups
            </p>
            <select className="px-3 py-2 bg-background border border-border rounded-lg text-sm font-body">
              <option>All Subjects</option>
              <option>Physics</option>
              <option>Chemistry</option>
              <option>Biology</option>
              <option>Mathematics</option>
              <option>English</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {studyGroups?.map((group) => (
              <div
                key={group?.id}
                className="border border-border rounded-lg p-6 hover:shadow-elevation-1 transition-smooth"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${getSubjectColor(group?.subject)}`}></div>
                    <div>
                      <h3 className="text-lg font-heading font-semibold text-foreground">
                        {group?.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Admin: {group?.admin}
                      </p>
                    </div>
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs font-mono ${getDifficultyColor(group?.difficulty)}`}>
                    {group?.difficulty}
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground font-body mb-4">
                  {group?.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {group?.tags?.map((tag, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 bg-muted text-muted-foreground text-xs font-mono rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Icon name="Users" size={14} />
                    <span>{group?.members}/{group?.maxMembers} members</span>
                  </div>
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Icon name="Target" size={14} />
                    <span>{group?.examTarget}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-muted-foreground col-span-2">
                    <Icon name="Calendar" size={14} />
                    <span>{group?.schedule}</span>
                  </div>
                </div>

                {/* Next Session */}
                <div className="bg-muted/50 rounded-lg p-3 mb-4">
                  <div className="flex items-center space-x-2 text-sm">
                    <Icon name="Clock" size={14} className="text-primary" />
                    <span className="text-foreground font-medium">
                      Next session: {formatNextSession(group?.nextSession)}
                    </span>
                  </div>
                </div>

                {/* Action Button */}
                <Button 
                  fullWidth 
                  variant={group?.isJoined ? 'outline' : 'default'}
                  onClick={() => handleJoinGroup(group?.id)}
                  iconName={group?.isJoined ? 'MessageSquare' : 'UserPlus'}
                >
                  {group?.isJoined ? 'Open Group' : 'Join Group'}
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* My Groups Tab */}
      {activeTab === 'my-groups' && (
        <div className="space-y-6">
          {myGroups?.length > 0 ? (
            <div className="space-y-4">
              {myGroups?.map((group) => (
                <div
                  key={group?.id}
                  className="border border-border rounded-lg p-6"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-heading font-semibold text-foreground">
                        {group?.name}
                      </h3>
                      <p className="text-sm text-muted-foreground font-body mb-3">
                        {group?.description}
                      </p>
                      
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                        <div className="flex items-center space-x-1">
                          <Icon name="Users" size={14} />
                          <span>{group?.members} members</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Icon name="Calendar" size={14} />
                          <span>{group?.schedule}</span>
                        </div>
                      </div>

                      <div className="bg-primary/10 rounded-lg p-3">
                        <div className="flex items-center space-x-2 text-sm">
                          <Icon name="Clock" size={14} className="text-primary" />
                          <span className="text-primary font-medium">
                            Next: {formatNextSession(group?.nextSession)}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col space-y-2">
                      <Button size="sm" iconName="MessageSquare">
                        Chat
                      </Button>
                      <Button size="sm" variant="outline" iconName="Settings">
                        Settings
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Users" size={32} className="text-muted-foreground" />
              </div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                No study groups joined yet
              </h3>
              <p className="text-muted-foreground font-body mb-6">
                Browse available study groups or create your own to start collaborating
              </p>
              <Button onClick={() => setActiveTab('browse-groups')}>
                Browse Groups
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Create Group Tab */}
      {activeTab === 'create-group' && (
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-r from-primary to-primary/80 rounded-xl p-6 text-white mb-8">
            <h3 className="text-xl font-heading font-bold mb-2">
              Create Your Study Group
            </h3>
            <p className="text-white/90 font-body">
              Start a collaborative learning community and help peers achieve their academic goals
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-heading font-medium text-foreground mb-2">
                  Group Name
                </label>
                <input
                  type="text"
                  placeholder="e.g., JEE Physics Problem Solving"
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-heading font-medium text-foreground mb-2">
                  Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Brief description of what this group will focus on..."
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-heading font-medium text-foreground mb-2">
                    Subject
                  </label>
                  <select className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                    <option>Select Subject</option>
                    <option>Physics</option>
                    <option>Chemistry</option>
                    <option>Biology</option>
                    <option>Mathematics</option>
                    <option>English</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-heading font-medium text-foreground mb-2">
                    Target Exam
                  </label>
                  <select className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                    <option>Select Exam</option>
                    <option>JEE Main</option>
                    <option>JEE Advanced</option>
                    <option>NEET</option>
                    <option>Olympiad</option>
                    <option>General</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-heading font-medium text-foreground mb-2">
                    Difficulty Level
                  </label>
                  <select className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                    <option>Select Level</option>
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-heading font-medium text-foreground mb-2">
                    Maximum Members
                  </label>
                  <input
                    type="number"
                    min="5"
                    max="50"
                    defaultValue="20"
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-heading font-medium text-foreground mb-2">
                  Schedule
                </label>
                <input
                  type="text"
                  placeholder="e.g., Daily 6:00 PM - 7:00 PM or Mon, Wed, Fri 7:00 PM"
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              <Button 
                type="submit" 
                fullWidth 
                onClick={handleCreateGroup}
                iconName="Users"
              >
                Create Study Group
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudyGroupPanel;