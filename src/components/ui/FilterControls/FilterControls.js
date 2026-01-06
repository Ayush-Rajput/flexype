import React from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Instagram, Twitter, Star, Play, ChevronDown, Grid, List } from 'lucide-react';
import './FilterControls.css';

const FilterControls = ({ 
  activeFilter, 
  setActiveFilter, 
  sortBy, 
  setSortBy, 
  searchTerm, 
  setSearchTerm,
  reviewCount,
  viewMode = 'grouped',
  setViewMode
}) => {
  const filterOptions = [
    { key: 'all', label: 'All Sources', icon: Filter },
    { key: 'instagram', label: 'Instagram', icon: Instagram },
    { key: 'twitter', label: 'Twitter', icon: Twitter },
    { key: 'review', label: 'Reviews', icon: Star },
    { key: 'video', label: 'Videos', icon: Play }
  ];

  const sortOptions = [
    { value: 'recent', label: 'Most Recent' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'helpful', label: 'Most Helpful' },
    { value: 'verified', label: 'Verified First' }
  ];

  return (
    <section className="filter-section">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="filter-controls"
        >
          <div className="filter-header">
            <h3 className="filter-title">
              Showing <span className="review-count">{reviewCount.toLocaleString()}</span> reviews
            </h3>
            <div className="filter-actions">
              {/* View Mode Toggle */}
              <div className="view-mode-toggle">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setViewMode('grouped')}
                  className={`view-mode-btn ${viewMode === 'grouped' ? 'active' : ''}`}
                >
                  <List className="view-icon" />
                  <span>Smart Groups</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setViewMode('grid')}
                  className={`view-mode-btn ${viewMode === 'grid' ? 'active' : ''}`}
                >
                  <Grid className="view-icon" />
                  <span>All Reviews</span>
                </motion.button>
              </div>

              {/* Search Box */}
              <div className="search-container">
                <div className="search-box">
                  <Search className="search-icon" />
                  <input
                    type="text"
                    placeholder="Search reviews, products, or authors..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                  />
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm('')}
                      className="clear-search"
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>

              {/* Sort Dropdown */}
              <div className="sort-container">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="sort-select"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="sort-arrow" />
              </div>
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="filter-buttons">
            {filterOptions.map((option) => {
              const IconComponent = option.icon;
              return (
                <motion.button
                  key={option.key}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveFilter(option.key)}
                  className={`filter-btn ${activeFilter === option.key ? 'active' : ''}`}
                >
                  <IconComponent className="filter-icon" />
                  <span>{option.label}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Active Filters Display */}
          {(activeFilter !== 'all' || searchTerm) && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="active-filters"
            >
              <span className="active-filters-label">Active filters:</span>
              <div className="active-filter-tags">
                {activeFilter !== 'all' && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="filter-tag"
                  >
                    {filterOptions.find(f => f.key === activeFilter)?.label}
                    <button
                      onClick={() => setActiveFilter('all')}
                      className="remove-filter"
                    >
                      ×
                    </button>
                  </motion.div>
                )}
                {searchTerm && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="filter-tag"
                  >
                    Search: "{searchTerm}"
                    <button
                      onClick={() => setSearchTerm('')}
                      className="remove-filter"
                    >
                      ×
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default FilterControls;