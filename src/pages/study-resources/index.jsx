import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import FilterPanel from './components/FilterPanel';
import ResourceCard from './components/ResourceCard';
import SearchBar from './components/SearchBar';
import FeaturedSection from './components/FeaturedSection';
import ProgressTracker from './components/ProgressTracker';

const StudyResources = () => {
  const [selectedFilters, setSelectedFilters] = useState({
    category: 'all',
    difficulty: 'all',
    contentType: 'all',
    careerPath: 'all'
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [resources, setResources] = useState([]);
  const [featuredResources, setFeaturedResources] = useState([]);
  const [loading, setLoading] = useState(false);
  const [bookmarkedResources, setBookmarkedResources] = useState(new Set());

  useEffect(() => {
    // Mock data for resources
    const mockResources = [
      {
        id: 1,
        title: "Complete Physics for JEE Main & Advanced",
        description: "Comprehensive video lecture series covering all physics topics with practice problems and solutions.",
        contentType: "video",
        category: "Physics",
        difficulty: "intermediate",
        duration: "45 min",
        instructor: "Dr. A.K. Singh",
        rating: 4.8,
        totalRatings: 1250,
        completionRate: 85,
        careerPath: "engineering",
        tags: ["JEE", "Physics", "Problem Solving"],
        thumbnail: "/api/placeholder/300/200",
        isBookmarked: false,
        progress: 60,
        lastAccessed: "2 days ago"
      },
      {
        id: 2,
        title: "Organic Chemistry Practice Tests",
        description: "Interactive practice tests with detailed explanations for NEET and JEE chemistry preparation.",
        contentType: "test",
        category: "Chemistry",
        difficulty: "advanced",
        duration: "90 min",
        instructor: "Prof. Meera Sharma",
        rating: 4.9,
        totalRatings: 850,
        completionRate: 92,
        careerPath: "medical",
        tags: ["NEET", "Chemistry", "Mock Test"],
        thumbnail: "/api/placeholder/300/200",
        isBookmarked: true,
        progress: 100,
        lastAccessed: "Today"
      },
      {
        id: 3,
        title: "Mathematics Study Guide - Calculus",
        description: "Comprehensive study material covering differential and integral calculus with solved examples.",
        contentType: "guide",
        category: "Mathematics",
        difficulty: "beginner",
        duration: "30 min",
        instructor: "Dr. R.K. Gupta",
        rating: 4.7,
        totalRatings: 620,
        completionRate: 78,
        careerPath: "engineering",
        tags: ["Calculus", "Mathematics", "Foundation"],
        thumbnail: "/api/placeholder/300/200",
        isBookmarked: false,
        progress: 0,
        lastAccessed: "Never"
      },
      {
        id: 4,
        title: "English Communication Skills",
        description: "Interactive modules to improve speaking, writing, and comprehension skills for career success.",
        contentType: "interactive",
        category: "English",
        difficulty: "intermediate",
        duration: "60 min",
        instructor: "Ms. Priya Patel",
        rating: 4.6,
        totalRatings: 340,
        completionRate: 88,
        careerPath: "commerce",
        tags: ["Communication", "Soft Skills", "Career"],
        thumbnail: "/api/placeholder/300/200",
        isBookmarked: true,
        progress: 25,
        lastAccessed: "1 week ago"
      },
      {
        id: 5,
        title: "Computer Science Fundamentals",
        description: "Basic programming concepts, data structures, and algorithms for aspiring software developers.",
        contentType: "video",
        category: "Computer Science",
        difficulty: "beginner",
        duration: "120 min",
        instructor: "Mr. Amit Kumar",
        rating: 4.9,
        totalRatings: 980,
        completionRate: 91,
        careerPath: "technology",
        tags: ["Programming", "Data Structures", "Algorithms"],
        thumbnail: "/api/placeholder/300/200",
        isBookmarked: false,
        progress: 40,
        lastAccessed: "3 days ago"
      },
      {
        id: 6,
        title: "Biology for NEET - Cell Structure",
        description: "Detailed study of cell biology with 3D animations and interactive diagrams for NEET preparation.",
        contentType: "interactive",
        category: "Biology",
        difficulty: "intermediate",
        duration: "75 min",
        instructor: "Dr. Sunita Rao",
        rating: 4.8,
        totalRatings: 720,
        completionRate: 89,
        careerPath: "medical",
        tags: ["NEET", "Biology", "Cell Biology"],
        thumbnail: "/api/placeholder/300/200",
        isBookmarked: true,
        progress: 80,
        lastAccessed: "Yesterday"
      }
    ];

    const mockFeatured = [
      {
        id: 'trending',
        title: 'Trending Resources',
        description: 'Most popular resources this week',
        resources: mockResources?.slice(0, 3)
      },
      {
        id: 'recommended',
        title: 'Recommended for You',
        description: 'Based on your career assessment results',
        resources: mockResources?.slice(1, 4)
      },
      {
        id: 'recent',
        title: 'Recently Added',
        description: 'Latest additions to our resource library',
        resources: mockResources?.slice(3, 6)
      }
    ];

    setResources(mockResources);
    setFeaturedResources(mockFeatured);
    
    // Load bookmarked resources from localStorage
    const bookmarked = JSON.parse(localStorage.getItem('bookmarkedResources') || '[]');
    setBookmarkedResources(new Set(bookmarked));
  }, []);

  const handleFilterChange = (filterType, value) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleBookmark = (resourceId) => {
    const newBookmarks = new Set(bookmarkedResources);
    if (newBookmarks?.has(resourceId)) {
      newBookmarks?.delete(resourceId);
    } else {
      newBookmarks?.add(resourceId);
    }
    
    setBookmarkedResources(newBookmarks);
    localStorage.setItem('bookmarkedResources', JSON.stringify([...newBookmarks]));
    
    // Update the resource's bookmark status
    setResources(prev => prev?.map(resource => 
      resource?.id === resourceId 
        ? { ...resource, isBookmarked: !resource?.isBookmarked }
        : resource
    ));
  };

  const filteredResources = resources?.filter(resource => {
    const matchesSearch = !searchQuery || 
      resource?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      resource?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      resource?.tags?.some(tag => tag?.toLowerCase()?.includes(searchQuery?.toLowerCase()));

    const matchesCategory = selectedFilters?.category === 'all' || resource?.category === selectedFilters?.category;
    const matchesDifficulty = selectedFilters?.difficulty === 'all' || resource?.difficulty === selectedFilters?.difficulty;
    const matchesContentType = selectedFilters?.contentType === 'all' || resource?.contentType === selectedFilters?.contentType;
    const matchesCareerPath = selectedFilters?.careerPath === 'all' || resource?.careerPath === selectedFilters?.careerPath;

    return matchesSearch && matchesCategory && matchesDifficulty && matchesContentType && matchesCareerPath;
  });

  const studyStats = {
    totalResourcesAccessed: 24,
    hoursStudied: 156,
    completedResources: 12,
    currentStreak: 7
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Study Resources - CareerPath Advisor</title>
        <meta name="description" content="Access comprehensive educational materials and learning tools tailored to your career path and academic needs." />
      </Helmet>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
            Study Resources
          </h1>
          <p className="text-muted-foreground font-body">
            Discover curated learning materials, practice tests, and interactive content to accelerate your career preparation
          </p>
        </div>

        {/* Progress Tracker */}
        <ProgressTracker stats={studyStats} />

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3">
              <SearchBar onSearch={handleSearch} />
            </div>
            <div className="lg:col-span-1">
              <FilterPanel 
                filters={selectedFilters}
                onFilterChange={handleFilterChange}
              />
            </div>
          </div>
        </div>

        {/* Featured Sections */}
        {!searchQuery && selectedFilters?.category === 'all' && (
          <div className="mb-12">
            <FeaturedSection 
              sections={featuredResources}
              onBookmark={handleBookmark}
            />
          </div>
        )}

        {/* Resources Grid */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-heading font-semibold text-foreground">
              {searchQuery || selectedFilters?.category !== 'all' 
                ? `Search Results (${filteredResources?.length})`
                : `All Resources (${filteredResources?.length})`
              }
            </h2>
            <div className="hidden sm:flex items-center space-x-4">
              <select className="px-3 py-2 bg-card border border-border rounded-lg text-sm font-body">
                <option>Sort by Relevance</option>
                <option>Sort by Rating</option>
                <option>Sort by Duration</option>
                <option>Sort by Recent</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)]?.map((_, index) => (
                <div key={index} className="bg-card border border-border rounded-xl p-6 animate-pulse">
                  <div className="h-48 bg-muted rounded-lg mb-4"></div>
                  <div className="space-y-3">
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-3 bg-muted rounded w-full"></div>
                    <div className="h-3 bg-muted rounded w-2/3"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources?.map((resource) => (
                <ResourceCard
                  key={resource?.id}
                  resource={resource}
                  onBookmark={() => handleBookmark(resource?.id)}
                  isBookmarked={bookmarkedResources?.has(resource?.id)}
                />
              ))}
            </div>
          )}

          {!loading && filteredResources?.length === 0 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📚</span>
              </div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                No resources found
              </h3>
              <p className="text-muted-foreground font-body mb-6">
                Try adjusting your search criteria or filters to find relevant resources
              </p>
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedFilters({
                    category: 'all',
                    difficulty: 'all',
                    contentType: 'all',
                    careerPath: 'all'
                  });
                }}
                className="px-6 py-2 bg-primary text-white rounded-lg font-body hover:bg-primary/90 transition-smooth"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

        {/* Mobile Quick Access */}
        <div className="lg:hidden">
          <div className="bg-card border border-border rounded-xl p-6">
            <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
              Quick Access
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex flex-col items-center space-y-2 p-4 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-smooth">
                <span className="text-2xl">📚</span>
                <span className="text-sm font-body">My Resources</span>
              </button>
              <button className="flex flex-col items-center space-y-2 p-4 bg-accent/10 text-accent rounded-lg hover:bg-accent/20 transition-smooth">
                <span className="text-2xl">⭐</span>
                <span className="text-sm font-body">Bookmarked</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyResources;