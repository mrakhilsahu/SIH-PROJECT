import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import LoginForm from './components/LoginForm';
import SocialLogin from './components/SocialLogin';
import LanguageSelector from './components/LanguageSelector';
import LoginBenefits from './components/LoginBenefits';
import Image from '../../components/AppImage';

const StudentLogin = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already logged in
    const userToken = localStorage.getItem('userToken');
    if (userToken) {
      navigate('/student-dashboard');
    }

    // Set page title
    document.title = 'Student Login - CareerPath Advisor';
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-br from-primary/5 via-accent/5 to-success/5 py-16">
          <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Column - Login Form */}
              <div className="order-2 lg:order-1">
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h1 className="font-heading text-3xl lg:text-4xl font-bold text-foreground mb-4">
                      Sign In to Your Account
                    </h1>
                    <p className="font-body text-lg text-muted-foreground">
                      Continue your journey towards the perfect career path
                    </p>
                  </div>
                  <LanguageSelector />
                </div>
                
                <LoginForm />
                <SocialLogin />
              </div>

              {/* Right Column - Hero Image */}
              <div className="order-1 lg:order-2">
                <div className="relative">
                  <div className="aspect-square rounded-2xl overflow-hidden shadow-elevation-2">
                    <Image
                      src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                      alt="Students collaborating on career planning"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Floating Cards */}
                  <div className="absolute -top-4 -right-4 bg-card border border-border rounded-xl p-4 shadow-elevation-2">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                        <span className="text-success font-heading text-lg font-bold">✓</span>
                      </div>
                      <div>
                        <p className="font-body text-sm font-medium text-foreground">Career Match</p>
                        <p className="font-caption text-xs text-muted-foreground">95% Accuracy</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-xl p-4 shadow-elevation-2">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <span className="text-primary font-heading text-lg font-bold">🎓</span>
                      </div>
                      <div>
                        <p className="font-body text-sm font-medium text-foreground">2000+ Colleges</p>
                        <p className="font-caption text-xs text-muted-foreground">Verified Data</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <section className="py-20 bg-card">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <LoginBenefits />
          </div>
        </section>

        {/* Testimonial Section */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <div className="bg-card border border-border rounded-2xl p-8 shadow-elevation-1">
              <div className="flex justify-center mb-6">
                <div className="flex space-x-1">
                  {[...Array(5)]?.map((_, i) => (
                    <span key={i} className="text-warning text-xl">★</span>
                  ))}
                </div>
              </div>
              <blockquote className="font-body text-lg text-foreground mb-6 italic">
                "CareerPath Advisor helped me discover my passion for biotechnology. The personalized recommendations and college guidance were exactly what I needed to make informed decisions about my future."
              </blockquote>
              <div className="flex items-center justify-center space-x-4">
                <div className="w-12 h-12 bg-accent rounded-full overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                    alt="Student testimonial"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-left">
                  <p className="font-body font-medium text-foreground">Priya Patel</p>
                  <p className="font-caption text-sm text-muted-foreground">Class 12, Science Stream</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer CTA */}
        <section className="py-12 bg-primary text-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="font-heading text-2xl font-semibold mb-4">
              Ready to Start Your Career Journey?
            </h2>
            <p className="font-body text-primary-foreground/80 mb-6">
              Join thousands of students who have found their perfect career path
            </p>
            <button
              onClick={() => navigate('/student-registration')}
              className="inline-flex items-center space-x-2 bg-white text-primary px-6 py-3 rounded-lg font-body font-medium hover:bg-gray-50 transition-smooth"
            >
              <span>Create Free Account</span>
              <span>→</span>
            </button>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="bg-foreground text-white py-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
                <span className="text-white font-bold text-sm">CP</span>
              </div>
              <span className="font-heading font-semibold text-lg">CareerPath Advisor</span>
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <button className="hover:text-white transition-smooth">Privacy Policy</button>
              <button className="hover:text-white transition-smooth">Terms of Service</button>
              <button className="hover:text-white transition-smooth">Help Center</button>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-gray-700 text-center text-sm text-gray-400">
            <p>&copy; {new Date()?.getFullYear()} CareerPath Advisor. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default StudentLogin;