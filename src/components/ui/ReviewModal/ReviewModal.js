import React from 'react';
import { motion } from 'framer-motion';
import { X, Star, Calendar, ExternalLink, Heart, MessageCircle, Play, Instagram, Twitter, Youtube, Verified } from 'lucide-react';
import { formatFullDate } from '../../../utils';
import './ReviewModal.css';

const ReviewModal = ({ review, onClose }) => {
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

  const formatFullDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-backdrop"
      onClick={handleBackdropClick}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div className="modal-title">
            <div className="review-author">
              <img
                src={review.avatar}
                alt={review.author}
                className="author-avatar"
              />
              <div className="author-info">
                <div className="author-name">
                  {review.author}
                  {review.verified && <Verified className="verified-badge" />}
                </div>
                <div className="author-handle">{review.username}</div>
              </div>
            </div>
            {getPlatformIcon()}
          </div>
          
          <button onClick={onClose} className="modal-close">
            <X />
          </button>
        </div>

        <div className="modal-body">
          <div className="review-meta">
            <div className="review-rating">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`star ${i < review.rating ? 'filled' : ''}`}
                />
              ))}
              <span className="rating-text">({review.rating}/5)</span>
            </div>
            
            <div className="review-date">
              <Calendar className="date-icon" />
              {formatFullDate(review.timestamp)}
            </div>
          </div>

          <div className="review-content-full">
            <p>{review.content}</p>
          </div>

          {(review.image || review.videoThumbnail) && (
            <div className="review-media-full">
              <img
                src={review.image || review.videoThumbnail}
                alt="Review media"
                className="media-image-full"
              />
              {review.videoThumbnail && (
                <div className="video-overlay-full">
                  <Play className="play-icon-full" />
                  <span>Watch Review</span>
                </div>
              )}
            </div>
          )}

          <div className="product-info">
            <h4>Product Reviewed</h4>
            <div className="product-card">
              <div className="product-details">
                <span className="product-name">{review.productMentioned}</span>
                <span className="product-rating">
                  <Star className="product-star" />
                  {review.rating}/5
                </span>
              </div>
              <button className="view-product-btn">
                <ExternalLink className="btn-icon" />
                View Product
              </button>
            </div>
          </div>

          <div className="engagement-stats">
            <div className="stat-item">
              <Heart className="stat-icon" />
              <span>{(review.likes || review.helpful || 0).toLocaleString()} {review.likes ? 'likes' : 'helpful'}</span>
            </div>
            {review.views && (
              <div className="stat-item">
                <Play className="stat-icon" />
                <span>{review.views.toLocaleString()} views</span>
              </div>
            )}
            {review.retweets && (
              <div className="stat-item">
                <MessageCircle className="stat-icon" />
                <span>{review.retweets} retweets</span>
              </div>
            )}
          </div>
        </div>

        <div className="modal-actions">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="action-btn primary"
          >
            <Heart className="btn-icon" />
            Helpful
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="action-btn secondary"
          >
            <ExternalLink className="btn-icon" />
            Share Review
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="action-btn secondary"
            onClick={() => window.open(`https://${review.platform.toLowerCase()}.com`)}
          >
            View on {review.platform}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ReviewModal;