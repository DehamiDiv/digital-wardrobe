'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';
import styles from './calendar.module.css';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

interface PlannedOutfit {
  day: string;
  top: string;
  bottom: string;
  topImage: string;
  bottomImage: string;
}

const INITIAL_PLAN: PlannedOutfit[] = [
  { day: 'Monday', top: 'White Linen Shirt', bottom: 'Grey Trousers', topImage: '/api/placeholder/400/500', bottomImage: '/api/placeholder/400/500' },
  { day: 'Wednesday', top: 'Navy Sweater', bottom: 'Blue Jeans', topImage: '/api/placeholder/400/500', bottomImage: '/api/placeholder/400/500' },
];

export default function OutfitCalendar() {
  const [plan, setPlan] = useState<PlannedOutfit[]>(INITIAL_PLAN);

  const getDayPlan = (day: string) => plan.find(p => p.day === day);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className="gradient-text">Outfit Calendar</h1>
          <p>Plan your week and stay ahead of your style game.</p>
        </div>
        <div className={styles.calendarNav}>
          <button className={styles.navBtn}><ChevronLeft size={20} /></button>
          <div className={styles.dateRange}>
            <CalendarIcon size={18} />
            <span>May 11 - May 17, 2026</span>
          </div>
          <button className={styles.navBtn}><ChevronRight size={20} /></button>
        </div>
      </header>

      <div className={styles.plannerGrid}>
        {DAYS.map((day, index) => {
          const dayPlan = getDayPlan(day);
          return (
            <motion.div 
              key={day}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`glass ${styles.dayCard} ${dayPlan ? styles.hasPlan : ''}`}
            >
              <div className={styles.dayHeader}>
                <span className={styles.dayName}>{day}</span>
                {dayPlan && <button className={styles.removeBtn}><X size={14} /></button>}
              </div>

              {dayPlan ? (
                <div className={styles.planContent}>
                  <div className={styles.outfitPreview}>
                    <img src={dayPlan.topImage} alt="Top" className={styles.previewSmall} />
                    <img src={dayPlan.bottomImage} alt="Bottom" className={styles.previewSmall} />
                  </div>
                  <div className={styles.planDetails}>
                    <span className={styles.itemName}>{dayPlan.top}</span>
                    <span className={styles.itemName}>{dayPlan.bottom}</span>
                  </div>
                </div>
              ) : (
                <button className={styles.emptyPlan}>
                  <div className={styles.addIcon}><Plus size={20} /></div>
                  <span>Plan Outfit</span>
                </button>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
