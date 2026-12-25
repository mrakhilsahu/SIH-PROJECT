import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import RegistrationProgress from './components/RegistrationProgress';
import BasicInfoStep from './components/BasicInfoStep';
import DemographicsStep from './components/DemographicsStep';
import InterestsStep from './components/InterestsStep';
import TermsAndPrivacy from './components/TermsAndPrivacy';

const StudentRegistration = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    // Basic Info
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    preferredLanguage: 'english',
    
    // Demographics
    age: '',
    gender: '',
    currentClass: '',
    stream: '',
    state: '',
    city: '',
    schoolName: '',
    
    // Interests
    favoriteSubjects: [],
    careerInterests: [],
    primaryMotivation: '',
    
    // Terms
    acceptTerms: false,
    acceptPrivacy: false,
    acceptNotifications: false,
    acceptAnalytics: false
  });

  const totalSteps = 3;

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!formData?.firstName?.trim()) newErrors.firstName = 'First name is required';
      if (!formData?.lastName?.trim()) newErrors.lastName = 'Last name is required';
      if (!formData?.email?.trim()) {
        newErrors.email = 'Email is required';
      } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
      if (!formData?.phone?.trim()) {
        newErrors.phone = 'Phone number is required';
      } else if (!/^\d{10}$/?.test(formData?.phone?.replace(/\D/g, ''))) {
        newErrors.phone = 'Please enter a valid 10-digit phone number';
      }
      if (!formData?.password) {
        newErrors.password = 'Password is required';
      } else if (formData?.password?.length < 8) {
        newErrors.password = 'Password must be at least 8 characters long';
      }
      if (formData?.password !== formData?.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
      if (!formData?.preferredLanguage) newErrors.preferredLanguage = 'Please select a preferred language';
    }

    if (step === 2) {
      if (!formData?.age) newErrors.age = 'Age is required';
      if (!formData?.gender) newErrors.gender = 'Gender selection is required';
      if (!formData?.currentClass) newErrors.currentClass = 'Academic status is required';
      if ((formData?.currentClass === 'class-12' || formData?.currentClass === 'class-12-completed') && !formData?.stream) {
        newErrors.stream = 'Stream selection is required for Class 12 students';
      }
      if (!formData?.state) newErrors.state = 'State selection is required';
      if (!formData?.city?.trim()) newErrors.city = 'City is required';
    }

    if (step === 3) {
      if (formData?.favoriteSubjects?.length < 3) {
        newErrors.favoriteSubjects = 'Please select at least 3 favorite subjects';
      }
      if (formData?.careerInterests?.length === 0) {
        newErrors.careerInterests = 'Please select at least one career field of interest';
      }
      if (!formData?.primaryMotivation) {
        newErrors.primaryMotivation = 'Please select your primary career motivation';
      }
      if (!formData?.acceptTerms) {
        newErrors.acceptTerms = 'You must accept the Terms of Service to continue';
      }
      if (!formData?.acceptPrivacy) {
        newErrors.acceptPrivacy = 'You must accept the Privacy Policy to continue';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setErrors({});
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return;

    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Store user data in localStorage (mock authentication)
      const userData = {
        id: Date.now(),
        name: `${formData?.firstName} ${formData?.lastName}`,
        email: formData?.email,
        phone: formData?.phone,
        registrationDate: new Date()?.toISOString(),
        ...formData
      };
      
      localStorage.setItem('userData', JSON.stringify(userData));
      localStorage.setItem('userToken', 'mock-jwt-token-' + Date.now());
      localStorage.setItem('registrationComplete', 'true');
      
      // Navigate to dashboard
      navigate('/student-dashboard');
    } catch (error) {
      setErrors({ submit: 'Registration failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <BasicInfoStep 
            formData={formData} 
            setFormData={setFormData} 
            errors={errors} 
          />
        );
      case 2:
        return (
          <DemographicsStep 
            formData={formData} 
            setFormData={setFormData} 
            errors={errors} 
          />
        );
      case 3:
        return (
          <div className="space-y-8">
            <InterestsStep 
              formData={formData} 
              setFormData={setFormData} 
              errors={errors} 
            />
            <TermsAndPrivacy 
              formData={formData} 
              setFormData={setFormData} 
              errors={errors} 
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Helmet>
        <title>Student Registration - CareerPath Advisor</title>
        <meta name="description" content="Join CareerPath Advisor to get personalized career guidance, college recommendations, and educational pathway mapping for your future success." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="bg-card border border-border rounded-xl shadow-elevation-1 overflow-hidden">
            {/* Header Section */}
            <div className="bg-gradient-to-r from-primary/5 to-accent/5 px-8 py-6 border-b border-border">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="font-heading text-3xl font-bold text-foreground mb-2">
                    Create Your Account
                  </h1>
                  <p className="font-body text-muted-foreground">
                    Start your personalized career guidance journey today
                  </p>
                </div>
                <div className="hidden md:flex items-center space-x-4">
                  <div className="flex items-center space-x-2 px-4 py-2 bg-card border border-border rounded-lg">
                    <Icon name="Users" size={16} color="var(--color-primary)" />
                    <span className="font-mono text-sm text-muted-foreground">50,000+ students</span>
                  </div>
                  <div className="flex items-center space-x-2 px-4 py-2 bg-card border border-border rounded-lg">
                    <Icon name="Star" size={16} color="var(--color-warning)" />
                    <span className="font-mono text-sm text-muted-foreground">4.8/5 rating</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Progress and Form */}
            <div className="px-8 py-8">
              <RegistrationProgress currentStep={currentStep} totalSteps={totalSteps} />
              
              {errors?.submit && (
                <div className="mb-6 p-4 bg-error/10 border border-error/20 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Icon name="AlertCircle" size={16} color="var(--color-error)" />
                    <span className="font-body text-sm text-error">{errors?.submit}</span>
                  </div>
                </div>
              )}

              <div className="mb-8">
                {renderStepContent()}
              </div>

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between pt-6 border-t border-border">
                <div>
                  {currentStep > 1 && (
                    <Button
                      variant="outline"
                      onClick={handlePrevious}
                      iconName="ChevronLeft"
                      iconPosition="left"
                    >
                      Previous
                    </Button>
                  )}
                </div>

                <div className="flex items-center space-x-4">
                  <Link
                    to="/student-login"
                    className="font-body text-sm text-muted-foreground hover:text-foreground transition-smooth"
                  >
                    Already have an account? <span className="text-primary">Sign in</span>
                  </Link>
                  
                  {currentStep < totalSteps ? (
                    <Button
                      variant="default"
                      onClick={handleNext}
                      iconName="ChevronRight"
                      iconPosition="right"
                    >
                      Next Step
                    </Button>
                  ) : (
                    <Button
                      variant="default"
                      onClick={handleSubmit}
                      loading={isLoading}
                      iconName="UserPlus"
                      iconPosition="left"
                    >
                      Create Account
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <Icon name="Shield" size={32} color="var(--color-success)" className="mx-auto mb-3" />
              <h3 className="font-body font-medium text-foreground mb-2">Secure & Private</h3>
              <p className="font-caption text-sm text-muted-foreground">
                Your data is encrypted and protected with industry-standard security measures.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <Icon name="Zap" size={32} color="var(--color-warning)" className="mx-auto mb-3" />
              <h3 className="font-body font-medium text-foreground mb-2">Instant Results</h3>
              <p className="font-caption text-sm text-muted-foreground">
                Get personalized career recommendations immediately after completing your profile.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <Icon name="HeartHandshake" size={32} color="var(--color-accent)" className="mx-auto mb-3" />
              <h3 className="font-body font-medium text-foreground mb-2">Expert Support</h3>
              <p className="font-caption text-sm text-muted-foreground">
                Access to career counselors and mentors throughout your educational journey.
              </p>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default StudentRegistration;