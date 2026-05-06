'use client';
import { electionTimeline } from '@/content/timeline';
import styles from './page.module.css';
import { useState } from 'react';

export default function TimelinePage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>🗓️ Election Timeline</h1>
        <p className={styles.subtitle}>
          Follow the journey of an Indian election — from announcement to government formation
        </p>
      </div>

      <div className={styles.timeline}>
        {electionTimeline.map((node, index) => (
          <div
            key={node.id}
            className={`${styles.timelineItem} ${expandedId === node.id ? styles.expanded : ''}`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {/* Connector line */}
            {index < electionTimeline.length - 1 && (
              <div className={styles.connector} style={{ background: `linear-gradient(${node.color}, ${electionTimeline[index + 1].color})` }} />
            )}

            {/* Node dot */}
            <div className={styles.nodeDot} style={{ background: node.color, boxShadow: `0 0 12px ${node.color}40` }}>
              <span className={styles.nodeIcon}>{node.icon}</span>
            </div>

            {/* Card */}
            <div
              className={styles.card}
              onClick={() => setExpandedId(expandedId === node.id ? null : node.id)}
              style={{ borderLeftColor: node.color }}
            >
              <div className={styles.cardHeader}>
                <span className={styles.phaseBadge} style={{ background: `${node.color}18`, color: node.color }}>
                  {node.phase}
                </span>
              </div>
              <h3 className={styles.cardTitle}>{node.title}</h3>
              <p className={styles.cardTitleHi}>{node.title_hi}</p>
              <p className={styles.cardDesc}>{node.description}</p>

              {expandedId === node.id && (
                <div className={styles.details}>
                  <ul>
                    {node.details.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                  <p className={styles.detailsHi}>{node.description_hi}</p>
                </div>
              )}

              <button className={styles.expandToggle}>
                {expandedId === node.id ? '▲ Less' : '▼ Details'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
