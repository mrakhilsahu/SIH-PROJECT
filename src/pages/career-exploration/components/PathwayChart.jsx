import React from 'react';
import Icon from '../../../components/AppIcon';

const PathwayChart = ({ selectedStream }) => {
  const pathwayData = {
    science: {
      title: "Science Stream Career Pathways",
      icon: "Microscope",
      iconBg: "bg-blue-500",
      paths: [
        {
          education: "Engineering",
          careers: ["Software Engineer", "Mechanical Engineer", "Civil Engineer"],
          routes: ["JEE Main/Advanced", "State Engineering Exams", "Private Colleges"]
        },
        {
          education: "Medical",
          careers: ["Doctor", "Dentist", "Pharmacist"],
          routes: ["NEET", "AIIMS", "State Medical Exams"]
        },
        {
          education: "Research",
          careers: ["Scientist", "Research Analyst", "Lab Technician"],
          routes: ["BSc → MSc → PhD", "Direct Research Programs"]
        }
      ]
    },
    commerce: {
      title: "Commerce Stream Career Pathways",
      icon: "TrendingUp",
      iconBg: "bg-green-500",
      paths: [
        {
          education: "Business & Management",
          careers: ["Business Analyst", "Manager", "Entrepreneur"],
          routes: ["CAT/MAT", "State MBA Exams", "Private Business Schools"]
        },
        {
          education: "Finance & Accounting",
          careers: ["Chartered Accountant", "Financial Analyst", "Investment Banker"],
          routes: ["CA Foundation", "CFA", "Banking Exams"]
        },
        {
          education: "Economics",
          careers: ["Economist", "Policy Analyst", "Market Researcher"],
          routes: ["BA/BCom Economics", "Government Services", "Research Institutes"]
        }
      ]
    },
    arts: {
      title: "Arts Stream Career Pathways",
      icon: "Palette",
      iconBg: "bg-purple-500",
      paths: [
        {
          education: "Liberal Arts",
          careers: ["Journalist", "Content Writer", "Social Worker"],
          routes: ["BA Programs", "Mass Communication", "Social Work Courses"]
        },
        {
          education: "Creative Arts",
          careers: ["Graphic Designer", "Filmmaker", "Artist"],
          routes: ["Design Schools", "Film Institutes", "Art Colleges"]
        },
        {
          education: "Public Service",
          careers: ["IAS Officer", "Teacher", "Lawyer"],
          routes: ["UPSC", "State PSC", "Law Entrance Exams"]
        }
      ]
    }
  };

  const currentPathway = pathwayData?.[selectedStream] || pathwayData?.science;

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${currentPathway?.iconBg}`}>
          <Icon name={currentPathway?.icon} size={24} color="white" />
        </div>
        <div>
          <h3 className="font-heading font-semibold text-lg text-foreground">
            {currentPathway?.title}
          </h3>
          <p className="font-body text-sm text-muted-foreground">
            Explore education-to-career connections
          </p>
        </div>
      </div>
      <div className="space-y-6">
        {currentPathway?.paths?.map((path, pathIndex) => (
          <div key={pathIndex} className="relative">
            {/* Education Node */}
            <div className="flex items-start space-x-4">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="GraduationCap" size={20} color="white" />
                </div>
                {pathIndex < currentPathway?.paths?.length - 1 && (
                  <div className="w-0.5 h-16 bg-border mt-2"></div>
                )}
              </div>
              
              <div className="flex-1 pb-8">
                <h4 className="font-heading font-medium text-foreground mb-2">
                  {path?.education}
                </h4>
                
                {/* Career Options */}
                <div className="mb-4">
                  <p className="font-body text-sm text-muted-foreground mb-2">Career Options:</p>
                  <div className="flex flex-wrap gap-2">
                    {path?.careers?.map((career, careerIndex) => (
                      <span 
                        key={careerIndex}
                        className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-full font-body"
                      >
                        {career}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Entry Routes */}
                <div>
                  <p className="font-body text-sm text-muted-foreground mb-2">Entry Routes:</p>
                  <div className="space-y-2">
                    {path?.routes?.map((route, routeIndex) => (
                      <div key={routeIndex} className="flex items-center space-x-2">
                        <Icon name="ArrowRight" size={14} color="var(--color-primary)" />
                        <span className="font-body text-sm text-foreground">{route}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Government vs Private Sector */}
      <div className="mt-8 pt-6 border-t border-border">
        <h4 className="font-heading font-medium text-foreground mb-4">Sector Opportunities</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Icon name="Building" size={18} color="var(--color-primary)" />
              <span className="font-body font-medium text-foreground">Government Sector</span>
            </div>
            <ul className="space-y-1">
              <li className="font-body text-sm text-muted-foreground">• Job Security & Benefits</li>
              <li className="font-body text-sm text-muted-foreground">• Pension & Healthcare</li>
              <li className="font-body text-sm text-muted-foreground">• Work-Life Balance</li>
              <li className="font-body text-sm text-muted-foreground">• Social Impact</li>
            </ul>
          </div>
          
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Icon name="Briefcase" size={18} color="var(--color-accent)" />
              <span className="font-body font-medium text-foreground">Private Sector</span>
            </div>
            <ul className="space-y-1">
              <li className="font-body text-sm text-muted-foreground">• Higher Salary Potential</li>
              <li className="font-body text-sm text-muted-foreground">• Rapid Career Growth</li>
              <li className="font-body text-sm text-muted-foreground">• Innovation & Technology</li>
              <li className="font-body text-sm text-muted-foreground">• Global Opportunities</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PathwayChart;