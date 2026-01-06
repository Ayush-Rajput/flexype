import React from 'react';
import { motion } from 'framer-motion';
import { Star, Heart, MessageCircle, Play, Instagram, Twitter, Youtube, ExternalLink, Verified, ThumbsUp, Eye } from 'lucide-react';
import { formatTimestamp, getEngagementMetric } from '../../../utils';
import './ReviewCard.css';

const ReviewCard = ({ review, onClick, compact = false }) => {
  const getPlatformIcon = () => {
    switch (review.type) {
      case 'instagram':
        return <Instagram className="platform-icon instagram" />;
      case 'twitter':
        return <Twitter className="platform-icon twitter" />;
      case 'video':
        return <Youtube className="platform-icon youtube" />;
      default:
        return <Star className="platform-icon review" />;
    }
  };

  const formatTimestamp = (timestamp) => {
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

  const getEngagementMetric = () => {
    if (review.views) return { icon: Eye, count: review.views, label: 'views' };
    if (review.likes) return { icon: Heart, count: review.likes, label: 'likes' };
    if (review.helpful) return { icon: ThumbsUp, count: review.helpful, label: 'helpful' };
    return null;
  };

  const engagement = getEngagementMetric();

  return (
    <motion.div
      className={`review-card review-card--${review.type} ${compact ? 'review-card--compact' : ''}`}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      onClick={onClick}
    >
      <div className="review-header">
        <div className="review-author">
          <img
            src={review.avatar}
            alt={review.author}
            className="author-avatar"
            loading="lazy"
          />
          <div className="author-info">
            <div className="author-name">
              {review.author}
              {review.verified && <Verified className="verified-badge" />}
            </div>
            <div className="author-handle">{review.username}</div>
          </div>
        </div>
        
        <div className="review-meta">
          {getPlatformIcon()}
          <span className="review-time">{formatTimestamp(review.timestamp)}</span>
        </div>
      </div>

      <div className="review-rating">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`star ${i < review.rating ? 'filled' : ''}`}
          />
        ))}
      </div>

      <div className="review-content">
        <p>{review.content}</p>
      </div>

      {(review.image || review.videoThumbnail) && (
        <div className="review-media">
          <img
            src={review.image || review.videoThumbnail}
            alt="Review media"
            className="media-image"
            loading="lazy"
          />
          {review.videoThumbnail && (
            <div className="video-overlay">
              <Play className="play-icon" />
            </div>
          )}
        </div>
      )}

      <div className="review-footer">
        <div className="product-mention">
          <span className="product-label">About:</span>
          <span className="product-name">{review.productMentioned}</span>
        </div>
        
        {engagement && (
          <div className="engagement-metric">
            <engagement.icon className="engagement-icon" />
            <span>{engagement.count.toLocaleString()} {engagement.label}</span>
          </div>
        )}
      </div>

      <div className="review-actions">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="action-btn"
          onClick={(e) => {
            e.stopPropagation();
            // Handle helpful action
          }}
        >
          <ThumbsUp className="action-icon" />
          Helpful
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="action-btn"
          onClick={(e) => {
            e.stopPropagation();
            // Handle share action
          }}
        >
          <ExternalLink className="action-icon" />
          Share
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ReviewCard;