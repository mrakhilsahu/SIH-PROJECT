import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import ChatRoomList from './components/ChatRoomList';
import UserDiscovery from './components/UserDiscovery';
import ChatInterface from './components/ChatInterface';
import MentorshipPanel from './components/MentorshipPanel';
import StudyGroupPanel from './components/StudyGroupPanel';

const PeerChatSystem = () => {
  const [activeView, setActiveView] = useState('chat-rooms');
  const [activeChatRoom, setActiveChatRoom] = useState(null);
  const [messages, setMessages] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState({
    id: 'user123',
    name: 'Rahul Sharma',
    avatar: '/api/placeholder/40/40',
    class: '12th Science',
    interests: ['Engineering', 'Physics', 'Mathematics'],
    location: 'Delhi, India',
    careerPath: 'engineering',
    isOnline: true
  });

  useEffect(() => {
    // Mock data for chat rooms
    const mockChatRooms = [
      {
        id: 'engineering-12th',
        name: 'Engineering Aspirants - 12th',
        description: 'Discussion for 12th grade students preparing for JEE',
        participantCount: 245,
        category: 'engineering',
        isActive: true,
        lastMessage: {
          text: 'Anyone solved the physics problem set?',
          timestamp: new Date(Date.now() - 5 * 60 * 1000),
          sender: 'Priya K.'
        },
        tags: ['JEE', 'Engineering', '12th Grade']
      },
      {
        id: 'medical-neet',
        name: 'NEET Preparation Group',
        description: 'Medical entrance exam preparation and study tips',
        participantCount: 189,
        category: 'medical',
        isActive: true,
        lastMessage: {
          text: 'Biology chapter 12 notes shared!',
          timestamp: new Date(Date.now() - 15 * 60 * 1000),
          sender: 'Arjun M.'
        },
        tags: ['NEET', 'Medical', 'Biology']
      },
      {
        id: 'commerce-delhi',
        name: 'Commerce Students - Delhi',
        description: 'Connect with commerce students in Delhi NCR',
        participantCount: 97,
        category: 'commerce',
        isActive: false,
        lastMessage: {
          text: 'CA foundation exam dates announced',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
          sender: 'Sneha R.'
        },
        tags: ['Commerce', 'Delhi', 'CA']
      },
      {
        id: 'arts-humanities',
        name: 'Arts & Humanities Hub',
        description: 'Creative minds discussing literature, history, and more',
        participantCount: 156,
        category: 'arts',
        isActive: true,
        lastMessage: {
          text: 'Great discussion on modern art movements!',
          timestamp: new Date(Date.now() - 45 * 60 * 1000),
          sender: 'Kavya S.'
        },
        tags: ['Arts', 'Literature', 'History']
      }
    ];

    // Mock online users
    const mockUsers = [
      {
        id: 'user456',
        name: 'Priya Kumar',
        avatar: '/api/placeholder/40/40',
        class: '12th Science',
        interests: ['Medical', 'Biology', 'Chemistry'],
        location: 'Mumbai, India',
        careerPath: 'medical',
        compatibilityScore: 92,
        isOnline: true,
        lastSeen: new Date()
      },
      {
        id: 'user789',
        name: 'Arjun Patel',
        avatar: '/api/placeholder/40/40',
        class: '11th PCM',
        interests: ['Engineering', 'Mathematics', 'Coding'],
        location: 'Bangalore, India',
        careerPath: 'technology',
        compatibilityScore: 87,
        isOnline: true,
        lastSeen: new Date()
      },
      {
        id: 'user101',
        name: 'Sneha Reddy',
        avatar: '/api/placeholder/40/40',
        class: '12th Commerce',
        interests: ['Business', 'Finance', 'Economics'],
        location: 'Hyderabad, India',
        careerPath: 'commerce',
        compatibilityScore: 78,
        isOnline: false,
        lastSeen: new Date(Date.now() - 30 * 60 * 1000)
      }
    ];

    setOnlineUsers(mockUsers);
  }, []);

  const handleJoinChatRoom = (chatRoom) => {
    setActiveChatRoom(chatRoom);
    setActiveView('chat');
    
    // Mock messages for the chat room
    const mockMessages = [
      {
        id: 1,
        text: 'Hey everyone! Just joined this group. Excited to connect with fellow engineering aspirants!',
        sender: {
          id: 'user456',
          name: 'Priya Kumar',
          avatar: '/api/placeholder/40/40'
        },
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        type: 'text',
        reactions: { '👍': 3, '❤️': 1 }
      },
      {
        id: 2,
        text: 'Welcome Priya! Has anyone here appeared for JEE Advanced mock tests?',
        sender: {
          id: 'user789',
          name: 'Arjun Patel',
          avatar: '/api/placeholder/40/40'
        },
        timestamp: new Date(Date.now() - 90 * 60 * 1000),
        type: 'text'
      },
      {
        id: 3,
        text: 'Yes! I scored 156/360 in the last mock. Working on improving physics problem solving speed.',
        sender: {
          id: 'user123',
          name: 'Rahul Sharma',
          avatar: '/api/placeholder/40/40'
        },
        timestamp: new Date(Date.now() - 60 * 60 * 1000),
        type: 'text',
        reactions: { '💪': 2 }
      },
      {
        id: 4,
        text: 'That\'s a good score! Physics can be tricky. I found practicing previous year questions really helpful.',
        sender: {
          id: 'user456',
          name: 'Priya Kumar',
          avatar: '/api/placeholder/40/40'
        },
        timestamp: new Date(Date.now() - 30 * 60 * 1000),
        type: 'text'
      },
      {
        id: 5,
        text: '📄 JEE_Physics_Important_Formulas.pdf',
        sender: {
          id: 'user789',
          name: 'Arjun Patel',
          avatar: '/api/placeholder/40/40'
        },
        timestamp: new Date(Date.now() - 15 * 60 * 1000),
        type: 'file',
        fileName: 'JEE_Physics_Important_Formulas.pdf',
        fileSize: '2.4 MB'
      }
    ];
    
    setMessages(mockMessages);
  };

  const handleSendMessage = (messageText, type = 'text') => {
    const newMessage = {
      id: messages?.length + 1,
      text: messageText,
      sender: currentUser,
      timestamp: new Date(),
      type: type
    };
    
    setMessages(prev => [...prev, newMessage]);
  };

  const viewOptions = [
    { id: 'chat-rooms', label: 'Chat Rooms', icon: 'MessageSquare' },
    { id: 'discover', label: 'Discover Peers', icon: 'Users' },
    { id: 'mentorship', label: 'Mentorship', icon: 'GraduationCap' },
    { id: 'study-groups', label: 'Study Groups', icon: 'BookOpen' }
  ];

  const renderActiveView = () => {
    switch (activeView) {
      case 'chat-rooms':
        return <ChatRoomList onJoinRoom={handleJoinChatRoom} />;
      case 'discover':
        return <UserDiscovery users={onlineUsers} currentUser={currentUser} />;
      case 'mentorship':
        return <MentorshipPanel />;
      case 'study-groups':
        return <StudyGroupPanel />;
      case 'chat':
        return (
          <ChatInterface
            chatRoom={activeChatRoom}
            messages={messages}
            currentUser={currentUser}
            onSendMessage={handleSendMessage}
            onBackToRooms={() => setActiveView('chat-rooms')}
          />
        );
      default:
        return <ChatRoomList onJoinRoom={handleJoinChatRoom} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Peer Chat System - CareerPath Advisor</title>
        <meta name="description" content="Connect with fellow students, join study groups, and find mentorship opportunities in your career journey." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
            Peer Chat System
          </h1>
          <p className="text-muted-foreground font-body">
            Connect with students sharing similar career interests and academic goals
          </p>
        </div>

        {/* Navigation Tabs */}
        {activeView !== 'chat' && (
          <div className="mb-8">
            <div className="flex flex-wrap gap-2 p-1 bg-muted rounded-lg">
              {viewOptions?.map((option) => (
                <button
                  key={option?.id}
                  onClick={() => setActiveView(option?.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md font-body text-sm transition-smooth ${
                    activeView === option?.id
                      ? 'bg-card text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <span>{option?.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Content Area */}
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          {renderActiveView()}
        </div>

        {/* Quick Actions for Mobile */}
        <div className="lg:hidden mt-8">
          <div className="bg-card border border-border rounded-xl p-6">
            <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
              Quick Actions
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setActiveView('discover')}
                className="flex flex-col items-center space-y-2 p-4 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-smooth"
              >
                <span className="text-2xl">👥</span>
                <span className="text-sm font-body">Find Peers</span>
              </button>
              <button 
                onClick={() => setActiveView('study-groups')}
                className="flex flex-col items-center space-y-2 p-4 bg-accent/10 text-accent rounded-lg hover:bg-accent/20 transition-smooth"
              >
                <span className="text-2xl">📚</span>
                <span className="text-sm font-body">Study Groups</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PeerChatSystem;