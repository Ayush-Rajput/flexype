import React from 'react';
import { motion } from 'framer-motion';
import { Star, Users, Shield, TrendingUp } from 'lucide-react';
import './StatsSection.css';

const StatsSection = ({ stats }) => {
  const statsData = [
    {
      icon: Star,
      value: stats.averageRating,
      suffix: '/5',
      label: 'Average Rating',
      color: '#f59e0b'
    },
    {
      icon: Users,
      value: stats.totalReviews,
      suffix: '+',
      label: 'Total Reviews',
      color: '#10b981'
    },
    {
      icon: Shield,
      value: stats.verifiedPercentage,
      suffix: '%',
      label: 'Verified Reviews',
      color: '#6366f1'
    },
    {
      icon: TrendingUp,
      value: stats.platforms,
      suffix: '',
      label: 'Platforms',
      color: '#ef4444'
    }
  ];

  return (
    <div className="stats-section">
      <div className="stats-grid">
        {statsData.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="stat-card"
            >
              <div className="stat-icon" style={{ color: stat.color }}>
                <IconComponent />
              </div>
              <div className="stat-content">
                <div className="stat-value">
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
                  >
                    {typeof stat.value === 'number' && stat.value > 1000 
                      ? (stat.value / 1000).toFixed(1) + 'k'
                      : stat.value
                    }
                    {stat.suffix}
                  </motion.span>
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default StatsSection;