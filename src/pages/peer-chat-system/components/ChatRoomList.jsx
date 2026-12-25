import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ChatRoomList = ({ onJoinRoom }) => {
  const chatRooms = [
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

  const getCategoryColor = (category) => {
    switch (category) {
      case 'engineering': return 'bg-blue-500';
      case 'medical': return 'bg-green-500';
      case 'commerce': return 'bg-yellow-500';
      case 'arts': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now - timestamp) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground">
          Active Chat Rooms
        </h2>
        <Button variant="outline" size="sm" iconName="Plus">
          Create Room
        </Button>
      </div>

      <div className="space-y-4">
        {chatRooms?.map((room) => (
          <div
            key={room?.id}
            className="border border-border rounded-lg p-6 hover:shadow-elevation-1 transition-smooth cursor-pointer"
            onClick={() => onJoinRoom(room)}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${getCategoryColor(room?.category)}`}></div>
                <div>
                  <h3 className="text-lg font-heading font-semibold text-foreground">
                    {room?.name}
                  </h3>
                  <p className="text-sm text-muted-foreground font-body">
                    {room?.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {room?.isActive && (
                  <span className="flex items-center space-x-1 px-2 py-1 bg-green-50 text-green-600 rounded-full text-xs font-mono">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span>Active</span>
                  </span>
                )}
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {room?.tags?.map((tag, index) => (
                <span 
                  key={index}
                  className="px-2 py-1 bg-muted text-muted-foreground text-xs font-mono rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Stats and Last Message */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Icon name="Users" size={14} />
                  <span>{room?.participantCount} members</span>
                </div>
              </div>
              
              {room?.lastMessage && (
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <span className="truncate max-w-48">
                    <span className="font-medium">{room?.lastMessage?.sender}:</span>{' '}
                    {room?.lastMessage?.text}
                  </span>
                  <span className="text-xs">
                    {formatTimeAgo(room?.lastMessage?.timestamp)}
                  </span>
                </div>
              )}
            </div>

            {/* Join Button */}
            <div className="mt-4 pt-4 border-t border-border">
              <Button 
                variant="outline" 
                fullWidth 
                iconName="MessageSquare" 
                iconPosition="left"
                className="hover:bg-primary hover:text-white hover:border-primary transition-smooth"
              >
                Join Conversation
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {chatRooms?.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="MessageSquare" size={32} className="text-muted-foreground" />
          </div>
          <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
            No chat rooms found
          </h3>
          <p className="text-muted-foreground font-body mb-6">
            Create the first chat room or join existing ones based on your interests
          </p>
          <Button iconName="Plus">
            Create Chat Room
          </Button>
        </div>
      )}
    </div>
  );
};

export default ChatRoomList;