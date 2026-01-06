/**
 * Utility functions for review data processing
 */

import { REVIEW_CATEGORIES } from '../constants/categories';

/**
 * Categorize a review based on its content for quick commerce/grocery delivery
 * @param {Object} review - Review object
 * @returns {string} - Category key
 */
export const categorizeReview = (review) => {
  const content = review.content.toLowerCase();
  
  // Check for video content first
  if (review.type === 'video' || review.videoThumbnail) {
    return REVIEW_CATEGORIES.DELIVERY.key; // Most videos are about delivery experience
  }
  
  // Check for photos - usually showing actual products
  if (review.image || content.match(/photo|picture|looks|exactly|same|different|size|color|appearance/)) {
    return REVIEW_CATEGORIES.PHOTOS.key;
  }
  
  // Check for freshness and quality mentions
  if (content.match(/fresh|quality|ripe|expiry|date|good condition|perfect|spoiled|crisp|juicy/)) {
    return REVIEW_CATEGORIES.FRESHNESS.key;
  }
  
  // Check for delivery speed mentions
  if (content.match(/fast|quick|minutes|delivered|time|on-time|late|packaging|bag|cold|speed/)) {
    return REVIEW_CATEGORIES.DELIVERY.key;
  }
  
  // Check for essentials and repeat purchases
  if (content.match(/always|regular|daily|essential|stock|household|needed|staple|routine|order|week/)) {
    return REVIEW_CATEGORIES.ESSENTIALS.key;
  }
  
  // Check for price and value mentions
  if (content.match(/price|cheap|expensive|offer|discount|deal|value|money|worth|affordable/)) {
    return REVIEW_CATEGORIES.VALUE.key;
  }
  
  // Default to freshness for grocery items
  return REVIEW_CATEGORIES.FRESHNESS.key;
};

/**
 * Group reviews by categories
 * @param {Array} reviews - Array of review objects
 * @returns {Object} - Grouped reviews by category
 */
export const groupReviewsByCategory = (reviews) => {
  const grouped = {};
  
  // Initialize all categories
  Object.values(REVIEW_CATEGORIES).forEach(category => {
    grouped[category.key] = {
      ...category,
      reviews: [],
      count: 0
    };
  });
  
  // Categorize and group reviews
  reviews.forEach(review => {
    const category = categorizeReview(review);
    grouped[category].reviews.push({
      ...review,
      category
    });
    grouped[category].count++;
  });
  
  // Sort groups by review count (most reviews first)
  const sortedGroups = Object.values(grouped)
    .filter(group => group.count > 0)
    .sort((a, b) => b.count - a.count);
  
  return sortedGroups.reduce((acc, group) => {
    acc[group.key] = group;
    return acc;
  }, {});
};

/**
 * Get top reviews for each category
 * @param {Object} groupedReviews - Reviews grouped by category
 * @param {number} limit - Number of reviews per category
 * @returns {Object} - Limited reviews per category
 */
export const getTopReviewsPerCategory = (groupedReviews, limit = 4) => {
  const result = {};
  
  Object.entries(groupedReviews).forEach(([categoryKey, categoryData]) => {
    result[categoryKey] = {
      ...categoryData,
      reviews: categoryData.reviews
        .sort((a, b) => {
          // Prioritize verified, then rating, then recent
          if (a.verified !== b.verified) return b.verified - a.verified;
          if (a.rating !== b.rating) return b.rating - a.rating;
          return new Date(b.timestamp) - new Date(a.timestamp);
        })
        .slice(0, limit)
    };
  });
  
  return result;
};

/**
 * Format timestamp to relative time (e.g., "2h ago", "3d ago")
 * @param {string} timestamp - ISO timestamp string
 * @returns {string} - Formatted relative time
 */
export const formatTimestamp = (timestamp) => {
  const date = new Date(timestamp);
  const now = new Date();
  const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
  
  if (diffInHours < 24) {
    return `${diffInHours}h ago`;
  } else if (diffInHours < 168) {
    return `${Math.floor(diffInHours / 24)}d ago`;
  } else {
    return date.toLocaleDateString();
  }
};

/**
 * Format full date for detailed view
 * @param {string} timestamp - ISO timestamp string
 * @returns {string} - Full formatted date
 */
export const formatFullDate = (timestamp) => {
  return new Date(timestamp).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

/**
 * Get engagement metric data for a review
 * @param {Object} review - Review object
 * @returns {Object|null} - Engagement data or null
 */
export const getEngagementMetric = (review) => {
  if (review.views) return { type: 'views', count: review.views, label: 'views' };
  if (review.likes) return { type: 'likes', count: review.likes, label: 'likes' };
  if (review.helpful) return { type: 'helpful', count: review.helpful, label: 'helpful' };
  return null;
};

/**
 * Calculate review statistics
 * @param {Array} reviews - Array of review objects
 * @returns {Object} - Statistics object
 */
export const calculateStats = (reviews) => {
  const totalReviews = reviews.length;
  const verifiedCount = reviews.filter(r => r.verified).length;
  const ratingSum = reviews.reduce((sum, review) => sum + review.rating, 0);
  const platforms = [...new Set(reviews.map(r => r.platform))];

  return {
    totalReviews,
    averageRating: totalReviews > 0 ? +(ratingSum / totalReviews).toFixed(1) : 0,
    verifiedPercentage: totalReviews > 0 ? Math.round((verifiedCount / totalReviews) * 100) : 0,
    platforms: platforms.length
  };
};

/**
 * Format large numbers (e.g., 1500 -> 1.5k)
 * @param {number} num - Number to format
 * @returns {string} - Formatted number string
 */
export const formatNumber = (num) => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k';
  }
  return num.toString();
};