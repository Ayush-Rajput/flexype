import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, TrendingUp, Users, Shield, Clock, Star, Grid, List } from 'lucide-react';
import { 
  ReviewCard, 
  FilterControls, 
  StatsSection, 
  ReviewModal,
  ReviewGroup 
} from '../ui';
import { useReviewFilters, usePagination, useGroupedReviews } from '../../hooks';
import { calculateStats } from '../../utils';
import { mockReviews } from '../../data/mockData';
import './WallOfLove.css';

const WallOfLove = () => {
  const [reviews] = useState(mockReviews);
  const [selectedReview, setSelectedReview] = useState(null);
  const [viewMode, setViewMode] = useState('grouped'); // 'grid' or 'grouped'
  
  // Use custom hooks for filtering and pagination
  const {
    filteredReviews,
    activeFilter,
    setActiveFilter,
    sortBy,
    setSortBy,
    searchTerm,
    setSearchTerm
  } = useReviewFilters(reviews);
  
  const { displayCount, isLoading, loadMore } = usePagination();
  
  // Use grouped reviews hook
  const {
    groupedReviews,
    toggleGroupExpansion,
    showMoreGroups,
    hasMoreGroups
  } = useGroupedReviews(filteredReviews);

  const displayedReviews = useMemo(() => {
    return filteredReviews.slice(0, displayCount);
  }, [filteredReviews, displayCount]);

  const stats = useMemo(() => calculateStats(reviews), [reviews]);

  return (
    <div className="wall-of-love">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-content"
          >
            <div className="hero-badge">
              <Heart className="heart-icon" />
              <span>Loved by millions of Indians</span>
            </div>
            
            <h1 className="hero-title">
              <span className="gradient-text">{stats.totalReviews.toLocaleString()}+</span><br />
              Happy Customers
            </h1>
            
            <p className="hero-subtitle">
              Real reviews from real customers across India.<br />
              Fresh groceries, lightning-fast delivery, everyday essentials.
            </p>

            <StatsSection stats={stats} />
          </motion.div>
        </div>
      </section>

      {/* Filter Controls */}
      <FilterControls
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
        sortBy={sortBy}
        setSortBy={setSortBy}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        reviewCount={filteredReviews.length}
        viewMode={viewMode}
        setViewMode={setViewMode}
      />

      {/* Reviews Section */}
      <section className="reviews-section">
        <div className="container">
          {viewMode === 'grouped' ? (
            // Grouped View
            <div className="grouped-reviews">
              {Object.values(groupedReviews).map((groupData, index) => (
                <motion.div
                  key={groupData.key}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <ReviewGroup
                    groupData={groupData}
                    onToggleExpand={toggleGroupExpansion}
                    onReviewClick={setSelectedReview}
                  />
                </motion.div>
              ))}
              
              {hasMoreGroups && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="load-more-container"
                >
                  <button
                    onClick={showMoreGroups}
                    className="load-more-btn"
                  >
                    Show More Categories
                    <TrendingUp className="icon" />
                  </button>
                </motion.div>
              )}
            </div>
          ) : (
            // Grid View
            <>
              <AnimatePresence>
                <div className="reviews-grid">
                  {displayedReviews.map((review, index) => (
                    <motion.div
                      key={review.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <ReviewCard
                        review={review}
                        onClick={() => setSelectedReview(review)}
                      />
                    </motion.div>
                  ))}
                </div>
              </AnimatePresence>

              {filteredReviews.length > displayCount && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="load-more-container"
                >
                  <button
                    onClick={loadMore}
                    disabled={isLoading}
                    className={`load-more-btn ${isLoading ? 'loading' : ''}`}
                  >
                    {isLoading ? 'Loading...' : `Load More Reviews (${filteredReviews.length - displayCount} remaining)`}
                    <TrendingUp className="icon" />
                  </button>
                </motion.div>
              )}
            </>
          )}

          {filteredReviews.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="no-results"
            >
              <div className="no-results-icon">😔</div>
              <h3>No reviews found</h3>
              <p>Try adjusting your filters or search terms</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="trust-section">
        <div className="container">
          <div className="trust-indicators">
            <div className="trust-item">
              <Shield className="trust-icon" />
              <span>All reviews verified</span>
            </div>
            <div className="trust-item">
              <Clock className="trust-icon" />
              <span>10-minute delivery</span>
            </div>
            <div className="trust-item">
              <Users className="trust-icon" />
              <span>Fresh & quality guaranteed</span>
            </div>
            <div className="trust-item">
              <Star className="trust-icon" />
              <span>Real customer experiences</span>
            </div>
          </div>
        </div>
      </section>

      {/* Share Experience FAB */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="share-fab"
        onClick={() => window.open('mailto:feedback@blinkit.com?subject=Share My Blinkit Experience')}
      >
        <Heart className="fab-icon" />
        <span>Share Your Experience</span>
      </motion.button>

      {/* Review Modal */}
      <AnimatePresence>
        {selectedReview && (
          <ReviewModal
            review={selectedReview}
            onClose={() => setSelectedReview(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default WallOfLove;