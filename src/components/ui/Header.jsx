import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { label: 'Dashboard', path: '/student-dashboard', icon: 'LayoutDashboard' },
    { label: 'Assessment', path: '/assessment-quiz', icon: 'ClipboardList' },
    { label: 'Explore Careers', path: '/career-exploration', icon: 'Compass' },
    { label: 'Find Colleges', path: '/college-directory', icon: 'GraduationCap' },
    { label: 'Study Resources', path: '/study-resources', icon: 'BookOpen' },
    { label: 'Peer Chat', path: '/peer-chat-system', icon: 'MessageSquare' },
  ];

  const isAuthPage = location?.pathname === '/student-login' || location?.pathname === '/student-registration';

  const handleProfileToggle = () => {
    setIsProfileOpen(!isProfileOpen);
  };

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem('userToken');
    window.location.href = '/student-login';
  };

  return (
    <header className="bg-card border-b border-border sticky top-0 z-50 w-full">
      <div className="flex h-20 items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <Link to="/student-dashboard" className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
            <Icon name="GraduationCap" size={24} color="white" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-semibold text-xl text-foreground">
              CareerPath
            </span>
            <span className="font-caption text-xs text-muted-foreground -mt-1">
              Advisor
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        {!isAuthPage && (
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems?.map((item) => {
              const isActive = location?.pathname === item?.path;
              return (
                <Link
                  key={item?.path}
                  to={item?.path}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md font-body font-medium transition-smooth hover:bg-muted ${
                    isActive
                      ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon name={item?.icon} size={18} />
                  <span>{item?.label}</span>
                </Link>
              );
            })}
          </nav>
        )}

        {/* Right Side Actions */}
        <div className="flex items-center space-x-4">
          {!isAuthPage ? (
            <>
              {/* Progress Indicator */}
              <div className="hidden md:flex items-center space-x-2 px-3 py-2 bg-muted rounded-lg">
                <Icon name="Target" size={16} color="var(--color-accent)" />
                <span className="font-mono text-sm text-muted-foreground">75%</span>
              </div>

              {/* Profile Dropdown */}
              <div className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleProfileToggle}
                  className="flex items-center space-x-2"
                >
                  <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                    <Icon name="User" size={16} color="white" />
                  </div>
                  <span className="hidden md:block font-body text-sm">Rahul S.</span>
                  <Icon name="ChevronDown" size={16} />
                </Button>

                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-lg shadow-elevation-2 py-2 z-50">
                    <div className="px-4 py-2 border-b border-border">
                      <p className="font-body font-medium text-sm text-foreground">Rahul Sharma</p>
                      <p className="font-caption text-xs text-muted-foreground">Class 12, Science</p>
                    </div>
                    <Link
                      to="/profile-management"
                      className="flex items-center space-x-2 px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
                    >
                      <Icon name="Settings" size={16} />
                      <span>Profile Settings</span>
                    </Link>
                    <Link
                      to="/parent-dashboard"
                      className="flex items-center space-x-2 px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
                    >
                      <Icon name="Users" size={16} />
                      <span>Parent Dashboard</span>
                    </Link>
                    <Link
                      to="/help"
                      className="flex items-center space-x-2 px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
                    >
                      <Icon name="HelpCircle" size={16} />
                      <span>Help & Support</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-error hover:bg-error/10 transition-smooth"
                    >
                      <Icon name="LogOut" size={16} />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleMobileMenuToggle}
                className="lg:hidden"
              >
                <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
              </Button>
            </>
          ) : (
            <div className="flex items-center space-x-4">
              <Link
                to="/student-login"
                className="font-body text-sm text-muted-foreground hover:text-foreground transition-smooth"
              >
                Login
              </Link>
              <Link to="/student-registration">
                <Button variant="default" size="sm">
                  Get Started
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
      {/* Mobile Navigation Menu */}
      {!isAuthPage && isMobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-card">
          <nav className="px-6 py-4 space-y-2">
            {navigationItems?.map((item) => {
              const isActive = location?.pathname === item?.path;
              return (
                <Link
                  key={item?.path}
                  to={item?.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg font-body font-medium transition-smooth ${
                    isActive
                      ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={item?.icon} size={20} />
                  <span>{item?.label}</span>
                </Link>
              );
            })}
            
            {/* Mobile Progress */}
            <div className="flex items-center justify-between px-4 py-3 mt-4 bg-muted rounded-lg">
              <div className="flex items-center space-x-2">
                <Icon name="Target" size={18} color="var(--color-accent)" />
                <span className="font-body text-sm text-foreground">Overall Progress</span>
              </div>
              <span className="font-mono text-sm text-accent font-medium">75%</span>
            </div>
          </nav>
        </div>
      )}
      {/* Overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </header>
  );
};

export default Header;