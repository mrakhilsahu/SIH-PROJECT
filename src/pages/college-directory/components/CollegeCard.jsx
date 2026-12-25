import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CollegeCard = ({ college, onAddToShortlist, onViewDetails, isShortlisted }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Open':
        return 'text-success bg-success/10';
      case 'Closing Soon':
        return 'text-warning bg-warning/10';
      case 'Closed':
        return 'text-error bg-error/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  const getFacilityIcon = (facility) => {
    const icons = {
      'Hostel': 'Home',
      'Library': 'BookOpen',
      'Labs': 'FlaskConical',
      'Internet': 'Wifi',
      'Sports': 'Trophy',
      'Canteen': 'Coffee'
    };
    return icons?.[facility] || 'Check';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-elevation-2 transition-smooth">
      {/* College Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-4 flex-1">
          <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden flex-shrink-0">
            <Image
              src={college?.image}
              alt={college?.name}
              className="w-full h-full object-cover"
              onLoad={() => setImageLoaded(true)}
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-heading font-semibold text-lg text-foreground mb-1 line-clamp-2">
              {college?.name}
            </h3>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
              <Icon name="MapPin" size={16} />
              <span>{college?.location}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(college?.admissionStatus)}`}>
                {college?.admissionStatus}
              </span>
              {college?.isGovernment && (
                <span className="px-2 py-1 bg-accent/10 text-accent rounded-full text-xs font-medium">
                  Government
                </span>
              )}
            </div>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onAddToShortlist(college?.id)}
          className={isShortlisted ? 'text-accent' : 'text-muted-foreground'}
        >
          <Icon name={isShortlisted ? "Heart" : "Heart"} size={20} fill={isShortlisted ? "currentColor" : "none"} />
        </Button>
      </div>
      {/* Programs Offered */}
      <div className="mb-4">
        <h4 className="font-body font-medium text-sm text-foreground mb-2">Programs Offered</h4>
        <div className="flex flex-wrap gap-2">
          {college?.programs?.slice(0, 4)?.map((program, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-muted text-muted-foreground rounded text-xs"
            >
              {program}
            </span>
          ))}
          {college?.programs?.length > 4 && (
            <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">
              +{college?.programs?.length - 4} more
            </span>
          )}
        </div>
      </div>
      {/* Key Information */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <div className="text-xs text-muted-foreground mb-1">Cut-off Score</div>
          <div className="font-mono font-medium text-sm text-foreground">{college?.cutoffScore}%</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground mb-1">Annual Fee</div>
          <div className="font-mono font-medium text-sm text-foreground">₹{college?.annualFee?.toLocaleString('en-IN')}</div>
        </div>
      </div>
      {/* Facilities */}
      <div className="mb-4">
        <h4 className="font-body font-medium text-sm text-foreground mb-2">Facilities</h4>
        <div className="flex flex-wrap gap-2">
          {college?.facilities?.slice(0, 6)?.map((facility, index) => (
            <div key={index} className="flex items-center space-x-1 text-xs text-muted-foreground">
              <Icon name={getFacilityIcon(facility)} size={12} />
              <span>{facility}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Medium of Instruction */}
      <div className="mb-4">
        <div className="flex items-center space-x-2 text-sm">
          <Icon name="Languages" size={16} color="var(--color-muted-foreground)" />
          <span className="text-muted-foreground">Medium:</span>
          <span className="text-foreground font-medium">{college?.mediumOfInstruction?.join(', ')}</span>
        </div>
      </div>
      {/* Distance */}
      {college?.distance && (
        <div className="mb-4">
          <div className="flex items-center space-x-2 text-sm">
            <Icon name="Navigation" size={16} color="var(--color-muted-foreground)" />
            <span className="text-muted-foreground">Distance:</span>
            <span className="text-foreground font-medium">{college?.distance} km away</span>
          </div>
        </div>
      )}
      {/* Action Buttons */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onViewDetails(college?.id)}
          iconName="ExternalLink"
          iconPosition="right"
          iconSize={16}
        >
          View Details
        </Button>
        
        {college?.admissionStatus === 'Open' && (
          <Button
            variant="default"
            size="sm"
            iconName="Send"
            iconPosition="right"
            iconSize={16}
          >
            Apply Now
          </Button>
        )}
      </div>
      {/* Deadline Warning */}
      {college?.applicationDeadline && (
        <div className="mt-3 p-2 bg-warning/10 border border-warning/20 rounded-md">
          <div className="flex items-center space-x-2 text-sm">
            <Icon name="Clock" size={16} color="var(--color-warning)" />
            <span className="text-warning font-medium">
              Application deadline: {new Date(college.applicationDeadline)?.toLocaleDateString('en-IN')}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default CollegeCard;