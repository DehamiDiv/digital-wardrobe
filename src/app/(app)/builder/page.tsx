'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Save, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './builder.module.css';

interface ClothingItem {
  id: string;
  name: string;
  type: 'Top' | 'Bottom';
  image: string;
}

const TOPS: ClothingItem[] = [
  { id: 't1', name: 'White Linen Shirt', type: 'Top', image: '/api/placeholder/400/500' },
  { id: 't2', name: 'Black Silk Blouse', type: 'Top', image: '/api/placeholder/400/500' },
  { id: 't3', name: 'Navy Cashmere Sweater', type: 'Top', image: '/api/placeholder/400/500' },
];

const BOTTOMS: ClothingItem[] = [
  { id: 'b1', name: 'Slim Fit Blue Jeans', type: 'Bottom', image: '/api/placeholder/400/500' },
  { id: 'b2', name: 'Grey Wool Trousers', type: 'Bottom', image: '/api/placeholder/400/500' },
  { id: 'b3', name: 'Beige Chinos', type: 'Bottom', image: '/api/placeholder/400/500' },
];

export default function OutfitBuilder() {
  const [selectedTop, setSelectedTop] = useState(0);
  const [selectedBottom, setSelectedBottom] = useState(0);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className="gradient-text">Outfit Builder</h1>
          <p>Mix and match your items to create the perfect look.</p>
        </div>
        <div className={styles.actions}>
          <button className={styles.secondaryBtn}><RotateCcw size={18} /> Reset</button>
          <button className={styles.primaryBtn}><Save size={18} /> Save Outfit</button>
        </div>
      </header>

      <div className={styles.builderGrid}>
        {/* Preview Area */}
        <div className={`glass ${styles.previewArea}`}>
          <div className={styles.canvas}>
            <motion.div 
              key={`top-${selectedTop}`}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className={styles.previewImage}
            >
              <img src={TOPS[selectedTop].image} alt="Selected Top" />
            </motion.div>
            <motion.div 
              key={`bottom-${selectedBottom}`}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className={styles.previewImage}
            >
              <img src={BOTTOMS[selectedBottom].image} alt="Selected Bottom" />
            </motion.div>
          </div>
          <div className={styles.outfitInfo}>
            <Sparkles size={20} color="var(--accent)" />
            <span>Looking good! This combo works well for Casual occasions.</span>
          </div>
        </div>

        {/* Selection Area */}
        <div className={styles.selectionArea}>
          <div className={styles.selector}>
            <div className={styles.selectorHeader}>
              <h3>Select Top</h3>
              <div className={styles.selectorNav}>
                <button onClick={() => setSelectedTop((prev) => (prev > 0 ? prev - 1 : TOPS.length - 1))}><ChevronLeft /></button>
                <span>{selectedTop + 1} / {TOPS.length}</span>
                <button onClick={() => setSelectedTop((prev) => (prev < TOPS.length - 1 ? prev + 1 : 0))}><ChevronRight /></button>
              </div>
            </div>
            <div className={styles.scrollList}>
              {TOPS.map((item, index) => (
                <div 
                  key={item.id} 
                  className={`${styles.thumbnail} ${selectedTop === index ? styles.active : ''}`}
                  onClick={() => setSelectedTop(index)}
                >
                  <img src={item.image} alt={item.name} />
                </div>
              ))}
            </div>
          </div>

          <div className={styles.selector}>
            <div className={styles.selectorHeader}>
              <h3>Select Bottom</h3>
              <div className={styles.selectorNav}>
                <button onClick={() => setSelectedBottom((prev) => (prev > 0 ? prev - 1 : BOTTOMS.length - 1))}><ChevronLeft /></button>
                <span>{selectedBottom + 1} / {BOTTOMS.length}</span>
                <button onClick={() => setSelectedBottom((prev) => (prev < BOTTOMS.length - 1 ? prev + 1 : 0))}><ChevronRight /></button>
              </div>
            </div>
            <div className={styles.scrollList}>
              {BOTTOMS.map((item, index) => (
                <div 
                  key={item.id} 
                  className={`${styles.thumbnail} ${selectedBottom === index ? styles.active : ''}`}
                  onClick={() => setSelectedBottom(index)}
                >
                  <img src={item.image} alt={item.name} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
