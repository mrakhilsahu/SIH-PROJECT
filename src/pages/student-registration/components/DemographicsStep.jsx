import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const DemographicsStep = ({ formData, setFormData, errors }) => {
  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const genderOptions = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' },
    { value: 'prefer-not-to-say', label: 'Prefer not to say' }
  ];

  const classOptions = [
    { value: 'class-10', label: 'Class 10 (Currently studying)' },
    { value: 'class-10-completed', label: 'Class 10 (Completed)' },
    { value: 'class-12', label: 'Class 12 (Currently studying)' },
    { value: 'class-12-completed', label: 'Class 12 (Completed)' }
  ];

  const streamOptions = [
    { value: 'science-pcm', label: 'Science (PCM - Physics, Chemistry, Mathematics)' },
    { value: 'science-pcb', label: 'Science (PCB - Physics, Chemistry, Biology)' },
    { value: 'science-pcmb', label: 'Science (PCMB - All subjects)' },
    { value: 'commerce', label: 'Commerce' },
    { value: 'arts', label: 'Arts/Humanities' },
    { value: 'vocational', label: 'Vocational' },
    { value: 'not-decided', label: 'Not decided yet' }
  ];

  const stateOptions = [
    { value: 'andhra-pradesh', label: 'Andhra Pradesh' },
    { value: 'arunachal-pradesh', label: 'Arunachal Pradesh' },
    { value: 'assam', label: 'Assam' },
    { value: 'bihar', label: 'Bihar' },
    { value: 'chhattisgarh', label: 'Chhattisgarh' },
    { value: 'goa', label: 'Goa' },
    { value: 'gujarat', label: 'Gujarat' },
    { value: 'haryana', label: 'Haryana' },
    { value: 'himachal-pradesh', label: 'Himachal Pradesh' },
    { value: 'jharkhand', label: 'Jharkhand' },
    { value: 'karnataka', label: 'Karnataka' },
    { value: 'kerala', label: 'Kerala' },
    { value: 'madhya-pradesh', label: 'Madhya Pradesh' },
    { value: 'maharashtra', label: 'Maharashtra' },
    { value: 'manipur', label: 'Manipur' },
    { value: 'meghalaya', label: 'Meghalaya' },
    { value: 'mizoram', label: 'Mizoram' },
    { value: 'nagaland', label: 'Nagaland' },
    { value: 'odisha', label: 'Odisha' },
    { value: 'punjab', label: 'Punjab' },
    { value: 'rajasthan', label: 'Rajasthan' },
    { value: 'sikkim', label: 'Sikkim' },
    { value: 'tamil-nadu', label: 'Tamil Nadu' },
    { value: 'telangana', label: 'Telangana' },
    { value: 'tripura', label: 'Tripura' },
    { value: 'uttar-pradesh', label: 'Uttar Pradesh' },
    { value: 'uttarakhand', label: 'Uttarakhand' },
    { value: 'west-bengal', label: 'West Bengal' },
    { value: 'delhi', label: 'Delhi' }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="font-heading text-2xl font-semibold text-foreground mb-2">
          Academic Information
        </h2>
        <p className="font-body text-muted-foreground">
          Help us understand your educational background for better recommendations
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Age"
          type="number"
          placeholder="Enter your age"
          min="14"
          max="25"
          value={formData?.age}
          onChange={(e) => handleInputChange('age', e?.target?.value)}
          error={errors?.age}
          required
        />

        <Select
          label="Gender"
          options={genderOptions}
          value={formData?.gender}
          onChange={(value) => handleInputChange('gender', value)}
          error={errors?.gender}
          required
        />
      </div>
      <Select
        label="Current Academic Status"
        description="Select your current class or completed education level"
        options={classOptions}
        value={formData?.currentClass}
        onChange={(value) => handleInputChange('currentClass', value)}
        error={errors?.currentClass}
        required
      />
      {(formData?.currentClass === 'class-12' || formData?.currentClass === 'class-12-completed') && (
        <Select
          label="Stream/Subject Combination"
          description="Select your current or intended stream for Class 12"
          options={streamOptions}
          value={formData?.stream}
          onChange={(value) => handleInputChange('stream', value)}
          error={errors?.stream}
          required
        />
      )}
      <Select
        label="State/Union Territory"
        description="Select your state for region-specific college and career information"
        options={stateOptions}
        value={formData?.state}
        onChange={(value) => handleInputChange('state', value)}
        error={errors?.state}
        searchable
        required
      />
      <Input
        label="City"
        type="text"
        placeholder="Enter your city name"
        description="This helps us show nearby colleges and opportunities"
        value={formData?.city}
        onChange={(e) => handleInputChange('city', e?.target?.value)}
        error={errors?.city}
        required
      />
      <Input
        label="School Name"
        type="text"
        placeholder="Enter your current school name"
        description="Optional - helps us understand your educational background"
        value={formData?.schoolName}
        onChange={(e) => handleInputChange('schoolName', e?.target?.value)}
        error={errors?.schoolName}
      />
    </div>
  );
};

export default DemographicsStep;