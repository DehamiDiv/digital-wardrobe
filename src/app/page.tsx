'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Shirt, Sparkles, Zap, ShieldCheck } from 'lucide-react';
import styles from './landing.module.css';

export default function LandingPage() {
  return (
    <div className={styles.wrapper}>
      {/* Navbar */}
      <nav className={styles.navbar}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>W</div>
          <span>Wardrobe</span>
        </div>
        <div className={styles.navLinks}>
          <a href="#features">Features</a>
          <Link href="/dashboard" className={styles.loginBtn}>Go to App</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className={styles.badge}>Next-Gen Wardrobe Management</span>
            <h1 className="gradient-text">Your Closet, <br />Digitally Reimagined.</h1>
            <p>Elevate your style with the world's most advanced wardrobe organizer. Manage, mix, and match with effortless elegance.</p>
            
            <div className={styles.ctaGroup}>
              <Link href="/dashboard" className={styles.primaryBtn}>
                Get Started Free <ArrowRight size={18} />
              </Link>
              <button className={styles.secondaryBtn}>See How it Works</button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          className={styles.heroImage}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className={styles.imagePlaceholder}>
            {/* We will replace this with an actual image soon */}
            <div className={styles.glassCard}>
              <Shirt size={40} color="var(--accent)" />
              <h3>Smart Inventory</h3>
              <p>AI-powered clothing categorization.</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className={styles.features}>
        <h2 className={styles.sectionTitle}>Why Choose Wardrobe?</h2>
        <div className={styles.featureGrid}>
          <div className={`glass ${styles.featureCard}`}>
            <Zap className={styles.featureIcon} />
            <h3>Outfit Builder</h3>
            <p>Mix and match your clothes virtually to find the perfect look in seconds.</p>
          </div>
          <div className={`glass ${styles.featureCard}`}>
            <Sparkles className={styles.featureIcon} />
            <h3>Style Analytics</h3>
            <p>Get insights into your most worn items and discover your personal style DNA.</p>
          </div>
          <div className={`glass ${styles.featureCard}`}>
            <ShieldCheck className={styles.featureIcon} />
            <h3>Laundry Tracking</h3>
            <p>Never lose track of what's clean. Automatic alerts for laundry days.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>&copy; 2026 Wardrobe Inc. All rights reserved.</p>
      </footer>
    </div>
  );
}
