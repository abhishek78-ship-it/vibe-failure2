'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import styles from './Navbar.module.css';

const NAV_ITEMS = [
  { href: '/', label: 'Home', labelHi: 'होम', icon: '🏠' },
  { href: '/chat', label: 'Chat', labelHi: 'चैट', icon: '💬' },
  { href: '/timeline', label: 'Timeline', labelHi: 'टाइमलाइन', icon: '🗓️' },
  { href: '/guides', label: 'Guides', labelHi: 'गाइड', icon: '📋' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <>
      {/* Top Header */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoIcon}>🇮🇳</span>
            <div>
              <h1 className={styles.logoTitle}>Chunav Mitra AI</h1>
              <p className={styles.logoSubtitle}>चुनाव मित्र — Your Election Guide</p>
            </div>
          </Link>
          <div className={styles.headerBadge}>
            <span className={styles.liveDot}></span>
            Powered by AI
          </div>
        </div>
      </header>

      {/* Bottom Navigation (Mobile) */}
      <nav className={styles.bottomNav} aria-label="Main navigation">
        {NAV_ITEMS.map(item => (
          <Link
            key={item.href}
            href={item.href}
            className={`${styles.navItem} ${pathname === item.href ? styles.navItemActive : ''}`}
          >
            <span className={styles.navIcon}>{item.icon}</span>
            <span className={styles.navLabel}>{item.label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
