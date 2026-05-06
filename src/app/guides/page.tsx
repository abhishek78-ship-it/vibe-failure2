'use client';
import { guides } from '@/content/guides';
import Link from 'next/link';
import styles from './page.module.css';

export default function GuidesPage() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>📋 Election Guides</h1>
        <p className={styles.subtitle}>
          Step-by-step guides to navigate every aspect of the Indian election process
        </p>
        <p className={styles.subtitleHi}>भारतीय चुनाव प्रक्रिया के हर पहलू के लिए चरण-दर-चरण मार्गदर्शिका</p>
      </div>

      <div className={styles.grid}>
        {guides.map((guide, i) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className={styles.guideCard}
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            <span className={styles.guideIcon}>{guide.icon}</span>
            <div>
              <h3 className={styles.guideTitle}>{guide.title}</h3>
              <p className={styles.guideTitleHi}>{guide.title_hi}</p>
              <p className={styles.guideDesc}>{guide.description}</p>
              <div className={styles.guideFooter}>
                <span className={styles.stepCount}>{guide.steps.length} steps</span>
                <span className={styles.arrow}>→</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
