import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ShortlistPanel = ({ shortlistedColleges, onRemoveFromShortlist, onViewDetails, onCompare }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedForComparison, setSelectedForComparison] = useState([]);

  const handleComparisonToggle = (collegeId) => {
    setSelectedForComparison(prev => {
      if (prev?.includes(collegeId)) {
        return prev?.filter(id => id !== collegeId);
      } else if (prev?.length < 3) {
        return [...prev, collegeId];
      }
      return prev;
    });
  };

  const handleCompare = () => {
    if (selectedForComparison?.length >= 2) {
      onCompare(selectedForComparison);
    }
  };

  if (shortlistedColleges?.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Heart" size={24} color="var(--color-muted-foreground)" />
          </div>
          <h3 className="font-heading font-semibold text-lg text-foreground mb-2">No Shortlisted Colleges</h3>
          <p className="text-muted-foreground text-sm">
            Start adding colleges to your shortlist to compare and track them easily.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <Icon name="Heart" size={20} color="var(--color-accent)" />
          <h2 className="font-heading font-semibold text-lg text-foreground">Shortlisted Colleges</h2>
          <span className="px-2 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium">
            {shortlistedColleges?.length}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          {selectedForComparison?.length >= 2 && (
            <Button
              variant="default"
              size="sm"
              onClick={handleCompare}
              iconName="GitCompare"
              iconPosition="left"
              iconSize={16}
            >
              Compare ({selectedForComparison?.length})
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="lg:hidden"
          >
            <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={20} />
          </Button>
        </div>
      </div>
      {/* Content */}
      <div className={`${isExpanded ? 'block' : 'hidden lg:block'}`}>
        <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
          {shortlistedColleges?.map((college) => (
            <div
              key={college?.id}
              className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-muted/50 transition-smooth"
            >
              {/* Comparison Checkbox */}
              <div className="flex-shrink-0">
                <input
                  type="checkbox"
                  checked={selectedForComparison?.includes(college?.id)}
                  onChange={() => handleComparisonToggle(college?.id)}
                  disabled={!selectedForComparison?.includes(college?.id) && selectedForComparison?.length >= 3}
                  className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
                />
              </div>

              {/* College Image */}
              <div className="w-12 h-12 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={college?.image}
                  alt={college?.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* College Info */}
              <div className="flex-1 min-w-0">
                <h4 className="font-body font-medium text-sm text-foreground truncate">
                  {college?.name}
                </h4>
                <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-1">
                  <Icon name="MapPin" size={12} />
                  <span className="truncate">{college?.location}</span>
                </div>
                <div className="flex items-center space-x-3 mt-1">
                  <span className="text-xs text-muted-foreground">
                    Cut-off: <span className="text-foreground font-medium">{college?.cutoffScore}%</span>
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Fee: <span className="text-foreground font-medium">₹{(college?.annualFee / 1000)?.toFixed(0)}K</span>
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-1 flex-shrink-0">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onViewDetails(college?.id)}
                  className="p-1"
                >
                  <Icon name="Eye" size={16} />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemoveFromShortlist(college?.id)}
                  className="p-1 text-error hover:text-error"
                >
                  <Icon name="X" size={16} />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Help Text */}
        {shortlistedColleges?.length >= 2 && (
          <div className="p-4 border-t border-border">
            <div className="flex items-start space-x-2 text-xs text-muted-foreground">
              <Icon name="Info" size={14} className="mt-0.5 flex-shrink-0" />
              <p>
                Select 2-3 colleges using checkboxes to compare their programs, fees, and facilities side by side.
                {selectedForComparison?.length === 3 && " (Maximum 3 colleges can be compared)"}
              </p>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="p-4 border-t border-border">
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              fullWidth
              iconName="Download"
              iconPosition="left"
              iconSize={16}
            >
              Export List
            </Button>
            <Button
              variant="outline"
              size="sm"
              fullWidth
              iconName="Share"
              iconPosition="left"
              iconSize={16}
            >
              Share List
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShortlistPanel;