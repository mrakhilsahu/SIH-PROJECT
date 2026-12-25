import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ComparisonModal = ({ colleges, isOpen, onClose }) => {
  const [activeSection, setActiveSection] = useState('overview');

  if (!isOpen || !colleges || colleges?.length < 2) return null;

  const sections = [
    { id: 'overview', label: 'Overview', icon: 'Info' },
    { id: 'programs', label: 'Programs', icon: 'BookOpen' },
    { id: 'fees', label: 'Fees & Costs', icon: 'IndianRupee' },
    { id: 'facilities', label: 'Facilities', icon: 'Building' },
    { id: 'admission', label: 'Admission', icon: 'FileText' }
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

  const renderComparisonRow = (label, getValue, icon) => (
    <div className="grid grid-cols-4 gap-4 py-3 border-b border-border last:border-b-0">
      <div className="flex items-center space-x-2 font-body font-medium text-sm text-foreground">
        {icon && <Icon name={icon} size={16} color="var(--color-muted-foreground)" />}
        <span>{label}</span>
      </div>
      {colleges?.map((college, index) => (
        <div key={index} className="text-sm text-muted-foreground">
          {getValue(college)}
        </div>
      ))}
    </div>
  );

  const renderSectionContent = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <div className="space-y-0">
            {renderComparisonRow(
              'Established',
              (college) => college?.established || '1985',
              'Calendar'
            )}
            {renderComparisonRow(
              'Type',
              (college) => college?.isGovernment ? 'Government' : 'Private',
              'Building2'
            )}
            {renderComparisonRow(
              'Total Students',
              (college) => college?.totalStudents || '5,200',
              'Users'
            )}
            {renderComparisonRow(
              'Faculty Count',
              (college) => college?.facultyCount || '280',
              'User'
            )}
            {renderComparisonRow(
              'Campus Size',
              (college) => college?.campusSize || '45 acres',
              'Map'
            )}
            {renderComparisonRow(
              'NAAC Grade',
              (college) => college?.naacGrade || 'A+',
              'Award'
            )}
            {renderComparisonRow(
              'State Ranking',
              (college) => college?.stateRanking || '#12',
              'Trophy'
            )}
            {renderComparisonRow(
              'Student Rating',
              (college) => college?.studentRating || '4.2/5',
              'Star'
            )}
          </div>
        );

      case 'programs':
        return (
          <div className="space-y-0">
            {renderComparisonRow(
              'Total Programs',
              (college) => college?.programs?.length,
              'BookOpen'
            )}
            {renderComparisonRow(
              'Engineering',
              (college) => college?.programs?.filter(p => p?.toLowerCase()?.includes('engineering'))?.length || 'N/A',
              'Cpu'
            )}
            {renderComparisonRow(
              'Science',
              (college) => college?.programs?.filter(p => p?.toLowerCase()?.includes('science'))?.length || 'N/A',
              'Atom'
            )}
            {renderComparisonRow(
              'Commerce',
              (college) => college?.programs?.filter(p => p?.toLowerCase()?.includes('commerce'))?.length || 'N/A',
              'TrendingUp'
            )}
            {renderComparisonRow(
              'Arts',
              (college) => college?.programs?.filter(p => p?.toLowerCase()?.includes('arts'))?.length || 'N/A',
              'Palette'
            )}
            {renderComparisonRow(
              'Medium of Instruction',
              (college) => college?.mediumOfInstruction?.join(', '),
              'Languages'
            )}
          </div>
        );

      case 'fees':
        return (
          <div className="space-y-0">
            {renderComparisonRow(
              'Annual Fee',
              (college) => `₹${college?.annualFee?.toLocaleString('en-IN')}`,
              'IndianRupee'
            )}
            {renderComparisonRow(
              'Admission Fee',
              (college) => `₹${(college?.admissionFee || 5000)?.toLocaleString('en-IN')}`,
              'CreditCard'
            )}
            {renderComparisonRow(
              'Hostel Fee (Annual)',
              (college) => `₹${(college?.hostelFee || 25000)?.toLocaleString('en-IN')}`,
              'Home'
            )}
            {renderComparisonRow(
              'Library Fee',
              (college) => `₹${(college?.libraryFee || 2000)?.toLocaleString('en-IN')}`,
              'BookOpen'
            )}
            {renderComparisonRow(
              'Lab Fee',
              (college) => `₹${(college?.labFee || 8000)?.toLocaleString('en-IN')}`,
              'FlaskConical'
            )}
            {renderComparisonRow(
              'Total First Year Cost',
              (college) => {
                const total = college?.annualFee + (college?.admissionFee || 5000) + (college?.hostelFee || 25000);
                return `₹${total?.toLocaleString('en-IN')}`;
              },
              'Calculator'
            )}
            {renderComparisonRow(
              'Scholarship Available',
              (college) => college?.scholarshipAvailable ? 'Yes' : 'No',
              'GraduationCap'
            )}
          </div>
        );

      case 'facilities':
        return (
          <div className="space-y-0">
            {renderComparisonRow(
              'Total Facilities',
              (college) => college?.facilities?.length,
              'Building'
            )}
            {renderComparisonRow(
              'Hostel',
              (college) => college?.facilities?.includes('Hostel') ? 'Available' : 'Not Available',
              'Home'
            )}
            {renderComparisonRow(
              'Library',
              (college) => college?.facilities?.includes('Library') ? 'Available' : 'Not Available',
              'BookOpen'
            )}
            {renderComparisonRow(
              'Laboratories',
              (college) => college?.facilities?.includes('Labs') ? 'Available' : 'Not Available',
              'FlaskConical'
            )}
            {renderComparisonRow(
              'Internet/WiFi',
              (college) => college?.facilities?.includes('Internet') ? 'Available' : 'Not Available',
              'Wifi'
            )}
            {renderComparisonRow(
              'Sports Complex',
              (college) => college?.facilities?.includes('Sports') ? 'Available' : 'Not Available',
              'Trophy'
            )}
            {renderComparisonRow(
              'Canteen',
              (college) => college?.facilities?.includes('Canteen') ? 'Available' : 'Not Available',
              'Coffee'
            )}
            {renderComparisonRow(
              'Medical Facility',
              (college) => college?.facilities?.includes('Medical') ? 'Available' : 'Not Available',
              'Heart'
            )}
            {renderComparisonRow(
              'Transport',
              (college) => college?.facilities?.includes('Transport') ? 'Available' : 'Not Available',
              'Bus'
            )}
          </div>
        );

      case 'admission':
        return (
          <div className="space-y-0">
            {renderComparisonRow(
              'Admission Status',
              (college) => (
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(college?.admissionStatus)}`}>
                  {college?.admissionStatus}
                </span>
              ),
              'FileText'
            )}
            {renderComparisonRow(
              'Cut-off Score',
              (college) => `${college?.cutoffScore}%`,
              'TrendingUp'
            )}
            {renderComparisonRow(
              'Application Deadline',
              (college) => college?.applicationDeadline ? new Date(college.applicationDeadline)?.toLocaleDateString('en-IN') : 'Not specified',
              'Clock'
            )}
            {renderComparisonRow(
              'Entrance Exam',
              (college) => college?.entranceExam || 'State CET',
              'FileQuestion'
            )}
            {renderComparisonRow(
              'Minimum Eligibility',
              (college) => college?.minEligibility || '60% in 12th',
              'CheckCircle'
            )}
            {renderComparisonRow(
              'Age Limit',
              (college) => college?.ageLimit || '17-25 years',
              'User'
            )}
            {renderComparisonRow(
              'Reservation',
              (college) => college?.reservation || 'As per Govt. norms',
              'Shield'
            )}
            {renderComparisonRow(
              'Distance from You',
              (college) => college?.distance ? `${college?.distance} km` : 'Not calculated',
              'Navigation'
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-elevation-2 w-full max-w-6xl max-h-[90vh] overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <Icon name="GitCompare" size={24} color="var(--color-primary)" />
            <h2 className="font-heading font-semibold text-xl text-foreground">
              College Comparison
            </h2>
            <span className="px-2 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
              {colleges?.length} colleges
            </span>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* College Headers */}
        <div className="grid grid-cols-4 gap-4 p-6 border-b border-border bg-muted/30">
          <div className="font-body font-medium text-sm text-muted-foreground">
            Comparison Criteria
          </div>
          {colleges?.map((college, index) => (
            <div key={index} className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={college?.image}
                    alt={college?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-body font-semibold text-sm text-foreground line-clamp-2">
                    {college?.name}
                  </h3>
                  <div className="flex items-center space-x-1 text-xs text-muted-foreground mt-1">
                    <Icon name="MapPin" size={12} />
                    <span className="truncate">{college?.location}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Section Tabs */}
        <div className="border-b border-border">
          <div className="flex overflow-x-auto">
            {sections?.map((section) => (
              <button
                key={section?.id}
                onClick={() => setActiveSection(section?.id)}
                className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium border-b-2 transition-smooth whitespace-nowrap ${
                  activeSection === section?.id
                    ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={section?.icon} size={16} />
                <span>{section?.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Comparison Content */}
        <div className="overflow-y-auto max-h-[50vh]">
          <div className="p-6">
            {renderSectionContent()}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between p-6 border-t border-border">
          <div className="text-sm text-muted-foreground">
            Compare up to 3 colleges to make an informed decision
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              iconName="Download"
              iconPosition="left"
              iconSize={16}
            >
              Export Comparison
            </Button>
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonModal;