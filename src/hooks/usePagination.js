import { useState } from 'react';

/**
 * Custom hook for pagination functionality
 * @param {number} initialCount - Initial number of items to display
 * @param {number} increment - Number of items to add when loading more
 * @returns {Object} - Pagination state and control functions
 */
export const usePagination = (initialCount = 9, increment = 6) => {
  const [displayCount, setDisplayCount] = useState(initialCount);
  const [isLoading, setIsLoading] = useState(false);

  const loadMore = () => {
    setIsLoading(true);
    
    // Simulate loading delay for better UX
    setTimeout(() => {
      setDisplayCount(prev => prev + increment);
      setIsLoading(false);
    }, 500);
  };

  const reset = () => {
    setDisplayCount(initialCount);
    setIsLoading(false);
  };

  return {
    displayCount,
    isLoading,
    loadMore,
    reset
  };
};

export default usePagination;