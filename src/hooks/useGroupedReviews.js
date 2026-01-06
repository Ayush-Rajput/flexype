import { useState, useEffect, useMemo } from 'react';
import { groupReviewsByCategory, getTopReviewsPerCategory } from '../utils';
import { GROUP_DISPLAY_LIMITS } from '../constants/categories';

/**
 * Custom hook for managing grouped review display
 * @param {Array} reviews - Array of review objects
 * @returns {Object} - Grouped review data and control functions
 */
export const useGroupedReviews = (reviews) => {
  const [expandedGroups, setExpandedGroups] = useState(new Set());
  const [visibleGroups, setVisibleGroups] = useState(GROUP_DISPLAY_LIMITS.INITIAL_GROUPS);

  // Group reviews by category
  const groupedReviews = useMemo(() => {
    return groupReviewsByCategory(reviews);
  }, [reviews]);

  // Get ordered list of groups (by review count)
  const orderedGroups = useMemo(() => {
    return Object.values(groupedReviews)
      .sort((a, b) => b.count - a.count);
  }, [groupedReviews]);

  // Get visible groups with appropriate review limits
  const visibleGroupedReviews = useMemo(() => {
    const result = {};
    
    orderedGroups.slice(0, visibleGroups).forEach(group => {
      const isExpanded = expandedGroups.has(group.key);
      const limit = isExpanded 
        ? GROUP_DISPLAY_LIMITS.EXPANDED_REVIEWS_PER_GROUP 
        : GROUP_DISPLAY_LIMITS.REVIEWS_PER_GROUP;
      
      result[group.key] = {
        ...group,
        reviews: group.reviews.slice(0, limit),
        isExpanded,
        hasMore: group.reviews.length > limit
      };
    });
    
    return result;
  }, [orderedGroups, visibleGroups, expandedGroups]);

  // Toggle group expansion
  const toggleGroupExpansion = (groupKey) => {
    setExpandedGroups(prev => {
      const newSet = new Set(prev);
      if (newSet.has(groupKey)) {
        newSet.delete(groupKey);
      } else {
        newSet.add(groupKey);
      }
      return newSet;
    });
  };

  // Show more groups
  const showMoreGroups = () => {
    setVisibleGroups(prev => Math.min(prev + 2, orderedGroups.length));
  };

  // Reset to initial state
  const reset = () => {
    setExpandedGroups(new Set());
    setVisibleGroups(GROUP_DISPLAY_LIMITS.INITIAL_GROUPS);
  };

  return {
    groupedReviews: visibleGroupedReviews,
    orderedGroups,
    expandedGroups,
    visibleGroups,
    totalGroups: orderedGroups.length,
    toggleGroupExpansion,
    showMoreGroups,
    reset,
    hasMoreGroups: visibleGroups < orderedGroups.length
  };
};

export default useGroupedReviews;