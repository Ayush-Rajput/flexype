/**
 * Application Constants
 */

// Filter options for review sources
export const FILTER_OPTIONS = [
  { key: 'all', label: 'All Sources', icon: 'Filter' },
  { key: 'instagram', label: 'Instagram', icon: 'Instagram' },
  { key: 'twitter', label: 'Twitter', icon: 'Twitter' },
  { key: 'review', label: 'Reviews', icon: 'Star' },
  { key: 'video', label: 'Videos', icon: 'Play' }
];

// Sort options for reviews
export const SORT_OPTIONS = [
  { value: 'recent', label: 'Most Recent' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'helpful', label: 'Most Helpful' },
  { value: 'verified', label: 'Verified First' }
];

// Platform color mapping
export const PLATFORM_COLORS = {
  instagram: '#e4405f',
  twitter: '#1da1f2',
  youtube: '#ff0000',
  review: '#f59e0b'
};

// Default pagination settings
export const PAGINATION_CONFIG = {
  initialCount: 9,
  increment: 6,
  loadDelay: 500
};

// Breakpoints for responsive design
export const BREAKPOINTS = {
  mobile: '768px',
  tablet: '1024px',
  desktop: '1200px'
};