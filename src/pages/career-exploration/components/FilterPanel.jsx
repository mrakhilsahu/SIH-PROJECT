import React from 'react';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const FilterPanel = ({ 
  filters, 
  onFilterChange, 
  onClearFilters, 
  isCollapsed, 
  onToggleCollapse 
}) => {
  const streamOptions = [
    { value: 'all', label: 'All Streams' },
    { value: 'science', label: 'Science' },
    { value: 'commerce', label: 'Commerce' },
    { value: 'arts', label: 'Arts' },
    { value: 'vocational', label: 'Vocational' }
  ];

  const experienceOptions = [
    { value: 'all', label: 'All Levels' },
    { value: 'entry', label: 'Entry Level (0-2 years)' },
    { value: 'mid', label: 'Mid Level (3-7 years)' },
    { value: 'senior', label: 'Senior Level (8+ years)' }
  ];

  const locationOptions = [
    { value: 'all', label: 'All Locations' },
    { value: 'metro', label: 'Metro Cities' },
    { value: 'tier2', label: 'Tier 2 Cities' },
    { value: 'remote', label: 'Remote Work' },
    { value: 'government', label: 'Government Sector' }
  ];

  const salaryOptions = [
    { value: 'all', label: 'All Salary Ranges' },
    { value: '0-3', label: '₹0-3 LPA' },
    { value: '3-8', label: '₹3-8 LPA' },
    { value: '8-15', label: '₹8-15 LPA' },
    { value: '15+', label: '₹15+ LPA' }
  ];

  const hasActiveFilters = filters?.stream !== 'all' || 
                          filters?.experience !== 'all' || 
                          filters?.location !== 'all' || 
                          filters?.salary !== 'all';

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Mobile Toggle Header */}
      <div className="lg:hidden flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Filter" size={20} color="var(--color-primary)" />
          <span className="font-heading font-medium text-foreground">Filters</span>
          {hasActiveFilters && (
            <span className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded-full font-mono">
              Active
            </span>
          )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleCollapse}
          iconName={isCollapsed ? "ChevronDown" : "ChevronUp"}
        >
          {isCollapsed ? 'Show' : 'Hide'}
        </Button>
      </div>
      {/* Filter Content */}
      <div className={`p-4 space-y-4 ${isCollapsed ? 'hidden lg:block' : 'block'}`}>
        {/* Desktop Header */}
        <div className="hidden lg:flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="Filter" size={20} color="var(--color-primary)" />
            <span className="font-heading font-medium text-foreground">Filter Careers</span>
          </div>
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              iconName="X"
              iconPosition="left"
            >
              Clear All
            </Button>
          )}
        </div>

        {/* Filter Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4">
          <Select
            label="Stream"
            options={streamOptions}
            value={filters?.stream}
            onChange={(value) => onFilterChange('stream', value)}
            className="w-full"
          />

          <Select
            label="Experience Level"
            options={experienceOptions}
            value={filters?.experience}
            onChange={(value) => onFilterChange('experience', value)}
            className="w-full"
          />

          <Select
            label="Location Preference"
            options={locationOptions}
            value={filters?.location}
            onChange={(value) => onFilterChange('location', value)}
            className="w-full"
          />

          <Select
            label="Salary Range"
            options={salaryOptions}
            value={filters?.salary}
            onChange={(value) => onFilterChange('salary', value)}
            className="w-full"
          />
        </div>

        {/* Mobile Clear Button */}
        {hasActiveFilters && (
          <div className="lg:hidden pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onClearFilters}
              iconName="X"
              iconPosition="left"
              fullWidth
            >
              Clear All Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterPanel;