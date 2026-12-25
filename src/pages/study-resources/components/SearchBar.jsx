import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const SearchBar = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const mockSuggestions = [
    'Physics for JEE',
    'Chemistry NEET preparation',
    'Mathematics calculus',
    'Biology cell structure',
    'English communication',
    'Computer programming',
    'Organic chemistry practice',
    'Physics mechanics',
    'Trigonometry problems',
    'Data structures algorithms'
  ];

  useEffect(() => {
    if (searchQuery?.trim()?.length > 0) {
      const filtered = mockSuggestions?.filter(suggestion =>
        suggestion?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
      setSuggestions(filtered?.slice(0, 5));
      setShowSuggestions(filtered?.length > 0);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchQuery]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    onSearch(query);
    setShowSuggestions(false);
  };

  const handleSuggestionClick = (suggestion) => {
    handleSearch(suggestion);
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    handleSearch(searchQuery);
  };

  const clearSearch = () => {
    setSearchQuery('');
    onSearch('');
    setShowSuggestions(false);
  };

  return (
    <div className="relative">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <Icon 
            name="Search" 
            size={20} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
            placeholder="Search resources, topics, or subjects..."
            className="w-full pl-10 pr-12 py-3 bg-card border border-border rounded-lg font-body placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={clearSearch}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
            >
              <Icon name="X" size={18} />
            </button>
          )}
        </div>
      </form>
      {/* Suggestions Dropdown */}
      {showSuggestions && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-elevation-2 z-50 max-h-64 overflow-y-auto">
          <div className="p-2">
            {suggestions?.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="w-full text-left px-3 py-2 rounded-lg text-sm font-body text-foreground hover:bg-muted transition-smooth"
              >
                <div className="flex items-center space-x-3">
                  <Icon name="Search" size={14} className="text-muted-foreground" />
                  <span>{suggestion}</span>
                </div>
              </button>
            ))}
          </div>
          
          {suggestions?.length === 0 && searchQuery && (
            <div className="p-4 text-center text-muted-foreground text-sm">
              <Icon name="Search" size={20} className="mx-auto mb-2 text-muted-foreground/50" />
              <p>No suggestions found</p>
            </div>
          )}
        </div>
      )}
      {/* Search Shortcuts */}
      <div className="hidden sm:flex items-center space-x-2 mt-3">
        <span className="text-xs text-muted-foreground">Popular:</span>
        {['JEE Physics', 'NEET Biology', 'Programming', 'Communication']?.map((tag, index) => (
          <button
            key={index}
            onClick={() => handleSearch(tag)}
            className="px-3 py-1 bg-muted text-muted-foreground text-xs rounded-full hover:bg-primary hover:text-white transition-smooth"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchBar;