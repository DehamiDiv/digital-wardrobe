'use client';

import { motion } from 'framer-motion';
import { Shirt, Waves, Sparkles, TrendingUp } from 'lucide-react';
import styles from './page.module.css';

export default function Dashboard() {
  const stats = [
    { label: 'Total Items', value: '42', icon: <Shirt size={20} />, color: '#6366f1' },
    { label: 'To Wash', value: '5', icon: <Waves size={20} />, color: '#3b82f6' },
    { label: 'Ready to Wear', value: '37', icon: <Sparkles size={20} />, color: '#d4af37' },
    { label: 'Most Worn', value: 'Blue Jeans', icon: <TrendingUp size={20} />, color: '#10b981' },
  ];

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="gradient-text"
        >
          Welcome Back, Fashionista
        </motion.h1>
        <p>Here's what's happening in your wardrobe today.</p>
      </header>

      <section className={styles.statsGrid}>
        {stats.map((stat, index) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`glass ${styles.statCard}`}
          >
            <div className={styles.statIcon} style={{ color: stat.color, backgroundColor: `${stat.color}15` }}>
              {stat.icon}
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statLabel}>{stat.label}</span>
              <span className={styles.statValue}>{stat.value}</span>
            </div>
          </motion.div>
        ))}
      </section>

      <section className={styles.contentSections}>
        <div className={`glass ${styles.mainCard}`}>
          <h2>Ready to Style?</h2>
          <p>Create a new outfit combination for your next event.</p>
          <button className={styles.primaryButton}>Open Outfit Builder</button>
        </div>
        
        <div className={`glass ${styles.sideCard}`}>
          <h3>Laundry Alert</h3>
          <div className={styles.alertItem}>
            <div className={styles.alertDot} />
            <span>3 T-shirts need washing</span>
          </div>
          <div className={styles.alertItem}>
            <div className={styles.alertDot} />
            <span>1 Suit needs dry cleaning</span>
          </div>
        </div>
      </section>
    </div>
  );
}
