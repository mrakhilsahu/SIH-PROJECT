import React from 'react';
import { Checkbox, CheckboxGroup } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const InterestsStep = ({ formData, setFormData, errors }) => {
  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubjectChange = (subject, checked) => {
    setFormData(prev => ({
      ...prev,
      favoriteSubjects: checked
        ? [...prev?.favoriteSubjects, subject]
        : prev?.favoriteSubjects?.filter(s => s !== subject)
    }));
  };

  const handleCareerInterestChange = (interest, checked) => {
    setFormData(prev => ({
      ...prev,
      careerInterests: checked
        ? [...prev?.careerInterests, interest]
        : prev?.careerInterests?.filter(i => i !== interest)
    }));
  };

  const subjects = [
    { id: 'mathematics', label: 'Mathematics', icon: 'Calculator' },
    { id: 'physics', label: 'Physics', icon: 'Atom' },
    { id: 'chemistry', label: 'Chemistry', icon: 'TestTube' },
    { id: 'biology', label: 'Biology', icon: 'Microscope' },
    { id: 'english', label: 'English', icon: 'BookOpen' },
    { id: 'hindi', label: 'Hindi', icon: 'Languages' },
    { id: 'history', label: 'History', icon: 'Clock' },
    { id: 'geography', label: 'Geography', icon: 'Globe' },
    { id: 'economics', label: 'Economics', icon: 'TrendingUp' },
    { id: 'political-science', label: 'Political Science', icon: 'Users' },
    { id: 'computer-science', label: 'Computer Science', icon: 'Monitor' },
    { id: 'arts', label: 'Arts & Crafts', icon: 'Palette' }
  ];

  const careerFields = [
    { id: 'engineering', label: 'Engineering & Technology', icon: 'Cog' },
    { id: 'medical', label: 'Medical & Healthcare', icon: 'Heart' },
    { id: 'business', label: 'Business & Management', icon: 'Briefcase' },
    { id: 'arts-design', label: 'Arts & Design', icon: 'Palette' },
    { id: 'education', label: 'Education & Teaching', icon: 'GraduationCap' },
    { id: 'law', label: 'Law & Legal Services', icon: 'Scale' },
    { id: 'media', label: 'Media & Communication', icon: 'Megaphone' },
    { id: 'sports', label: 'Sports & Fitness', icon: 'Trophy' },
    { id: 'agriculture', label: 'Agriculture & Environment', icon: 'Leaf' },
    { id: 'defense', label: 'Defense & Security', icon: 'Shield' },
    { id: 'research', label: 'Research & Development', icon: 'Search' },
    { id: 'entrepreneurship', label: 'Entrepreneurship', icon: 'Lightbulb' }
  ];

  const motivationOptions = [
    { value: 'high-salary', label: 'High salary potential' },
    { value: 'job-security', label: 'Job security and stability' },
    { value: 'passion', label: 'Following my passion and interests' },
    { value: 'social-impact', label: 'Making a positive social impact' },
    { value: 'creativity', label: 'Creative and innovative work' },
    { value: 'work-life-balance', label: 'Good work-life balance' },
    { value: 'growth-opportunities', label: 'Career growth opportunities' },
    { value: 'family-expectations', label: 'Family expectations and traditions' }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="font-heading text-2xl font-semibold text-foreground mb-2">
          Your Interests & Preferences
        </h2>
        <p className="font-body text-muted-foreground">
          Tell us what excites you to get personalized career recommendations
        </p>
      </div>
      <div className="space-y-6">
        <div>
          <h3 className="font-body text-lg font-medium text-foreground mb-4">
            Favorite Subjects
          </h3>
          <p className="font-caption text-sm text-muted-foreground mb-4">
            Select the subjects you enjoy studying the most (choose at least 3)
          </p>
          <CheckboxGroup error={errors?.favoriteSubjects}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {subjects?.map((subject) => (
                <div
                  key={subject?.id}
                  className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-muted/50 transition-smooth"
                >
                  <Checkbox
                    checked={formData?.favoriteSubjects?.includes(subject?.id)}
                    onChange={(e) => handleSubjectChange(subject?.id, e?.target?.checked)}
                  />
                  <Icon name={subject?.icon} size={20} color="var(--color-primary)" />
                  <span className="font-body text-sm text-foreground">{subject?.label}</span>
                </div>
              ))}
            </div>
          </CheckboxGroup>
        </div>

        <div>
          <h3 className="font-body text-lg font-medium text-foreground mb-4">
            Career Fields of Interest
          </h3>
          <p className="font-caption text-sm text-muted-foreground mb-4">
            Which career fields spark your curiosity? (select multiple)
          </p>
          <CheckboxGroup error={errors?.careerInterests}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {careerFields?.map((field) => (
                <div
                  key={field?.id}
                  className="flex items-center space-x-3 p-4 border border-border rounded-lg hover:bg-muted/50 transition-smooth"
                >
                  <Checkbox
                    checked={formData?.careerInterests?.includes(field?.id)}
                    onChange={(e) => handleCareerInterestChange(field?.id, e?.target?.checked)}
                  />
                  <Icon name={field?.icon} size={20} color="var(--color-accent)" />
                  <span className="font-body text-sm text-foreground">{field?.label}</span>
                </div>
              ))}
            </div>
          </CheckboxGroup>
        </div>

        <Select
          label="Primary Career Motivation"
          description="What motivates you most when thinking about your future career?"
          options={motivationOptions}
          value={formData?.primaryMotivation}
          onChange={(value) => handleInputChange('primaryMotivation', value)}
          error={errors?.primaryMotivation}
          required
        />

        <div className="bg-muted/30 border border-border rounded-lg p-6">
          <div className="flex items-start space-x-3">
            <Icon name="Lightbulb" size={20} color="var(--color-warning)" />
            <div>
              <h4 className="font-body font-medium text-foreground mb-2">
                Why do we ask these questions?
              </h4>
              <p className="font-caption text-sm text-muted-foreground">
                Your interests and preferences help our AI system recommend the most suitable career paths, 
                college courses, and educational opportunities tailored specifically for you. This information 
                ensures you receive personalized guidance that aligns with your passions and goals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterestsStep;