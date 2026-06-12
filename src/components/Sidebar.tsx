import styles from './Sidebar.module.css';
import { LayoutDashboard, Shirt, Calendar, BarChart3, Settings, LogOut } from 'lucide-react';
import Link from 'next/link';

export default function Sidebar() {
  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', href: '/dashboard' },
    { icon: <Shirt size={20} />, label: 'Wardrobe', href: '/wardrobe' },
    { icon: <Calendar size={20} />, label: 'Calendar', href: '/calendar' },
    { icon: <BarChart3 size={20} />, label: 'Statistics', href: '/stats' },
  ];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>W</div>
        <span>Wardrobe</span>
      </div>
      
      <nav className={styles.nav}>
        {menuItems.map((item) => (
          <Link key={item.label} href={item.href} className={styles.navItem}>
            {item.icon}
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className={styles.footer}>
        <button className={styles.navItem}>
          <Settings size={20} />
          <span>Settings</span>
        </button>
        <button className={`${styles.navItem} ${styles.logout}`}>
          <LogOut size={20} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
