import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import CareerCard from './components/CareerCard';
import FilterPanel from './components/FilterPanel';
import CareerDetailModal from './components/CareerDetailModal';
import ComparisonPanel from './components/ComparisonPanel';
import PathwayChart from './components/PathwayChart';

const CareerExploration = () => {
  const [filters, setFilters] = useState({
    stream: 'all',
    experience: 'all',
    location: 'all',
    salary: 'all'
  });
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [comparisonList, setComparisonList] = useState([]);
  const [isFilterCollapsed, setIsFilterCollapsed] = useState(true);
  const [showComparison, setShowComparison] = useState(false);
  const [currentView, setCurrentView] = useState('grid'); // 'grid' or 'pathway'

  // Mock career data
  const careersData = [
    {
      id: 1,
      title: "Software Engineer",
      category: "Technology",
      icon: "Code",
      iconBg: "bg-blue-500",
      education: "B.Tech/BE",
      salary: "8-15 LPA",
      growth: "High",
      workMode: "Hybrid",
      stream: "science",
      location: "metro",
      skills: ["Programming", "Problem Solving", "Algorithms", "Database", "Web Development"],
      description: `Software engineers design, develop, and maintain software applications and systems. They work with various programming languages and technologies to create solutions that meet user needs and business requirements.`,
      responsibilities: [
        "Write clean, maintainable code following best practices",
        "Collaborate with cross-functional teams on project requirements",
        "Debug and troubleshoot software issues",
        "Participate in code reviews and technical discussions",
        "Stay updated with latest technology trends and frameworks"
      ],
      progression: [
        { title: "Junior Developer", experience: "0-2 years" },
        { title: "Software Engineer", experience: "2-5 years" },
        { title: "Senior Engineer", experience: "5-8 years" },
        { title: "Tech Lead/Architect", experience: "8+ years" }
      ],
      pros: [
        "High demand in job market",
        "Excellent salary growth potential",
        "Remote work opportunities",
        "Continuous learning and innovation"
      ],
      cons: [
        "Requires constant skill updates",
        "Can be mentally demanding",
        "Long hours during project deadlines",
        "High competition for top positions"
      ],
      educationPath: [
        "Class 12 (PCM)",
        "JEE Main/Advanced or State Engineering Exams",
        "B.Tech/BE in Computer Science/IT",
        "Optional: M.Tech or Certifications"
      ]
    },
    {
      id: 2,
      title: "Chartered Accountant",
      category: "Finance",
      icon: "Calculator",
      iconBg: "bg-green-500",
      education: "CA",
      salary: "6-12 LPA",
      growth: "Medium",
      workMode: "Office",
      stream: "commerce",
      location: "all",
      skills: ["Accounting", "Taxation", "Audit", "Financial Analysis", "Compliance"],
      description: `Chartered Accountants are financial experts who provide accounting, auditing, taxation, and financial advisory services to individuals and organizations.`,
      responsibilities: [
        "Prepare and review financial statements and reports",
        "Conduct internal and external audits",
        "Provide tax planning and compliance services",
        "Offer financial advisory and consulting services",
        "Ensure compliance with accounting standards and regulations"
      ],
      progression: [
        { title: "CA Article Assistant", experience: "0-3 years" },
        { title: "Junior CA", experience: "3-6 years" },
        { title: "Senior CA", experience: "6-10 years" },
        { title: "Partner/CFO", experience: "10+ years" }
      ],
      pros: [
        "Respected profession with high credibility",
        "Diverse career opportunities",
        "Good earning potential",
        "Option to start own practice"
      ],
      cons: [
        "Lengthy and challenging qualification process",
        "High responsibility and liability",
        "Work pressure during audit seasons",
        "Requires continuous professional development"
      ],
      educationPath: [
        "Class 12 (Commerce preferred)",
        "CA Foundation",
        "CA Intermediate",
        "3 years Articleship",
        "CA Final"
      ]
    },
    {
      id: 3,
      title: "Digital Marketing Manager",
      category: "Marketing",
      icon: "Megaphone",
      iconBg: "bg-purple-500",
      education: "Any Graduate",
      salary: "5-10 LPA",
      growth: "High",
      workMode: "Hybrid",
      stream: "all",
      location: "metro",
      skills: ["SEO/SEM", "Social Media", "Content Marketing", "Analytics", "Strategy"],
      description: `Digital Marketing Managers develop and execute online marketing strategies to promote brands, products, and services across digital channels.`,
      responsibilities: [
        "Develop comprehensive digital marketing strategies",
        "Manage social media campaigns and content",
        "Optimize websites for search engines (SEO)",
        "Analyze campaign performance and ROI",
        "Coordinate with creative teams and agencies"
      ],
      progression: [
        { title: "Digital Marketing Executive", experience: "0-2 years" },
        { title: "Digital Marketing Manager", experience: "2-5 years" },
        { title: "Senior Marketing Manager", experience: "5-8 years" },
        { title: "Marketing Director", experience: "8+ years" }
      ],
      pros: [
        "Creative and dynamic work environment",
        "High growth industry",
        "Flexible work arrangements",
        "Measurable impact on business"
      ],
      cons: [
        "Constantly evolving digital landscape",
        "Pressure to deliver quick results",
        "Need to stay updated with trends",
        "Can be stressful during campaign launches"
      ],
      educationPath: [
        "Class 12 (Any stream)",
        "Bachelor's degree (Any field)",
        "Digital Marketing Certifications",
        "Practical experience through internships"
      ]
    },
    {
      id: 4,
      title: "Civil Engineer",
      category: "Engineering",
      icon: "Building",
      iconBg: "bg-orange-500",
      education: "B.Tech/BE",
      salary: "4-8 LPA",
      growth: "Medium",
      workMode: "Field/Office",
      stream: "science",
      location: "all",
      skills: ["Structural Design", "Project Management", "AutoCAD", "Construction", "Planning"],
      description: `Civil Engineers design, build, and maintain infrastructure projects including roads, bridges, buildings, and water systems.`,
      responsibilities: [
        "Design and plan construction projects",
        "Supervise construction activities on-site",
        "Ensure compliance with safety and building codes",
        "Manage project timelines and budgets",
        "Coordinate with contractors and stakeholders"
      ],
      progression: [
        { title: "Junior Engineer", experience: "0-3 years" },
        { title: "Site Engineer", experience: "3-6 years" },
        { title: "Project Manager", experience: "6-10 years" },
        { title: "Chief Engineer", experience: "10+ years" }
      ],
      pros: [
        "Tangible impact on society",
        "Diverse project opportunities",
        "Government job opportunities",
        "Stable career path"
      ],
      cons: [
        "Outdoor work in various weather conditions",
        "Project-based work cycles",
        "Safety risks at construction sites",
        "Slower salary growth compared to IT"
      ],
      educationPath: [
        "Class 12 (PCM)",
        "JEE Main or State Engineering Exams",
        "B.Tech/BE in Civil Engineering",
        "Optional: M.Tech or Professional Certifications"
      ]
    },
    {
      id: 5,
      title: "Graphic Designer",
      category: "Creative",
      icon: "Palette",
      iconBg: "bg-pink-500",
      education: "Design Degree",
      salary: "3-7 LPA",
      growth: "Medium",
      workMode: "Hybrid",
      stream: "arts",
      location: "metro",
      skills: ["Adobe Creative Suite", "Typography", "Branding", "UI/UX", "Illustration"],
      description: `Graphic Designers create visual concepts and designs for various media including print, digital, and multimedia platforms.`,
      responsibilities: [
        "Create visual designs for marketing materials",
        "Develop brand identity and style guides",
        "Design user interfaces for websites and apps",
        "Collaborate with clients and marketing teams",
        "Stay updated with design trends and software"
      ],
      progression: [
        { title: "Junior Designer", experience: "0-2 years" },
        { title: "Graphic Designer", experience: "2-5 years" },
        { title: "Senior Designer", experience: "5-8 years" },
        { title: "Creative Director", experience: "8+ years" }
      ],
      pros: [
        "Creative and fulfilling work",
        "Freelancing opportunities",
        "Diverse project types",
        "Growing demand in digital age"
      ],
      cons: [
        "Subjective feedback and revisions",
        "Tight deadlines and pressure",
        "Need for continuous skill updates",
        "Competition from freelancers"
      ],
      educationPath: [
        "Class 12 (Any stream, Arts preferred)",
        "Design entrance exams (NID, NIFT, etc.)",
        "Bachelor\'s in Graphic Design/Visual Arts",
        "Portfolio development and internships"
      ]
    },
    {
      id: 6,
      title: "Data Scientist",
      category: "Technology",
      icon: "BarChart3",
      iconBg: "bg-indigo-500",
      education: "B.Tech/M.Tech",
      salary: "10-20 LPA",
      growth: "High",
      workMode: "Remote",
      stream: "science",
      location: "metro",
      skills: ["Python/R", "Machine Learning", "Statistics", "SQL", "Data Visualization"],
      description: `Data Scientists analyze complex data to extract insights and build predictive models that drive business decisions.`,
      responsibilities: [
        "Collect and clean large datasets",
        "Build and deploy machine learning models",
        "Create data visualizations and reports",
        "Collaborate with business teams on analytics",
        "Research and implement new analytical techniques"
      ],
      progression: [
        { title: "Data Analyst", experience: "0-2 years" },
        { title: "Data Scientist", experience: "2-5 years" },
        { title: "Senior Data Scientist", experience: "5-8 years" },
        { title: "Principal Data Scientist", experience: "8+ years" }
      ],
      pros: [
        "High demand and excellent salaries",
        "Cutting-edge technology work",
        "Remote work opportunities",
        "Impact on business strategy"
      ],
      cons: [
        "Requires strong mathematical background",
        "Continuous learning of new tools",
        "Can be isolating work",
        "Data quality challenges"
      ],
      educationPath: [
        "Class 12 (PCM)",
        "B.Tech/BE (CS/IT/Math/Stats)",
        "M.Tech/MS in Data Science",
        "Certifications and practical projects"
      ]
    }
  ];

  // Filter careers based on current filters and search
  const filteredCareers = careersData?.filter(career => {
    const matchesSearch = career?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         career?.category?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         career?.skills?.some(skill => skill?.toLowerCase()?.includes(searchQuery?.toLowerCase()));
    
    const matchesStream = filters?.stream === 'all' || career?.stream === filters?.stream || career?.stream === 'all';
    const matchesLocation = filters?.location === 'all' || career?.location === filters?.location || career?.location === 'all';
    const matchesSalary = filters?.salary === 'all' || 
                         (filters?.salary === '0-3' && career?.salary?.includes('3')) ||
                         (filters?.salary === '3-8' && (career?.salary?.includes('5') || career?.salary?.includes('6') || career?.salary?.includes('7') || career?.salary?.includes('8'))) ||
                         (filters?.salary === '8-15' && (career?.salary?.includes('8') || career?.salary?.includes('10') || career?.salary?.includes('12') || career?.salary?.includes('15'))) ||
                         (filters?.salary === '15+' && career?.salary?.includes('20'));

    return matchesSearch && matchesStream && matchesLocation && matchesSalary;
  });

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      stream: 'all',
      experience: 'all',
      location: 'all',
      salary: 'all'
    });
    setSearchQuery('');
  };

  const handleViewDetails = (career) => {
    setSelectedCareer(career);
    setIsModalOpen(true);
  };

  const handleSaveToFavorites = (careerId) => {
    setFavorites(prev => 
      prev?.includes(careerId) 
        ? prev?.filter(id => id !== careerId)
        : [...prev, careerId]
    );
  };

  const handleAddToComparison = (career) => {
    if (comparisonList?.length < 3 && !comparisonList?.find(c => c?.id === career?.id)) {
      setComparisonList(prev => [...prev, career]);
    }
  };

  const handleRemoveFromComparison = (careerId) => {
    setComparisonList(prev => prev?.filter(c => c?.id !== careerId));
  };

  const handleClearComparison = () => {
    setComparisonList([]);
    setShowComparison(false);
  };

  useEffect(() => {
    if (comparisonList?.length > 0) {
      setShowComparison(true);
    }
  }, [comparisonList]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Compass" size={24} color="white" />
            </div>
            <div>
              <h1 className="font-heading font-bold text-3xl text-foreground">Career Exploration</h1>
              <p className="font-body text-muted-foreground">
                Discover career paths that match your interests and goals
              </p>
            </div>
          </div>

          {/* View Toggle */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Button
                variant={currentView === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCurrentView('grid')}
                iconName="Grid3X3"
                iconPosition="left"
              >
                Career Grid
              </Button>
              <Button
                variant={currentView === 'pathway' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCurrentView('pathway')}
                iconName="GitBranch"
                iconPosition="left"
              >
                Pathway Chart
              </Button>
            </div>

            <div className="flex items-center space-x-4">
              <span className="font-body text-sm text-muted-foreground">
                {filteredCareers?.length} careers found
              </span>
              {comparisonList?.length > 0 && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setShowComparison(!showComparison)}
                  iconName="GitCompare"
                  iconPosition="left"
                >
                  Compare ({comparisonList?.length})
                </Button>
              )}
            </div>
          </div>
        </div>

        {currentView === 'grid' ? (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Filter Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <FilterPanel
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  onClearFilters={handleClearFilters}
                  isCollapsed={isFilterCollapsed}
                  onToggleCollapse={() => setIsFilterCollapsed(!isFilterCollapsed)}
                />
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Search Bar */}
              <div className="mb-6">
                <div className="relative">
                  <Icon 
                    name="Search" 
                    size={20} 
                    color="var(--color-muted-foreground)" 
                    className="absolute left-3 top-1/2 transform -translate-y-1/2"
                  />
                  <input
                    type="text"
                    placeholder="Search careers, skills, or categories..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e?.target?.value)}
                    className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                  />
                </div>
              </div>

              {/* Comparison Panel */}
              {showComparison && (
                <div className="mb-6">
                  <ComparisonPanel
                    selectedCareers={comparisonList}
                    onRemoveFromComparison={handleRemoveFromComparison}
                    onClearComparison={handleClearComparison}
                    isVisible={showComparison}
                  />
                </div>
              )}

              {/* Career Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredCareers?.map(career => (
                  <div key={career?.id} className="relative">
                    <CareerCard
                      career={career}
                      onViewDetails={handleViewDetails}
                      onSaveToFavorites={handleSaveToFavorites}
                      isFavorite={favorites?.includes(career?.id)}
                    />
                    {comparisonList?.length < 3 && (
                      <button
                        onClick={() => handleAddToComparison(career)}
                        className="absolute top-2 right-12 p-2 bg-white border border-border rounded-lg shadow-sm hover:shadow-md transition-smooth"
                        title="Add to comparison"
                      >
                        <Icon name="Plus" size={16} color="var(--color-primary)" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {filteredCareers?.length === 0 && (
                <div className="text-center py-12">
                  <Icon name="Search" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
                  <h3 className="font-heading font-medium text-lg text-foreground mb-2">
                    No careers found
                  </h3>
                  <p className="font-body text-muted-foreground mb-4">
                    Try adjusting your filters or search terms
                  </p>
                  <Button variant="outline" onClick={handleClearFilters}>
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Stream Selection for Pathway */}
            <div className="flex flex-wrap gap-3 mb-6">
              {['science', 'commerce', 'arts']?.map(stream => (
                <Button
                  key={stream}
                  variant={filters?.stream === stream ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleFilterChange('stream', stream)}
                >
                  {stream?.charAt(0)?.toUpperCase() + stream?.slice(1)}
                </Button>
              ))}
            </div>

            <PathwayChart selectedStream={filters?.stream} />
          </div>
        )}
      </div>
      {/* Career Detail Modal */}
      <CareerDetailModal
        career={selectedCareer}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSaveToFavorites={handleSaveToFavorites}
        isFavorite={selectedCareer ? favorites?.includes(selectedCareer?.id) : false}
      />
    </div>
  );
};

export default CareerExploration;