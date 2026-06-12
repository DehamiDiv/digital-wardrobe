'use client';

import { motion } from 'framer-motion';
import { BarChart3, PieChart, TrendingUp, AlertCircle, ArrowDown } from 'lucide-react';
import styles from './stats.module.css';

export default function Statistics() {
  const topCategories = [
    { label: 'T-Shirts', count: 12, percentage: 85, color: 'var(--accent)' },
    { label: 'Jeans', count: 8, percentage: 60, color: 'var(--accent-purple)' },
    { label: 'Shirts', count: 6, percentage: 45, color: '#3b82f6' },
    { label: 'Jackets', count: 4, percentage: 30, color: '#10b981' },
  ];

  const colorData = [
    { color: 'Black', percentage: 40, hex: '#000000' },
    { color: 'White', percentage: 25, hex: '#ffffff' },
    { color: 'Navy', percentage: 20, hex: '#000080' },
    { color: 'Teal', percentage: 15, hex: '#2dd4bf' },
  ];

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className="gradient-text">Wardrobe Insights</h1>
          <p>Discover your style patterns and optimize your collection.</p>
        </div>
      </header>

      <div className={styles.topStats}>
        <div className={`glass ${styles.statBox}`}>
          <TrendingUp className={styles.statIcon} />
          <div className={styles.statInfo}>
            <span className={styles.label}>Most Worn This Month</span>
            <span className={styles.value}>Blue Denim Jacket</span>
          </div>
        </div>
        <div className={`glass ${styles.statBox}`}>
          <AlertCircle className={styles.statIcon} style={{ color: '#ef4444' }} />
          <div className={styles.statInfo}>
            <span className={styles.label}>Never Worn Items</span>
            <span className={styles.value}>12 Items</span>
          </div>
        </div>
      </div>

      <div className={styles.chartsGrid}>
        <section className={`glass ${styles.chartCard}`}>
          <div className={styles.cardHeader}>
            <BarChart3 size={20} />
            <h3>Top Categories</h3>
          </div>
          <div className={styles.barList}>
            {topCategories.map((cat, index) => (
              <div key={cat.label} className={styles.barItem}>
                <div className={styles.barLabels}>
                  <span>{cat.label}</span>
                  <span>{cat.count} items</span>
                </div>
                <div className={styles.barContainer}>
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${cat.percentage}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className={styles.barFill}
                    style={{ backgroundColor: cat.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={`glass ${styles.chartCard}`}>
          <div className={styles.cardHeader}>
            <PieChart size={20} />
            <h3>Color Distribution</h3>
          </div>
          <div className={styles.colorDistribution}>
            <div className={styles.piePlaceholder}>
              {/* Simulated Pie Chart with CSS segments */}
              <div className={styles.ring}>
                <div className={styles.centerText}>
                  <span className={styles.bigNum}>100%</span>
                  <span>Sorted</span>
                </div>
              </div>
            </div>
            <div className={styles.colorLegend}>
              {colorData.map((item) => (
                <div key={item.color} className={styles.legendItem}>
                  <div className={styles.dot} style={{ backgroundColor: item.hex, border: item.color === 'White' ? '1px solid var(--border)' : 'none' }} />
                  <span>{item.color}</span>
                  <span className={styles.percent}>{item.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section className={`glass ${styles.declutterCard}`}>
        <div className={styles.declutterContent}>
          <div className={styles.declutterText}>
            <h3>Ready for a change?</h3>
            <p>You haven't worn 15% of your wardrobe in over 6 months. Consider donating these items to make space for something new.</p>
          </div>
          <button className={styles.declutterBtn}>
            View Unused Items <ArrowDown size={18} />
          </button>
        </div>
      </section>
    </div>
  );
}
