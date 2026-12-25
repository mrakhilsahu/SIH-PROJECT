import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CollegeDetailModal = ({ college, isOpen, onClose, onAddToShortlist, isShortlisted }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!isOpen || !college) return null;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'Info' },
    { id: 'programs', label: 'Programs', icon: 'BookOpen' },
    { id: 'facilities', label: 'Facilities', icon: 'Building' },
    { id: 'admission', label: 'Admission', icon: 'FileText' },
    { id: 'contact', label: 'Contact', icon: 'Phone' }
  ];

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

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-3">About the College</h3>
              <p className="text-muted-foreground leading-relaxed">
                {college?.description || `${college?.name} is a prestigious government institution known for its excellent academic programs and state-of-the-art facilities. Established with a vision to provide quality education, the college has been consistently ranked among the top institutions in the region.`}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-body font-medium text-foreground mb-2">Key Statistics</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Established</span>
                      <span className="text-foreground font-medium">{college?.established || '1985'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Students</span>
                      <span className="text-foreground font-medium">{college?.totalStudents || '5,200'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Faculty</span>
                      <span className="text-foreground font-medium">{college?.facultyCount || '280'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Campus Size</span>
                      <span className="text-foreground font-medium">{college?.campusSize || '45 acres'}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-body font-medium text-foreground mb-2">Rankings & Accreditation</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Icon name="Award" size={16} color="var(--color-accent)" />
                      <span className="text-muted-foreground">NAAC Grade: </span>
                      <span className="text-foreground font-medium">A+</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Icon name="Trophy" size={16} color="var(--color-accent)" />
                      <span className="text-muted-foreground">State Ranking: </span>
                      <span className="text-foreground font-medium">#12</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Icon name="Star" size={16} color="var(--color-accent)" />
                      <span className="text-muted-foreground">Student Rating: </span>
                      <span className="text-foreground font-medium">4.2/5</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'programs':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-4">Available Programs</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {college?.programs?.map((program, index) => (
                  <div key={index} className="p-4 border border-border rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-body font-medium text-foreground">{program}</h4>
                      <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">
                        {college?.programDetails?.[program]?.duration || '3 Years'}
                      </span>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Seats:</span>
                        <span className="text-foreground">{college?.programDetails?.[program]?.seats || '60'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Cut-off:</span>
                        <span className="text-foreground">{college?.programDetails?.[program]?.cutoff || college?.cutoffScore}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Fee:</span>
                        <span className="text-foreground">₹{(college?.programDetails?.[program]?.fee || college?.annualFee)?.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'facilities':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-4">Campus Facilities</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {college?.facilities?.map((facility, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 border border-border rounded-lg">
                    <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                      <Icon name="Check" size={16} color="var(--color-accent)" />
                    </div>
                    <span className="font-body text-foreground">{facility}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* Map Integration */}
            <div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-4">Location</h3>
              <div className="w-full h-64 bg-muted rounded-lg overflow-hidden">
                <iframe
                  width="100%"
                  height="100%"
                  loading="lazy"
                  title={college?.name}
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps?q=${college?.coordinates?.lat || 19.0760},${college?.coordinates?.lng || 72.8777}&z=14&output=embed`}
                />
              </div>
              <div className="mt-2 flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="MapPin" size={16} />
                <span>{college?.address || college?.location}</span>
              </div>
            </div>
          </div>
        );

      case 'admission':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-4">Admission Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-body font-medium text-foreground mb-2">Important Dates</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Application Start:</span>
                        <span className="text-foreground">15 May 2024</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Application End:</span>
                        <span className="text-foreground">30 June 2024</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Merit List:</span>
                        <span className="text-foreground">15 July 2024</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Admission Start:</span>
                        <span className="text-foreground">20 July 2024</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-body font-medium text-foreground mb-2">Eligibility Criteria</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• Minimum 60% in 12th standard</li>
                      <li>• Science stream for Engineering programs</li>
                      <li>• Valid entrance exam score</li>
                      <li>• Age limit: 17-25 years</li>
                      <li>• Domicile certificate required</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="mt-6">
                <h4 className="font-body font-medium text-foreground mb-3">Required Documents</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {[
                    '10th Mark Sheet',
                    '12th Mark Sheet',
                    'Transfer Certificate',
                    'Domicile Certificate',
                    'Caste Certificate (if applicable)',
                    'Income Certificate',
                    'Passport Size Photos',
                    'Aadhar Card Copy'
                  ]?.map((doc, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm">
                      <Icon name="FileText" size={14} color="var(--color-muted-foreground)" />
                      <span className="text-muted-foreground">{doc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'contact':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-4">Contact Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Icon name="MapPin" size={20} color="var(--color-primary)" />
                    <div>
                      <h4 className="font-body font-medium text-foreground mb-1">Address</h4>
                      <p className="text-muted-foreground text-sm">
                        {college?.address || `${college?.name}, ${college?.location}, India`}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Icon name="Phone" size={20} color="var(--color-primary)" />
                    <div>
                      <h4 className="font-body font-medium text-foreground mb-1">Phone</h4>
                      <p className="text-muted-foreground text-sm">{college?.phone || '+91 22 2345 6789'}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Icon name="Mail" size={20} color="var(--color-primary)" />
                    <div>
                      <h4 className="font-body font-medium text-foreground mb-1">Email</h4>
                      <p className="text-muted-foreground text-sm">{college?.email || 'admissions@college.edu.in'}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Icon name="Globe" size={20} color="var(--color-primary)" />
                    <div>
                      <h4 className="font-body font-medium text-foreground mb-1">Website</h4>
                      <p className="text-muted-foreground text-sm">{college?.website || 'www.college.edu.in'}</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-body font-medium text-foreground mb-3">Office Hours</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Monday - Friday:</span>
                        <span className="text-foreground">9:00 AM - 5:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Saturday:</span>
                        <span className="text-foreground">9:00 AM - 1:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Sunday:</span>
                        <span className="text-foreground">Closed</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-body font-medium text-foreground mb-3">Admission Office</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center space-x-2">
                        <Icon name="User" size={14} color="var(--color-muted-foreground)" />
                        <span className="text-muted-foreground">Admission Officer:</span>
                        <span className="text-foreground">Dr. Priya Sharma</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Icon name="Phone" size={14} color="var(--color-muted-foreground)" />
                        <span className="text-muted-foreground">Direct Line:</span>
                        <span className="text-foreground">+91 22 2345 6790</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-elevation-2 w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-start space-x-4">
            <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden flex-shrink-0">
              <Image
                src={college?.image}
                alt={college?.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-heading font-semibold text-xl text-foreground mb-1">
                {college?.name}
              </h2>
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
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onAddToShortlist(college?.id)}
              className={isShortlisted ? 'text-accent' : 'text-muted-foreground'}
            >
              <Icon name="Heart" size={20} fill={isShortlisted ? "currentColor" : "none"} />
            </Button>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <Icon name="X" size={20} />
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-border">
          <div className="flex overflow-x-auto">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium border-b-2 transition-smooth whitespace-nowrap ${
                  activeTab === tab?.id
                    ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={tab?.icon} size={16} />
                <span>{tab?.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {renderTabContent()}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between p-6 border-t border-border">
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <Icon name="TrendingUp" size={16} color="var(--color-muted-foreground)" />
              <span className="text-muted-foreground">Cut-off:</span>
              <span className="text-foreground font-medium">{college?.cutoffScore}%</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="IndianRupee" size={16} color="var(--color-muted-foreground)" />
              <span className="text-muted-foreground">Fee:</span>
              <span className="text-foreground font-medium">₹{college?.annualFee?.toLocaleString('en-IN')}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            {college?.admissionStatus === 'Open' && (
              <Button
                variant="default"
                iconName="Send"
                iconPosition="right"
                iconSize={16}
              >
                Apply Now
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollegeDetailModal;