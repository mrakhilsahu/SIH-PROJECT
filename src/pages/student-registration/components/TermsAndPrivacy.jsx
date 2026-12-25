import React from 'react';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const TermsAndPrivacy = ({ formData, setFormData, errors }) => {
  const handleCheckboxChange = (field, checked) => {
    setFormData(prev => ({
      ...prev,
      [field]: checked
    }));
  };

  return (
    <div className="space-y-6 bg-muted/20 border border-border rounded-lg p-6">
      <div className="flex items-start space-x-3">
        <Icon name="Shield" size={24} color="var(--color-primary)" />
        <div>
          <h3 className="font-body text-lg font-medium text-foreground mb-2">
            Terms & Privacy Agreement
          </h3>
          <p className="font-caption text-sm text-muted-foreground">
            Please review and accept our terms to complete your registration
          </p>
        </div>
      </div>
      <div className="space-y-4">
        <Checkbox
          label="I agree to the Terms of Service"
          description="By checking this, you agree to our platform's terms and conditions for using CareerPath Advisor services."
          checked={formData?.acceptTerms}
          onChange={(e) => handleCheckboxChange('acceptTerms', e?.target?.checked)}
          error={errors?.acceptTerms}
          required
        />

        <Checkbox
          label="I accept the Privacy Policy"
          description="We respect your privacy and will handle your personal information according to our privacy policy."
          checked={formData?.acceptPrivacy}
          onChange={(e) => handleCheckboxChange('acceptPrivacy', e?.target?.checked)}
          error={errors?.acceptPrivacy}
          required
        />

        <Checkbox
          label="I consent to receive educational updates and notifications"
          description="Get notified about new career opportunities, college admissions, scholarships, and platform updates via email and SMS."
          checked={formData?.acceptNotifications}
          onChange={(e) => handleCheckboxChange('acceptNotifications', e?.target?.checked)}
        />

        <Checkbox
          label="I agree to share anonymous usage data for platform improvement"
          description="Help us improve CareerPath Advisor by sharing anonymous usage statistics and feedback data."
          checked={formData?.acceptAnalytics}
          onChange={(e) => handleCheckboxChange('acceptAnalytics', e?.target?.checked)}
        />
      </div>
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={16} color="var(--color-accent)" />
          <div>
            <p className="font-caption text-xs text-muted-foreground">
              <strong>Data Security:</strong> Your personal information is encrypted and stored securely. 
              We never share your data with third parties without your explicit consent. You can update 
              your preferences or delete your account at any time from your profile settings.
            </p>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Lock" size={16} color="var(--color-success)" />
          <span className="font-caption text-xs text-success">Secure Registration</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Users" size={16} color="var(--color-primary)" />
          <span className="font-caption text-xs text-muted-foreground">
            Join 50,000+ students
          </span>
        </div>
      </div>
    </div>
  );
};

export default TermsAndPrivacy;