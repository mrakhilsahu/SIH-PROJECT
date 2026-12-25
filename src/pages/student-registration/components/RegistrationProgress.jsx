import React from 'react';
import Icon from '../../../components/AppIcon';

const RegistrationProgress = ({ currentStep, totalSteps }) => {
  const steps = [
    { number: 1, title: 'Basic Info', description: 'Personal details' },
    { number: 2, title: 'Demographics', description: 'Academic info' },
    { number: 3, title: 'Interests', description: 'Career preferences' }
  ];

  return (
    <div className="w-full mb-8">
      <div className="flex items-center justify-between mb-4">
        {steps?.map((step, index) => (
          <div key={step?.number} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-smooth ${
                  currentStep >= step?.number
                    ? 'bg-primary border-primary text-white'
                    : currentStep === step?.number
                    ? 'bg-primary/10 border-primary text-primary' :'bg-muted border-border text-muted-foreground'
                }`}
              >
                {currentStep > step?.number ? (
                  <Icon name="Check" size={16} />
                ) : (
                  <span className="font-mono text-sm font-medium">{step?.number}</span>
                )}
              </div>
              <div className="mt-2 text-center">
                <p className={`font-body text-sm font-medium ${
                  currentStep >= step?.number ? 'text-foreground' : 'text-muted-foreground'
                }`}>
                  {step?.title}
                </p>
                <p className="font-caption text-xs text-muted-foreground">
                  {step?.description}
                </p>
              </div>
            </div>
            {index < steps?.length - 1 && (
              <div
                className={`flex-1 h-0.5 mx-4 mt-[-24px] transition-smooth ${
                  currentStep > step?.number ? 'bg-primary' : 'bg-border'
                }`}
              />
            )}
          </div>
        ))}
      </div>
      <div className="w-full bg-muted rounded-full h-2">
        <div
          className="bg-primary h-2 rounded-full transition-smooth"
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        />
      </div>
      <div className="flex justify-between items-center mt-2">
        <span className="font-caption text-xs text-muted-foreground">
          Step {currentStep} of {totalSteps}
        </span>
        <span className="font-mono text-xs text-primary font-medium">
          {Math.round((currentStep / totalSteps) * 100)}% Complete
        </span>
      </div>
    </div>
  );
};

export default RegistrationProgress;