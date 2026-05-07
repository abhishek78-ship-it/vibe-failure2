'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // Hide splash screen after 1.5 seconds from DOM render
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {showSplash && (
        <div className={styles.splashScreen}>
          <div className={styles.chakra}>☸</div>
          <h1 className={styles.splashTitle}>Chunav Mitra AI</h1>
          <p className={styles.splashSubtitle}>Har Vote Maayne Rakhta Hai</p>
        </div>
      )}

      {/* Render dashboard behind splash */}
      <div className={styles.container}>
        <div className={styles.dashboard}>
          <div className={styles.greeting}>
            <h2>Namaste! Welcome to Chunav Mitra</h2>
            <p>Your AI-powered guide to the Indian election process.</p>
          </div>

          <div className={styles.grid}>
            <Link href="/chat" className={`${styles.card} ${styles.primaryCard}`}>
              <div className={styles.cardIcon}>💬</div>
              <h3 className={styles.cardTitle}>Start Chatting</h3>
              <p className={styles.cardDesc}>Ask questions about voting, EVMs, and elections</p>
            </Link>
            
            <Link href="/timeline" className={styles.card}>
              <div className={styles.cardIcon}>🗓️</div>
              <h3 className={styles.cardTitle}>Election Timeline</h3>
              <p className={styles.cardDesc}>Track the multi-phase election schedule</p>
            </Link>
            
            <Link href="/guides" className={styles.card}>
              <div className={styles.cardIcon}>📋</div>
              <h3 className={styles.cardTitle}>Voter Guides</h3>
              <p className={styles.cardDesc}>Step-by-step help for registration and polling day</p>
            </Link>
            
            <a href="https://electoralsearch.eci.gov.in/" target="_blank" rel="noopener noreferrer" className={styles.card}>
              <div className={styles.cardIcon}>🔍</div>
              <h3 className={styles.cardTitle}>Check My Booth</h3>
              <p className={styles.cardDesc}>Find your polling station on the official ECI portal</p>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
