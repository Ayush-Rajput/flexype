import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Star } from 'lucide-react';
import ReviewCard from '../ReviewCard/ReviewCard';
import './ReviewGroup.css';

const ReviewGroup = ({ 
  groupData, 
  onToggleExpand, 
  onReviewClick 
}) => {
  const { key, title, icon, description, reviews, count, isExpanded, hasMore } = groupData;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="review-group"
    >
      {/* Group Header */}
      <div className="group-header">
        <div className="group-title-section">
          <div className="group-icon">{icon}</div>
          <div className="group-info">
            <h3 className="group-title">{title}</h3>
            <p className="group-description">{description}</p>
          </div>
        </div>
        
        <div className="group-stats">
          <div className="review-count">
            <span className="count-number">{count}</span>
            <span className="count-label">reviews</span>
          </div>
          
          <div className="group-rating">
            <Star className="star-icon filled" />
            <span>
              {(reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)}
            </span>
          </div>
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="group-reviews-grid">
        {reviews.map((review, index) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <ReviewCard 
              review={review} 
              onClick={() => onReviewClick(review)}
              compact={true}
            />
          </motion.div>
        ))}
      </div>

      {/* Expand/Collapse Button */}
      {hasMore && (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onToggleExpand(key)}
          className="expand-button"
        >
          <span>
            {isExpanded 
              ? `Show Less ${title}` 
              : `See All ${count} ${title} Reviews`
            }
          </span>
          {isExpanded ? <ChevronUp /> : <ChevronDown />}
        </motion.button>
      )}
    </motion.div>
  );
};

export default ReviewGroup;