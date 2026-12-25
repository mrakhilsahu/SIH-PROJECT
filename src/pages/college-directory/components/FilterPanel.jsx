import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ filters, onFiltersChange, resultCount, onClearFilters }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const stateOptions = [
    { value: '', label: 'All States' },
    { value: 'maharashtra', label: 'Maharashtra' },
    { value: 'karnataka', label: 'Karnataka' },
    { value: 'tamil-nadu', label: 'Tamil Nadu' },
    { value: 'delhi', label: 'Delhi' },
    { value: 'uttar-pradesh', label: 'Uttar Pradesh' },
    { value: 'west-bengal', label: 'West Bengal' },
    { value: 'gujarat', label: 'Gujarat' },
    { value: 'rajasthan', label: 'Rajasthan' },
    { value: 'punjab', label: 'Punjab' },
    { value: 'haryana', label: 'Haryana' }
  ];

  const courseOptions = [
    { value: '', label: 'All Courses' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'medicine', label: 'Medicine' },
    { value: 'commerce', label: 'Commerce' },
    { value: 'arts', label: 'Arts' },
    { value: 'science', label: 'Science' },
    { value: 'law', label: 'Law' },
    { value: 'management', label: 'Management' },
    { value: 'pharmacy', label: 'Pharmacy' },
    { value: 'agriculture', label: 'Agriculture' },
    { value: 'architecture', label: 'Architecture' }
  ];

  const mediumOptions = [
    { value: '', label: 'All Languages' },
    { value: 'english', label: 'English' },
    { value: 'hindi', label: 'Hindi' },
    { value: 'marathi', label: 'Marathi' },
    { value: 'tamil', label: 'Tamil' },
    { value: 'telugu', label: 'Telugu' },
    { value: 'kannada', label: 'Kannada' },
    { value: 'gujarati', label: 'Gujarati' },
    { value: 'bengali', label: 'Bengali' }
  ];

  const facilityOptions = [
    { id: 'hostel', label: 'Hostel' },
    { id: 'library', label: 'Library' },
    { id: 'labs', label: 'Laboratories' },
    { id: 'internet', label: 'Internet/WiFi' },
    { id: 'sports', label: 'Sports Complex' },
    { id: 'canteen', label: 'Canteen' },
    { id: 'medical', label: 'Medical Facility' },
    { id: 'transport', label: 'Transport' }
  ];

  const handleInputChange = (field, value) => {
    onFiltersChange({
      ...filters,
      [field]: value
    });
  };

  const handleFacilityChange = (facilityId, checked) => {
    const updatedFacilities = checked
      ? [...filters?.facilities, facilityId]
      : filters?.facilities?.filter(f => f !== facilityId);
    
    onFiltersChange({
      ...filters,
      facilities: updatedFacilities
    });
  };

  const hasActiveFilters = () => {
    return filters?.search || 
           filters?.state || 
           filters?.course || 
           filters?.medium || 
           filters?.facilities?.length > 0 ||
           filters?.governmentOnly ||
           filters?.minCutoff ||
           filters?.maxFee;
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Filter Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <Icon name="Filter" size={20} color="var(--color-primary)" />
          <h2 className="font-heading font-semibold text-lg text-foreground">Filters</h2>
          <span className="px-2 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
            {resultCount} colleges
          </span>
        </div>
        <div className="flex items-center space-x-2">
          {hasActiveFilters() && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              iconName="X"
              iconPosition="left"
              iconSize={16}
            >
              Clear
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
      {/* Filter Content */}
      <div className={`p-4 space-y-6 ${isExpanded ? 'block' : 'hidden lg:block'}`}>
        {/* Search */}
        <div>
          <Input
            type="search"
            placeholder="Search colleges by name or location..."
            value={filters?.search}
            onChange={(e) => handleInputChange('search', e?.target?.value)}
            className="w-full"
          />
        </div>

        {/* State Selection */}
        <div>
          <Select
            label="State"
            options={stateOptions}
            value={filters?.state}
            onChange={(value) => handleInputChange('state', value)}
            searchable
          />
        </div>

        {/* Course Selection */}
        <div>
          <Select
            label="Course/Stream"
            options={courseOptions}
            value={filters?.course}
            onChange={(value) => handleInputChange('course', value)}
            searchable
          />
        </div>

        {/* Medium of Instruction */}
        <div>
          <Select
            label="Medium of Instruction"
            options={mediumOptions}
            value={filters?.medium}
            onChange={(value) => handleInputChange('medium', value)}
          />
        </div>

        {/* Government Only */}
        <div>
          <Checkbox
            label="Government colleges only"
            description="Show only government-funded institutions"
            checked={filters?.governmentOnly}
            onChange={(e) => handleInputChange('governmentOnly', e?.target?.checked)}
          />
        </div>

        {/* Cut-off Score Range */}
        <div className="grid grid-cols-2 gap-3">
          <Input
            type="number"
            label="Min Cut-off %"
            placeholder="0"
            value={filters?.minCutoff}
            onChange={(e) => handleInputChange('minCutoff', e?.target?.value)}
            min="0"
            max="100"
          />
          <Input
            type="number"
            label="Max Fee (₹)"
            placeholder="100000"
            value={filters?.maxFee}
            onChange={(e) => handleInputChange('maxFee', e?.target?.value)}
            min="0"
          />
        </div>

        {/* Facilities */}
        <div>
          <h3 className="font-body font-medium text-sm text-foreground mb-3">Required Facilities</h3>
          <div className="grid grid-cols-2 gap-2">
            {facilityOptions?.map((facility) => (
              <Checkbox
                key={facility?.id}
                label={facility?.label}
                checked={filters?.facilities?.includes(facility?.id)}
                onChange={(e) => handleFacilityChange(facility?.id, e?.target?.checked)}
                size="sm"
              />
            ))}
          </div>
        </div>

        {/* Distance Filter */}
        <div>
          <label className="block font-body font-medium text-sm text-foreground mb-2">
            Maximum Distance
          </label>
          <div className="space-y-2">
            <input
              type="range"
              min="0"
              max="500"
              step="10"
              value={filters?.maxDistance || 100}
              onChange={(e) => handleInputChange('maxDistance', parseInt(e?.target?.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>0 km</span>
              <span className="font-medium text-foreground">
                {filters?.maxDistance || 100} km
              </span>
              <span>500+ km</span>
            </div>
          </div>
        </div>

        {/* Apply Filters Button (Mobile) */}
        <div className="lg:hidden pt-4 border-t border-border">
          <Button
            variant="default"
            fullWidth
            onClick={() => setIsExpanded(false)}
            iconName="Search"
            iconPosition="left"
            iconSize={16}
          >
            Show {resultCount} Results
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;