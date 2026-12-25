import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UserDiscovery = ({ users, currentUser }) => {
  const [filter, setFilter] = useState('all');

  const filterOptions = [
    { value: 'all', label: 'All Users' },
    { value: 'high-compatibility', label: 'High Compatibility' },
    { value: 'same-career', label: 'Same Career Path' },
    { value: 'online', label: 'Online Now' }
  ];

  const filteredUsers = users?.filter(user => {
    switch (filter) {
      case 'high-compatibility':
        return user?.compatibilityScore >= 85;
      case 'same-career':
        return user?.careerPath === currentUser?.careerPath;
      case 'online':
        return user?.isOnline;
      default:
        return true;
    }
  });

  const getCompatibilityColor = (score) => {
    if (score >= 90) return 'text-green-600 bg-green-50';
    if (score >= 80) return 'text-yellow-600 bg-yellow-50';
    return 'text-gray-600 bg-gray-50';
  };

  const handleConnect = (userId) => {
    console.log('Connecting to user:', userId);
    // Implement connection logic
  };

  const handleViewProfile = (userId) => {
    console.log('Viewing profile:', userId);
    // Implement profile view logic
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground">
          Discover Peers
        </h2>
        
        {/* Filter Dropdown */}
        <select
          value={filter}
          onChange={(e) => setFilter(e?.target?.value)}
          className="px-3 py-2 bg-background border border-border rounded-lg text-sm font-body"
        >
          {filterOptions?.map((option) => (
            <option key={option?.value} value={option?.value}>
              {option?.label}
            </option>
          ))}
        </select>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-sm text-muted-foreground font-body">
          Found {filteredUsers?.length} peer{filteredUsers?.length !== 1 ? 's' : ''} matching your criteria
        </p>
      </div>

      {/* User Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers?.map((user) => (
          <div
            key={user?.id}
            className="border border-border rounded-lg p-6 hover:shadow-elevation-1 transition-smooth"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <img
                    src={user?.avatar || '/api/placeholder/48/48'}
                    alt={user?.name}
                    className="w-12 h-12 rounded-full object-cover"
                    onError={(e) => {
                      e.target.src = '/api/placeholder/48/48';
                    }}
                  />
                  {user?.isOnline && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-heading font-semibold text-foreground">
                    {user?.name}
                  </h3>
                  <p className="text-sm text-muted-foreground font-body">
                    {user?.class}
                  </p>
                </div>
              </div>
              
              {/* Compatibility Score */}
              <div className={`px-2 py-1 rounded-full text-xs font-mono ${getCompatibilityColor(user?.compatibilityScore)}`}>
                {user?.compatibilityScore}% match
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center space-x-2 mb-3 text-sm text-muted-foreground">
              <Icon name="MapPin" size={14} />
              <span>{user?.location}</span>
            </div>

            {/* Interests */}
            <div className="mb-4">
              <p className="text-xs text-muted-foreground font-body mb-2 uppercase tracking-wide">
                Interests
              </p>
              <div className="flex flex-wrap gap-1">
                {user?.interests?.slice(0, 3)?.map((interest, index) => (
                  <span 
                    key={index}
                    className="px-2 py-1 bg-muted text-muted-foreground text-xs font-mono rounded-full"
                  >
                    {interest}
                  </span>
                ))}
                {user?.interests?.length > 3 && (
                  <span className="px-2 py-1 bg-muted text-muted-foreground text-xs font-mono rounded-full">
                    +{user?.interests?.length - 3}
                  </span>
                )}
              </div>
            </div>

            {/* Career Path */}
            <div className="mb-4">
              <div className="flex items-center space-x-2 text-sm">
                <Icon name="Target" size={14} className="text-primary" />
                <span className="text-foreground font-medium capitalize">
                  {user?.careerPath} Path
                </span>
              </div>
            </div>

            {/* Status */}
            <div className="flex items-center space-x-2 mb-4 text-xs text-muted-foreground">
              <div className={`w-2 h-2 rounded-full ${user?.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}></div>
              <span>
                {user?.isOnline 
                  ? 'Online now' 
                  : `Last seen ${new Date(user?.lastSeen)?.toLocaleString()}`
                }
              </span>
            </div>

            {/* Actions */}
            <div className="flex space-x-2">
              <Button 
                variant="outline" 
                size="sm" 
                fullWidth 
                iconName="MessageCircle"
                onClick={() => handleConnect(user?.id)}
              >
                Connect
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                iconName="User"
                onClick={() => handleViewProfile(user?.id)}
              >
                Profile
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredUsers?.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Users" size={32} className="text-muted-foreground" />
          </div>
          <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
            No peers found
          </h3>
          <p className="text-muted-foreground font-body mb-6">
            Try adjusting your filter criteria to discover more peers
          </p>
          <Button 
            onClick={() => setFilter('all')}
            iconName="RefreshCw"
          >
            Reset Filters
          </Button>
        </div>
      )}
    </div>
  );
};

export default UserDiscovery;