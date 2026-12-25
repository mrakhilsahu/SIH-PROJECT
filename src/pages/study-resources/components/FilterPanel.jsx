import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const FilterPanel = ({ filters, onFilterChange }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const filterOptions = {
    category: [
      { value: 'all', label: 'All Subjects' },
      { value: 'Physics', label: 'Physics' },
      { value: 'Chemistry', label: 'Chemistry' },
      { value: 'Mathematics', label: 'Mathematics' },
      { value: 'Biology', label: 'Biology' },
      { value: 'English', label: 'English' },
      { value: 'Computer Science', label: 'Computer Science' }
    ],
    difficulty: [
      { value: 'all', label: 'All Levels' },
      { value: 'beginner', label: 'Beginner' },
      { value: 'intermediate', label: 'Intermediate' },
      { value: 'advanced', label: 'Advanced' }
    ],
    contentType: [
      { value: 'all', label: 'All Types' },
      { value: 'video', label: 'Videos' },
      { value: 'test', label: 'Practice Tests' },
      { value: 'guide', label: 'Study Guides' },
      { value: 'interactive', label: 'Interactive' }
    ],
    careerPath: [
      { value: 'all', label: 'All Paths' },
      { value: 'engineering', label: 'Engineering' },
      { value: 'medical', label: 'Medical' },
      { value: 'commerce', label: 'Commerce' },
      { value: 'technology', label: 'Technology' },
      { value: 'arts', label: 'Arts' }
    ]
  };

  const getActiveFiltersCount = () => {
    return Object.values(filters)?.filter(value => value !== 'all')?.length;
  };

  const clearAllFilters = () => {
    const clearedFilters = Object.keys(filters)?.reduce((acc, key) => {
      acc[key] = 'all';
      return acc;
    }, {});
    
    Object.keys(clearedFilters)?.forEach(key => {
      onFilterChange(key, 'all');
    });
  };

  return (
    <div className="bg-card border border-border rounded-xl">
      {/* Mobile Filter Header */}
      <div className="lg:hidden">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between p-4 text-left"
        >
          <div className="flex items-center space-x-2">
            <Icon name="Filter" size={16} />
            <span className="font-heading font-medium text-foreground">Filters</span>
            {getActiveFiltersCount() > 0 && (
              <span className="px-2 py-1 bg-primary text-white text-xs font-mono rounded-full">
                {getActiveFiltersCount()}
              </span>
            )}
          </div>
          <Icon name={isExpanded ? 'ChevronUp' : 'ChevronDown'} size={16} />
        </button>
      </div>
      {/* Filter Content */}
      <div className={`${isExpanded ? 'block' : 'hidden'} lg:block`}>
        <div className="p-4 lg:p-6">
          {/* Desktop Filter Header */}
          <div className="hidden lg:flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <Icon name="Filter" size={16} />
              <h3 className="font-heading font-medium text-foreground">Filters</h3>
              {getActiveFiltersCount() > 0 && (
                <span className="px-2 py-1 bg-primary text-white text-xs font-mono rounded-full">
                  {getActiveFiltersCount()}
                </span>
              )}
            </div>
            {getActiveFiltersCount() > 0 && (
              <button
                onClick={clearAllFilters}
                className="text-sm text-muted-foreground hover:text-primary transition-smooth"
              >
                Clear all
              </button>
            )}
          </div>

          {/* Filter Groups */}
          <div className="space-y-6">
            {Object.entries(filterOptions)?.map(([filterKey, options]) => (
              <div key={filterKey}>
                <h4 className="font-heading font-medium text-foreground mb-3 text-sm uppercase tracking-wide">
                  {filterKey === 'contentType' ? 'Content Type' : 
                   filterKey === 'careerPath' ? 'Career Path' :
                   filterKey?.charAt(0)?.toUpperCase() + filterKey?.slice(1)}
                </h4>
                <div className="space-y-2">
                  {options?.map((option) => (
                    <label 
                      key={option?.value}
                      className="flex items-center space-x-3 cursor-pointer group"
                    >
                      <input
                        type="radio"
                        name={filterKey}
                        value={option?.value}
                        checked={filters?.[filterKey] === option?.value}
                        onChange={(e) => onFilterChange(filterKey, e?.target?.value)}
                        className="w-4 h-4 text-primary focus:ring-primary border-border"
                      />
                      <span className="text-sm font-body text-muted-foreground group-hover:text-foreground transition-smooth">
                        {option?.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Clear Button */}
          <div className="lg:hidden mt-6">
            {getActiveFiltersCount() > 0 && (
              <button
                onClick={clearAllFilters}
                className="w-full px-4 py-2 bg-muted text-muted-foreground rounded-lg hover:bg-muted/80 transition-smooth"
              >
                Clear All Filters
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;