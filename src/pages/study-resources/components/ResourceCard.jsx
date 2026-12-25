import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ResourceCard = ({ resource, onBookmark, isBookmarked }) => {
  const getContentTypeIcon = (type) => {
    switch (type) {
      case 'video': return 'Play';
      case 'test': return 'ClipboardCheck';
      case 'guide': return 'BookOpen';
      case 'interactive': return 'Monitor';
      default: return 'FileText';
    }
  };

  const getContentTypeColor = (type) => {
    switch (type) {
      case 'video': return 'bg-red-500';
      case 'test': return 'bg-blue-500';
      case 'guide': return 'bg-green-500';
      case 'interactive': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return 'text-green-600 bg-green-50';
      case 'intermediate': return 'text-yellow-600 bg-yellow-50';
      case 'advanced': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const handleCardClick = () => {
    // Navigate to resource detail or start resource
    console.log('Opening resource:', resource?.title);
  };

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-elevation-2 transition-smooth group">
      {/* Thumbnail */}
      <div className="relative h-48 bg-muted">
        <img 
          src={resource?.thumbnail || '/api/placeholder/300/200'} 
          alt={resource?.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = '/api/placeholder/300/200';
          }}
        />
        
        {/* Content Type Badge */}
        <div className={`absolute top-3 left-3 ${getContentTypeColor(resource?.contentType)} rounded-full p-2`}>
          <Icon name={getContentTypeIcon(resource?.contentType)} size={16} color="white" />
        </div>
        
        {/* Bookmark Button */}
        <button
          onClick={(e) => {
            e?.stopPropagation();
            onBookmark();
          }}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-smooth ${
            isBookmarked 
              ? 'bg-accent text-white' :'bg-white/80 text-muted-foreground hover:bg-accent hover:text-white'
          }`}
        >
          <Icon name={isBookmarked ? 'Bookmark' : 'BookmarkPlus'} size={16} />
        </button>

        {/* Progress Bar (if resource has progress) */}
        {resource?.progress > 0 && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/20">
            <div 
              className="h-full bg-primary transition-all duration-500"
              style={{ width: `${resource?.progress}%` }}
            />
          </div>
        )}
      </div>
      {/* Content */}
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 
              className="text-lg font-heading font-semibold text-foreground group-hover:text-primary transition-smooth cursor-pointer line-clamp-2"
              onClick={handleCardClick}
            >
              {resource?.title}
            </h3>
            <p className="text-sm text-muted-foreground font-body mt-1">
              by {resource?.instructor}
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm font-body text-muted-foreground mb-4 line-clamp-2">
          {resource?.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {resource?.tags?.slice(0, 2)?.map((tag, index) => (
            <span 
              key={index}
              className="px-2 py-1 bg-muted text-muted-foreground text-xs font-mono rounded-full"
            >
              {tag}
            </span>
          ))}
          {resource?.tags?.length > 2 && (
            <span className="px-2 py-1 bg-muted text-muted-foreground text-xs font-mono rounded-full">
              +{resource?.tags?.length - 2}
            </span>
          )}
        </div>

        {/* Stats Row */}
        <div className="flex items-center space-x-4 mb-4 text-xs text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Icon name="Clock" size={12} />
            <span>{resource?.duration}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Star" size={12} />
            <span>{resource?.rating}</span>
            <span>({resource?.totalRatings})</span>
          </div>
          <div className={`px-2 py-1 rounded-full text-xs font-mono ${getDifficultyColor(resource?.difficulty)}`}>
            {resource?.difficulty}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex items-center justify-between">
          <div className="text-xs text-muted-foreground">
            {resource?.progress > 0 ? (
              <span>Progress: {resource?.progress}%</span>
            ) : (
              <span>Last accessed: {resource?.lastAccessed}</span>
            )}
          </div>
          
          <Button 
            size="sm"
            variant={resource?.progress > 0 ? 'default' : 'outline'}
            onClick={handleCardClick}
            iconName={resource?.progress > 0 ? 'Play' : 'ArrowRight'}
            iconPosition="right"
            className="text-xs"
          >
            {resource?.progress > 0 ? 'Continue' : 'Start'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ResourceCard;