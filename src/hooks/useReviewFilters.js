import { useState, useEffect, useMemo } from 'react';

/**
 * Custom hook for filtering and sorting reviews
 * @param {Array} reviews - Array of review objects
 * @returns {Object} - Filtered data and control functions
 */
export const useReviewFilters = (reviews) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredReviews = useMemo(() => {
    let filtered = [...reviews];

    // Apply source filter
    if (activeFilter !== 'all') {
      filtered = filtered.filter(review => review.type === activeFilter);
    }

    // Apply search filter
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(review =>
        review.content.toLowerCase().includes(searchLower) ||
        review.author.toLowerCase().includes(searchLower) ||
        review.productMentioned.toLowerCase().includes(searchLower)
      );
    }

    // Apply sorting
    switch (sortBy) {
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'helpful':
        filtered.sort((a, b) => (b.helpful || b.likes || 0) - (a.helpful || a.likes || 0));
        break;
      case 'verified':
        filtered.sort((a, b) => b.verified - a.verified);
        break;
      default:
        filtered.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    }

    return filtered;
  }, [reviews, activeFilter, sortBy, searchTerm]);

  return {
    filteredReviews,
    activeFilter,
    setActiveFilter,
    sortBy,
    setSortBy,
    searchTerm,
    setSearchTerm
  };
};

export default useReviewFilters;