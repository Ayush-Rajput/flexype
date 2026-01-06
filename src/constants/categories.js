/**
 * Review grouping categories for quick commerce/grocery delivery
 */

export const REVIEW_CATEGORIES = {
  FRESHNESS: {
    key: 'freshness',
    title: 'Fresh & Quality Products',
    icon: '🥬',
    description: 'Product freshness, quality, and expiry dates',
    keywords: ['fresh', 'quality', 'ripe', 'expiry', 'date', 'good condition', 'perfect', 'spoiled', 'crisp', 'juicy']
  },
  DELIVERY: {
    key: 'delivery',
    title: 'Lightning Fast Delivery',
    icon: '⚡',
    description: 'Delivery speed, timing, and packaging experience',
    keywords: ['fast', 'quick', 'minutes', 'delivered', 'time', 'on-time', 'late', 'packaging', 'bag', 'cold']
  },
  PHOTOS: {
    key: 'photos',
    title: 'Real Product Photos',
    icon: '📱',
    description: 'Customer photos showing actual products received',
    keywords: ['photo', 'picture', 'looks', 'exactly', 'same', 'different', 'size', 'color', 'appearance']
  },
  ESSENTIALS: {
    key: 'essentials',
    title: 'Daily Essentials',
    icon: '🛒',
    description: 'Reviews for everyday groceries and household items',
    keywords: ['always', 'regular', 'daily', 'essential', 'stock', 'household', 'needed', 'staple', 'routine']
  },
  VALUE: {
    key: 'value',
    title: 'Great Value & Offers',
    icon: '💰',
    description: 'Price value, offers, and money-saving experiences',
    keywords: ['price', 'cheap', 'expensive', 'offer', 'discount', 'deal', 'value', 'money', 'worth', 'affordable']
  }
};

export const FILTER_OPTIONS = [
  { key: 'all', label: 'All Sources', icon: 'Filter' },
  { key: 'instagram', label: 'Instagram', icon: 'Instagram' },
  { key: 'twitter', label: 'Twitter', icon: 'Twitter' },
  { key: 'review', label: 'Reviews', icon: 'Star' },
  { key: 'video', label: 'Videos', icon: 'Play' }
];

export const SORT_OPTIONS = [
  { value: 'recent', label: 'Most Recent' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'helpful', label: 'Most Helpful' },
  { value: 'verified', label: 'Verified First' },
  { value: 'grouped', label: 'Smart Groups' }
];

export const GROUP_DISPLAY_LIMITS = {
  INITIAL_GROUPS: 3,
  REVIEWS_PER_GROUP: 4,
  EXPANDED_REVIEWS_PER_GROUP: 8
};