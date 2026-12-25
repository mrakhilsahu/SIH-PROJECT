import React from 'react';
import ResourceCard from './ResourceCard';

const FeaturedSection = ({ sections, onBookmark }) => {
  return (
    <div className="space-y-12">
      {sections?.map((section) => (
        <div key={section?.id}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-heading font-semibold text-foreground">
                {section?.title}
              </h2>
              <p className="text-sm text-muted-foreground font-body mt-1">
                {section?.description}
              </p>
            </div>
            <button className="hidden sm:block text-sm text-primary hover:text-primary/80 transition-smooth font-body">
              View All
            </button>
          </div>

          {/* Horizontal Scroll for Mobile, Grid for Desktop */}
          <div className="md:hidden">
            <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
              {section?.resources?.map((resource) => (
                <div key={resource?.id} className="flex-shrink-0 w-72">
                  <ResourceCard
                    resource={resource}
                    onBookmark={() => onBookmark(resource?.id)}
                    isBookmarked={resource?.isBookmarked}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Grid Layout for Desktop */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {section?.resources?.map((resource) => (
              <ResourceCard
                key={resource?.id}
                resource={resource}
                onBookmark={() => onBookmark(resource?.id)}
                isBookmarked={resource?.isBookmarked}
              />
            ))}
          </div>

          {/* View All Button for Mobile */}
          <div className="sm:hidden mt-4">
            <button className="w-full py-3 bg-muted text-muted-foreground rounded-lg hover:bg-muted/80 transition-smooth font-body">
              View All {section?.title}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeaturedSection;