import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MentorshipPanel = () => {
  const [activeTab, setActiveTab] = useState('find-mentor');

  const mentors = [
    {
      id: 1,
      name: 'Dr. Priya Sharma',
      title: 'Senior Software Engineer',
      company: 'Google',
      experience: '8 years',
      expertise: ['Software Engineering', 'AI/ML', 'Career Guidance'],
      rating: 4.9,
      totalSessions: 156,
      price: '₹500/session',
      avatar: '/api/placeholder/60/60',
      isAvailable: true,
      nextSlot: 'Today, 3:00 PM'
    },
    {
      id: 2,
      name: 'Dr. Rajesh Kumar',
      title: 'Medical Doctor',
      company: 'AIIMS Delhi',
      experience: '12 years',
      expertise: ['NEET Preparation', 'Medical Career', 'Study Planning'],
      rating: 4.8,
      totalSessions: 203,
      price: '₹750/session',
      avatar: '/api/placeholder/60/60',
      isAvailable: false,
      nextSlot: 'Tomorrow, 10:00 AM'
    },
    {
      id: 3,
      name: 'Ms. Anita Patel',
      title: 'CA & Financial Advisor',
      company: 'PwC',
      experience: '6 years',
      expertise: ['Commerce Studies', 'CA Preparation', 'Finance Career'],
      rating: 4.7,
      totalSessions: 98,
      price: '₹400/session',
      avatar: '/api/placeholder/60/60',
      isAvailable: true,
      nextSlot: 'Today, 6:00 PM'
    }
  ];

  const myMentorSessions = [
    {
      id: 1,
      mentor: 'Dr. Priya Sharma',
      scheduledTime: '2025-09-15T15:00:00',
      topic: 'Career Path Discussion',
      status: 'upcoming',
      duration: '60 min'
    },
    {
      id: 2,
      mentor: 'Ms. Anita Patel',
      scheduledTime: '2025-09-12T18:00:00',
      topic: 'Commerce Stream Guidance',
      status: 'completed',
      duration: '45 min',
      rating: 5
    }
  ];

  const becomeMentorPrograms = [
    {
      id: 1,
      title: 'Junior Mentor Program',
      description: 'Guide 9th-10th grade students in subject selection and basic career awareness',
      requirements: ['12th grade completed', '2+ mentoring sessions attended'],
      benefits: ['Certificate', 'Leadership skills', 'Service hours'],
      timeCommitment: '2 hours/week'
    },
    {
      id: 2,
      title: 'Peer Study Leader',
      description: 'Lead study groups and help peers with subject-specific doubts',
      requirements: ['Good academic performance', 'Communication skills'],
      benefits: ['Recognition badge', 'Leadership experience'],
      timeCommitment: '3 hours/week'
    }
  ];

  const handleBookSession = (mentorId) => {
    console.log('Booking session with mentor:', mentorId);
  };

  const handleJoinSession = (sessionId) => {
    console.log('Joining session:', sessionId);
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const tabs = [
    { id: 'find-mentor', label: 'Find Mentor', icon: 'Search' },
    { id: 'my-sessions', label: 'My Sessions', icon: 'Calendar' },
    { id: 'become-mentor', label: 'Become Mentor', icon: 'Users' }
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground mb-2">
          Mentorship Program
        </h2>
        <p className="text-muted-foreground font-body">
          Connect with experienced professionals and senior students for career guidance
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

      {/* Find Mentor Tab */}
      {activeTab === 'find-mentor' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mentors?.map((mentor) => (
              <div
                key={mentor?.id}
                className="border border-border rounded-lg p-6 hover:shadow-elevation-1 transition-smooth"
              >
                <div className="flex items-start space-x-4 mb-4">
                  <img
                    src={mentor?.avatar || '/api/placeholder/60/60'}
                    alt={mentor?.name}
                    className="w-16 h-16 rounded-full object-cover"
                    onError={(e) => {
                      e.target.src = '/api/placeholder/60/60';
                    }}
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-heading font-semibold text-foreground">
                      {mentor?.name}
                    </h3>
                    <p className="text-sm text-muted-foreground font-body">
                      {mentor?.title}
                    </p>
                    <p className="text-sm text-muted-foreground font-body">
                      {mentor?.company}
                    </p>
                  </div>
                  <div className={`w-3 h-3 rounded-full ${mentor?.isAvailable ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center space-x-2 text-sm">
                    <Icon name="Award" size={14} className="text-primary" />
                    <span className="text-muted-foreground">{mentor?.experience} experience</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-sm">
                    <Icon name="Star" size={14} className="text-yellow-500" />
                    <span className="text-muted-foreground">
                      {mentor?.rating} ({mentor?.totalSessions} sessions)
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-sm">
                    <Icon name="IndianRupee" size={14} className="text-green-600" />
                    <span className="text-muted-foreground">{mentor?.price}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-xs text-muted-foreground font-body mb-2 uppercase tracking-wide">
                    Expertise
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {mentor?.expertise?.map((skill, index) => (
                      <span 
                        key={index}
                        className="px-2 py-1 bg-muted text-muted-foreground text-xs font-mono rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Icon name="Clock" size={14} />
                    <span>Next available: {mentor?.nextSlot}</span>
                  </div>
                </div>

                <Button 
                  fullWidth 
                  disabled={!mentor?.isAvailable}
                  onClick={() => handleBookSession(mentor?.id)}
                  iconName="Calendar"
                >
                  {mentor?.isAvailable ? 'Book Session' : 'Not Available'}
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* My Sessions Tab */}
      {activeTab === 'my-sessions' && (
        <div className="space-y-6">
          <div className="space-y-4">
            {myMentorSessions?.map((session) => (
              <div
                key={session?.id}
                className="border border-border rounded-lg p-6"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-heading font-semibold text-foreground">
                      {session?.topic}
                    </h3>
                    <p className="text-sm text-muted-foreground font-body mb-2">
                      with {session?.mentor}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Icon name="Calendar" size={14} />
                        <span>{formatDate(session?.scheduledTime)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon name="Clock" size={14} />
                        <span>{session?.duration}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-mono ${
                      session?.status === 'upcoming' ?'bg-blue-50 text-blue-600' :'bg-green-50 text-green-600'
                    }`}>
                      {session?.status?.toUpperCase()}
                    </span>
                    
                    {session?.status === 'upcoming' && (
                      <Button 
                        size="sm" 
                        onClick={() => handleJoinSession(session?.id)}
                        iconName="Video"
                      >
                        Join
                      </Button>
                    )}
                    
                    {session?.rating && (
                      <div className="flex items-center space-x-1">
                        <Icon name="Star" size={14} className="text-yellow-500" />
                        <span className="text-sm">{session?.rating}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Become Mentor Tab */}
      {activeTab === 'become-mentor' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-primary to-primary/80 rounded-xl p-6 text-white mb-8">
            <h3 className="text-xl font-heading font-bold mb-2">
              Share Your Knowledge
            </h3>
            <p className="text-white/90 font-body">
              Help junior students in their career journey while developing your leadership skills
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {becomeMentorPrograms?.map((program) => (
              <div
                key={program?.id}
                className="border border-border rounded-lg p-6 hover:shadow-elevation-1 transition-smooth"
              >
                <h3 className="text-lg font-heading font-semibold text-foreground mb-3">
                  {program?.title}
                </h3>
                
                <p className="text-muted-foreground font-body mb-4">
                  {program?.description}
                </p>

                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="text-sm font-heading font-medium text-foreground mb-2">
                      Requirements
                    </h4>
                    <ul className="space-y-1">
                      {program?.requirements?.map((req, index) => (
                        <li key={index} className="text-sm text-muted-foreground flex items-center space-x-2">
                          <Icon name="Check" size={14} className="text-green-500" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm font-heading font-medium text-foreground mb-2">
                      Benefits
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {program?.benefits?.map((benefit, index) => (
                        <span 
                          key={index}
                          className="px-2 py-1 bg-green-50 text-green-600 text-xs font-mono rounded-full"
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Icon name="Clock" size={14} />
                    <span>Time commitment: {program?.timeCommitment}</span>
                  </div>
                </div>

                <Button fullWidth iconName="ArrowRight">
                  Apply Now
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MentorshipPanel;