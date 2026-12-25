import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import CollegeCard from './components/CollegeCard';
import FilterPanel from './components/FilterPanel';
import CollegeDetailModal from './components/CollegeDetailModal';
import ShortlistPanel from './components/ShortlistPanel';
import ComparisonModal from './components/ComparisonModal';

const CollegeDirectory = () => {
  const [colleges, setColleges] = useState([]);
  const [filteredColleges, setFilteredColleges] = useState([]);
  const [shortlistedColleges, setShortlistedColleges] = useState([]);
  const [selectedCollege, setSelectedCollege] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isComparisonModalOpen, setIsComparisonModalOpen] = useState(false);
  const [comparisonColleges, setComparisonColleges] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [sortBy, setSortBy] = useState('relevance');
  const [viewMode, setViewMode] = useState('grid');
  const collegesPerPage = 12;

  const [filters, setFilters] = useState({
    search: '',
    state: '',
    course: '',
    medium: '',
    facilities: [],
    governmentOnly: false,
    minCutoff: '',
    maxFee: '',
    maxDistance: 100
  });

  // Mock college data
  const mockColleges = [
    {
      id: 1,
      name: "Government College of Engineering, Mumbai",
      location: "Mumbai, Maharashtra",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=300&fit=crop",
      programs: ["Computer Engineering", "Mechanical Engineering", "Civil Engineering", "Electronics Engineering", "Information Technology"],
      admissionStatus: "Open",
      isGovernment: true,
      cutoffScore: 85,
      annualFee: 45000,
      facilities: ["Hostel", "Library", "Labs", "Internet", "Sports", "Canteen", "Medical", "Transport"],
      mediumOfInstruction: ["English", "Marathi"],
      distance: 12,
      applicationDeadline: "2024-06-30",
      established: "1962",
      totalStudents: "6500",
      facultyCount: "320",
      campusSize: "52 acres",
      naacGrade: "A+",
      stateRanking: "#8",
      studentRating: "4.3/5",
      coordinates: { lat: 19.0760, lng: 72.8777 },
      description: `Government College of Engineering, Mumbai is one of the premier engineering institutions in Maharashtra, known for its excellent academic programs and industry connections.`,
      scholarshipAvailable: true,
      entranceExam: "MHT-CET",
      minEligibility: "60% in 12th Science",
      ageLimit: "17-25 years",
      reservation: "As per Maharashtra Govt. norms"
    },
    {
      id: 2,
      name: "Delhi College of Arts & Commerce",
      location: "New Delhi, Delhi",
      image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&h=300&fit=crop",
      programs: ["Bachelor of Arts", "Bachelor of Commerce", "Bachelor of Science", "Master of Arts", "Master of Commerce"],
      admissionStatus: "Closing Soon",
      isGovernment: true,
      cutoffScore: 78,
      annualFee: 25000,
      facilities: ["Library", "Internet", "Sports", "Canteen", "Medical"],
      mediumOfInstruction: ["English", "Hindi"],
      distance: 8,
      applicationDeadline: "2024-07-15",
      established: "1975",
      totalStudents: "4200",
      facultyCount: "180",
      campusSize: "28 acres",
      naacGrade: "A",
      stateRanking: "#15",
      studentRating: "4.1/5",
      coordinates: { lat: 28.6139, lng: 77.2090 },
      scholarshipAvailable: true,
      entranceExam: "CUET",
      minEligibility: "55% in 12th",
      ageLimit: "17-22 years"
    },
    {
      id: 3,
      name: "Karnataka Institute of Medical Sciences",
      location: "Bangalore, Karnataka",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=300&fit=crop",
      programs: ["MBBS", "BDS", "B.Sc Nursing", "B.Pharm", "Physiotherapy"],
      admissionStatus: "Open",
      isGovernment: true,
      cutoffScore: 92,
      annualFee: 85000,
      facilities: ["Hostel", "Library", "Labs", "Internet", "Medical", "Canteen"],
      mediumOfInstruction: ["English"],
      distance: 25,
      applicationDeadline: "2024-08-20",
      established: "1958",
      totalStudents: "3800",
      facultyCount: "250",
      campusSize: "65 acres",
      naacGrade: "A++",
      stateRanking: "#3",
      studentRating: "4.5/5",
      coordinates: { lat: 12.9716, lng: 77.5946 },
      scholarshipAvailable: true,
      entranceExam: "NEET",
      minEligibility: "60% in 12th Science (PCB)",
      ageLimit: "17-25 years"
    },
    {
      id: 4,
      name: "Tamil Nadu Agricultural University",
      location: "Coimbatore, Tamil Nadu",
      image: "https://images.unsplash.com/photo-1574180045827-681f8a1a9622?w=400&h=300&fit=crop",
      programs: ["B.Sc Agriculture", "B.Tech Food Technology", "Horticulture", "Agricultural Engineering", "Veterinary Science"],
      admissionStatus: "Open",
      isGovernment: true,
      cutoffScore: 72,
      annualFee: 35000,
      facilities: ["Hostel", "Library", "Labs", "Internet", "Sports", "Canteen", "Transport"],
      mediumOfInstruction: ["English", "Tamil"],
      distance: 45,
      applicationDeadline: "2024-07-25",
      established: "1971",
      totalStudents: "5500",
      facultyCount: "290",
      campusSize: "180 acres",
      naacGrade: "A+",
      stateRanking: "#5",
      studentRating: "4.2/5",
      coordinates: { lat: 11.0168, lng: 76.9558 },
      scholarshipAvailable: true,
      entranceExam: "TNAU Entrance",
      minEligibility: "55% in 12th Science",
      ageLimit: "17-23 years"
    },
    {
      id: 5,
      name: "Rajasthan University of Law",
      location: "Jaipur, Rajasthan",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
      programs: ["LLB", "BA LLB", "BBA LLB", "LLM", "Diploma in Law"],
      admissionStatus: "Open",
      isGovernment: true,
      cutoffScore: 68,
      annualFee: 42000,
      facilities: ["Library", "Internet", "Canteen", "Medical", "Moot Court"],
      mediumOfInstruction: ["English", "Hindi"],
      distance: 18,
      applicationDeadline: "2024-08-10",
      established: "1987",
      totalStudents: "2800",
      facultyCount: "120",
      campusSize: "22 acres",
      naacGrade: "A",
      stateRanking: "#18",
      studentRating: "4.0/5",
      coordinates: { lat: 26.9124, lng: 75.7873 },
      scholarshipAvailable: true,
      entranceExam: "CLAT/State Law Entrance",
      minEligibility: "50% in 12th",
      ageLimit: "17-20 years"
    },
    {
      id: 6,
      name: "West Bengal Institute of Technology",
      location: "Kolkata, West Bengal",
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&h=300&fit=crop",
      programs: ["Computer Science", "Electronics", "Mechanical", "Civil", "Electrical Engineering"],
      admissionStatus: "Closed",
      isGovernment: true,
      cutoffScore: 88,
      annualFee: 48000,
      facilities: ["Hostel", "Library", "Labs", "Internet", "Sports", "Canteen"],
      mediumOfInstruction: ["English", "Bengali"],
      distance: 32,
      applicationDeadline: "2024-06-15",
      established: "1960",
      totalStudents: "7200",
      facultyCount: "380",
      campusSize: "75 acres",
      naacGrade: "A+",
      stateRanking: "#10",
      studentRating: "4.4/5",
      coordinates: { lat: 22.5726, lng: 88.3639 },
      scholarshipAvailable: true,
      entranceExam: "WBJEE",
      minEligibility: "60% in 12th Science",
      ageLimit: "17-25 years"
    },
    {
      id: 7,
      name: "Gujarat Commerce College",
      location: "Ahmedabad, Gujarat",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=300&fit=crop",
      programs: ["B.Com", "BBA", "M.Com", "MBA", "CA Foundation"],
      admissionStatus: "Open",
      isGovernment: true,
      cutoffScore: 75,
      annualFee: 28000,
      facilities: ["Library", "Internet", "Canteen", "Sports", "Computer Lab"],
      mediumOfInstruction: ["English", "Gujarati"],
      distance: 22,
      applicationDeadline: "2024-07-30",
      established: "1978",
      totalStudents: "3500",
      facultyCount: "150",
      campusSize: "18 acres",
      naacGrade: "A",
      stateRanking: "#20",
      studentRating: "3.9/5",
      coordinates: { lat: 23.0225, lng: 72.5714 },
      scholarshipAvailable: true,
      entranceExam: "Gujarat CET",
      minEligibility: "55% in 12th Commerce",
      ageLimit: "17-22 years"
    },
    {
      id: 8,
      name: "Punjab Agricultural University",
      location: "Ludhiana, Punjab",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop",
      programs: ["Agriculture", "Horticulture", "Food Technology", "Agricultural Engineering", "Dairy Technology"],
      admissionStatus: "Open",
      isGovernment: true,
      cutoffScore: 70,
      annualFee: 38000,
      facilities: ["Hostel", "Library", "Labs", "Internet", "Sports", "Canteen", "Farm", "Transport"],
      mediumOfInstruction: ["English", "Punjabi"],
      distance: 55,
      applicationDeadline: "2024-08-05",
      established: "1962",
      totalStudents: "4800",
      facultyCount: "220",
      campusSize: "1500 acres",
      naacGrade: "A+",
      stateRanking: "#7",
      studentRating: "4.3/5",
      coordinates: { lat: 30.9010, lng: 75.8573 },
      scholarshipAvailable: true,
      entranceExam: "PAU Entrance",
      minEligibility: "50% in 12th Science",
      ageLimit: "17-23 years"
    }
  ];

  useEffect(() => {
    // Simulate API call
    setIsLoading(true);
    setTimeout(() => {
      setColleges(mockColleges);
      setFilteredColleges(mockColleges);
      setIsLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filters, colleges, sortBy]);

  const applyFilters = () => {
    let filtered = [...colleges];

    // Search filter
    if (filters?.search) {
      filtered = filtered?.filter(college =>
        college?.name?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
        college?.location?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
        college?.programs?.some(program => program?.toLowerCase()?.includes(filters?.search?.toLowerCase()))
      );
    }

    // State filter
    if (filters?.state) {
      filtered = filtered?.filter(college =>
        college?.location?.toLowerCase()?.includes(filters?.state?.toLowerCase())
      );
    }

    // Course filter
    if (filters?.course) {
      filtered = filtered?.filter(college =>
        college?.programs?.some(program =>
          program?.toLowerCase()?.includes(filters?.course?.toLowerCase())
        )
      );
    }

    // Medium filter
    if (filters?.medium) {
      filtered = filtered?.filter(college =>
        college?.mediumOfInstruction?.some(medium =>
          medium?.toLowerCase()?.includes(filters?.medium?.toLowerCase())
        )
      );
    }

    // Government only filter
    if (filters?.governmentOnly) {
      filtered = filtered?.filter(college => college?.isGovernment);
    }

    // Cut-off filter
    if (filters?.minCutoff) {
      filtered = filtered?.filter(college => college?.cutoffScore >= parseInt(filters?.minCutoff));
    }

    // Fee filter
    if (filters?.maxFee) {
      filtered = filtered?.filter(college => college?.annualFee <= parseInt(filters?.maxFee));
    }

    // Distance filter
    if (filters?.maxDistance) {
      filtered = filtered?.filter(college => 
        !college?.distance || college?.distance <= filters?.maxDistance
      );
    }

    // Facilities filter
    if (filters?.facilities?.length > 0) {
      filtered = filtered?.filter(college =>
        filters?.facilities?.every(facility =>
          college?.facilities?.some(collegeFacility =>
            collegeFacility?.toLowerCase()?.includes(facility?.toLowerCase())
          )
        )
      );
    }

    // Apply sorting
    switch (sortBy) {
      case 'name':
        filtered?.sort((a, b) => a?.name?.localeCompare(b?.name));
        break;
      case 'cutoff':
        filtered?.sort((a, b) => b?.cutoffScore - a?.cutoffScore);
        break;
      case 'fee':
        filtered?.sort((a, b) => a?.annualFee - b?.annualFee);
        break;
      case 'distance':
        filtered?.sort((a, b) => (a?.distance || 999) - (b?.distance || 999));
        break;
      default:
        // Keep original order for relevance
        break;
    }

    setFilteredColleges(filtered);
    setCurrentPage(1);
  };

  const handleAddToShortlist = (collegeId) => {
    const college = colleges?.find(c => c?.id === collegeId);
    if (college) {
      setShortlistedColleges(prev => {
        const isAlreadyShortlisted = prev?.some(c => c?.id === collegeId);
        if (isAlreadyShortlisted) {
          return prev?.filter(c => c?.id !== collegeId);
        } else {
          return [...prev, college];
        }
      });
    }
  };

  const handleRemoveFromShortlist = (collegeId) => {
    setShortlistedColleges(prev => prev?.filter(c => c?.id !== collegeId));
  };

  const handleViewDetails = (collegeId) => {
    const college = colleges?.find(c => c?.id === collegeId);
    setSelectedCollege(college);
    setIsDetailModalOpen(true);
  };

  const handleCompare = (collegeIds) => {
    const collegesToCompare = colleges?.filter(c => collegeIds?.includes(c?.id));
    setComparisonColleges(collegesToCompare);
    setIsComparisonModalOpen(true);
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      state: '',
      course: '',
      medium: '',
      facilities: [],
      governmentOnly: false,
      minCutoff: '',
      maxFee: '',
      maxDistance: 100
    });
  };

  const isCollegeShortlisted = (collegeId) => {
    return shortlistedColleges?.some(c => c?.id === collegeId);
  };

  // Pagination
  const totalPages = Math.ceil(filteredColleges?.length / collegesPerPage);
  const startIndex = (currentPage - 1) * collegesPerPage;
  const endIndex = startIndex + collegesPerPage;
  const currentColleges = filteredColleges?.slice(startIndex, endIndex);

  const sortOptions = [
    { value: 'relevance', label: 'Relevance' },
    { value: 'name', label: 'Name (A-Z)' },
    { value: 'cutoff', label: 'Cut-off (High to Low)' },
    { value: 'fee', label: 'Fee (Low to High)' },
    { value: 'distance', label: 'Distance (Near to Far)' }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Helmet>
          <title>College Directory - CareerPath Advisor</title>
          <meta name="description" content="Discover government colleges with comprehensive information, real-time admission data, and advanced filtering options." />
        </Helmet>
        
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Icon name="GraduationCap" size={32} color="var(--color-primary)" />
            </div>
            <h2 className="font-heading font-semibold text-xl text-foreground mb-2">Loading Colleges</h2>
            <p className="text-muted-foreground">Fetching the latest college information...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>College Directory - CareerPath Advisor</title>
        <meta name="description" content="Discover government colleges with comprehensive information, real-time admission data, and advanced filtering options." />
      </Helmet>
      {/* Page Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="font-heading font-bold text-3xl text-foreground mb-2">
                College Directory
              </h1>
              <p className="text-muted-foreground text-lg">
                Discover government colleges with comprehensive information and real-time admission data
              </p>
            </div>
            <div className="hidden lg:flex items-center space-x-4">
              <div className="flex items-center space-x-2 px-4 py-2 bg-accent/10 rounded-lg">
                <Icon name="TrendingUp" size={20} color="var(--color-accent)" />
                <span className="font-body text-sm text-accent font-medium">
                  {filteredColleges?.filter(c => c?.admissionStatus === 'Open')?.length} colleges accepting applications
                </span>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <div className="font-mono font-bold text-2xl text-foreground">{filteredColleges?.length}</div>
              <div className="text-sm text-muted-foreground">Total Colleges</div>
            </div>
            <div className="text-center p-4 bg-success/10 rounded-lg">
              <div className="font-mono font-bold text-2xl text-success">
                {filteredColleges?.filter(c => c?.admissionStatus === 'Open')?.length}
              </div>
              <div className="text-sm text-muted-foreground">Open for Admission</div>
            </div>
            <div className="text-center p-4 bg-primary/10 rounded-lg">
              <div className="font-mono font-bold text-2xl text-primary">
                {filteredColleges?.filter(c => c?.isGovernment)?.length}
              </div>
              <div className="text-sm text-muted-foreground">Government Colleges</div>
            </div>
            <div className="text-center p-4 bg-accent/10 rounded-lg">
              <div className="font-mono font-bold text-2xl text-accent">{shortlistedColleges?.length}</div>
              <div className="text-sm text-muted-foreground">Shortlisted</div>
            </div>
          </div>
        </div>
      </div>
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              <FilterPanel
                filters={filters}
                onFiltersChange={setFilters}
                resultCount={filteredColleges?.length}
                onClearFilters={handleClearFilters}
              />
              
              <ShortlistPanel
                shortlistedColleges={shortlistedColleges}
                onRemoveFromShortlist={handleRemoveFromShortlist}
                onViewDetails={handleViewDetails}
                onCompare={handleCompare}
              />
            </div>
          </div>

          {/* College List */}
          <div className="lg:col-span-3">
            {/* Controls */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <span className="text-sm text-muted-foreground">
                  Showing {startIndex + 1}-{Math.min(endIndex, filteredColleges?.length)} of {filteredColleges?.length} colleges
                </span>
              </div>
              
              <div className="flex items-center space-x-4">
                {/* Sort Dropdown */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e?.target?.value)}
                  className="px-3 py-2 border border-border rounded-md text-sm bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-primary"
                >
                  {sortOptions?.map(option => (
                    <option key={option?.value} value={option?.value}>
                      {option?.label}
                    </option>
                  ))}
                </select>

                {/* View Mode Toggle */}
                <div className="flex items-center border border-border rounded-md">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                  >
                    <Icon name="Grid3X3" size={16} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                  >
                    <Icon name="List" size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* College Grid/List */}
            {filteredColleges?.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Search" size={24} color="var(--color-muted-foreground)" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">No colleges found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your filters or search criteria to find more colleges.
                </p>
                <Button variant="outline" onClick={handleClearFilters}>
                  Clear All Filters
                </Button>
              </div>
            ) : (
              <>
                <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 xl:grid-cols-2' : 'grid-cols-1'}`}>
                  {currentColleges?.map((college) => (
                    <CollegeCard
                      key={college?.id}
                      college={college}
                      onAddToShortlist={handleAddToShortlist}
                      onViewDetails={handleViewDetails}
                      isShortlisted={isCollegeShortlisted(college?.id)}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center space-x-2 mt-8">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1}
                      iconName="ChevronLeft"
                      iconPosition="left"
                      iconSize={16}
                    >
                      Previous
                    </Button>
                    
                    <div className="flex items-center space-x-1">
                      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        const pageNum = i + 1;
                        return (
                          <button
                            key={pageNum}
                            onClick={() => setCurrentPage(pageNum)}
                            className={`w-8 h-8 rounded text-sm font-medium transition-smooth ${
                              currentPage === pageNum
                                ? 'bg-primary text-primary-foreground'
                                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}
                      {totalPages > 5 && (
                        <>
                          <span className="text-muted-foreground">...</span>
                          <button
                            onClick={() => setCurrentPage(totalPages)}
                            className={`w-8 h-8 rounded text-sm font-medium transition-smooth ${
                              currentPage === totalPages
                                ? 'bg-primary text-primary-foreground'
                                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                            }`}
                          >
                            {totalPages}
                          </button>
                        </>
                      )}
                    </div>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                      disabled={currentPage === totalPages}
                      iconName="ChevronRight"
                      iconPosition="right"
                      iconSize={16}
                    >
                      Next
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
      {/* Modals */}
      <CollegeDetailModal
        college={selectedCollege}
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        onAddToShortlist={handleAddToShortlist}
        isShortlisted={selectedCollege ? isCollegeShortlisted(selectedCollege?.id) : false}
      />
      <ComparisonModal
        colleges={comparisonColleges}
        isOpen={isComparisonModalOpen}
        onClose={() => setIsComparisonModalOpen(false)}
      />
    </div>
  );
};

export default CollegeDirectory;