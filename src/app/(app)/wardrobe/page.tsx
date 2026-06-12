'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Filter, Search, MoreVertical } from 'lucide-react';
import styles from './wardrobe.module.css';

interface ClothingItem {
  id: string;
  name: string;
  type: string;
  color: string;
  occasion: string;
  image: string;
  status: 'clean' | 'laundry';
}

const INITIAL_ITEMS: ClothingItem[] = [
  { id: '1', name: 'Classic Navy Blazer', type: 'Outerwear', color: 'Navy', occasion: 'Formal', image: '/api/placeholder/400/500', status: 'clean' },
  { id: '2', name: 'White Linen Shirt', type: 'Top', color: 'White', occasion: 'Casual', image: '/api/placeholder/400/500', status: 'clean' },
  { id: '3', name: 'Slim Fit Black Jeans', type: 'Bottom', color: 'Black', occasion: 'Casual', image: '/api/placeholder/400/500', status: 'laundry' },
  { id: '4', name: 'Silk Evening Dress', type: 'Dress', color: 'Purple', occasion: 'Party', image: '/api/placeholder/400/500', status: 'clean' },
];

export default function Wardrobe() {
  const [items, setItems] = useState<ClothingItem[]>(INITIAL_ITEMS);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className="gradient-text">My Wardrobe</h1>
          <p>Manage and organize your clothing collection.</p>
        </div>
        <button className={styles.addBtn} onClick={() => setIsModalOpen(true)}>
          <Plus size={20} /> Add New Item
        </button>
      </header>

      <div className={styles.controls}>
        <div className={styles.searchBar}>
          <Search size={18} className={styles.searchIcon} />
          <input type="text" placeholder="Search your closet..." />
        </div>
        <button 
          className={`${styles.filterBtn} ${isFilterOpen ? styles.active : ''}`}
          onClick={() => setIsFilterOpen(!isFilterOpen)}
        >
          <Filter size={18} /> Filters
        </button>
      </div>

      <AnimatePresence>
        {isFilterOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className={styles.filterDrawer}
          >
            <div className={styles.filterGroup}>
              <span>Category:</span>
              <div className={styles.chips}>
                <button className={styles.chip}>All</button>
                <button className={styles.chip}>Tops</button>
                <button className={styles.chip}>Bottoms</button>
                <button className={styles.chip}>Outerwear</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isModalOpen && (
          <div className={styles.modalOverlay}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className={`glass ${styles.modal}`}
            >
              <h2>Add New Clothing</h2>
              <form className={styles.form} onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
                <div className={styles.formGroup}>
                  <label>Item Name</label>
                  <input type="text" placeholder="e.g. Blue Cotton Shirt" required />
                </div>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label>Type</label>
                    <select>
                      <option>Top</option>
                      <option>Bottom</option>
                      <option>Outerwear</option>
                      <option>Dress</option>
                    </select>
                  </div>
                  <div className={styles.formGroup}>
                    <label>Occasion</label>
                    <select>
                      <option>Casual</option>
                      <option>Formal</option>
                      <option>Party</option>
                      <option>Office</option>
                    </select>
                  </div>
                </div>
                <div className={styles.formActions}>
                  <button type="button" onClick={() => setIsModalOpen(false)} className={styles.cancelBtn}>Cancel</button>
                  <button type="submit" className={styles.submitBtn}>Add to Wardrobe</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className={styles.grid}>
        {items.map((item, index) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`glass ${styles.itemCard}`}
          >
            <div className={styles.imageWrapper}>
              <img src={item.image} alt={item.name} />
              <div className={`${styles.statusBadge} ${styles[item.status]}`}>
                {item.status === 'clean' ? 'Ready' : 'Laundry'}
              </div>
            </div>
            <div className={styles.itemInfo}>
              <div className={styles.itemHeader}>
                <h3>{item.name}</h3>
                <button className={styles.moreBtn}><MoreVertical size={16} /></button>
              </div>
              <p>{item.type} • {item.color}</p>
              <div className={styles.occasionBadge}>{item.occasion}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
