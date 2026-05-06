'use client';
import { guides } from '@/content/guides';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useState } from 'react';
import styles from './page.module.css';

export default function GuideDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const guide = guides.find(g => g.slug === slug);
  const [currentStep, setCurrentStep] = useState(0);

  if (!guide) {
    return (
      <div className={styles.container}>
        <div className={styles.notFound}>
          <h2>Guide not found</h2>
          <Link href="/guides" className="btn btn-primary">← Back to Guides</Link>
        </div>
      </div>
    );
  }

  function handleShare() {
    const step = guide!.steps[currentStep];
    const text = `📋 ${guide!.title}\n\nStep ${currentStep + 1}: ${step.title}\n${step.content}\n\n🇮🇳 Chunav Mitra AI — Har Vote Maayne Rakhta Hai`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  }

  return (
    <div className={styles.container}>
      <Link href="/guides" className={styles.backLink}>← Back to Guides</Link>

      <div className={styles.header}>
        <span className={styles.icon}>{guide.icon}</span>
        <h1 className={styles.title}>{guide.title}</h1>
        <p className={styles.titleHi}>{guide.title_hi}</p>
      </div>

      {/* Progress */}
      <div className={styles.progress}>
        {guide.steps.map((_, i) => (
          <button
            key={i}
            className={`${styles.progressDot} ${i === currentStep ? styles.progressActive : ''} ${i < currentStep ? styles.progressDone : ''}`}
            onClick={() => setCurrentStep(i)}
            aria-label={`Step ${i + 1}`}
          />
        ))}
        <span className={styles.progressLabel}>Step {currentStep + 1} of {guide.steps.length}</span>
      </div>

      {/* Step Card */}
      <div className={styles.stepCard} key={currentStep}>
        <div className={styles.stepNumber}>Step {currentStep + 1}</div>
        <h2 className={styles.stepTitle}>{guide.steps[currentStep].title}</h2>
        <p className={styles.stepTitleHi}>{guide.steps[currentStep].title_hi}</p>
        <div className={styles.stepContent}>
          <p>{guide.steps[currentStep].content}</p>
        </div>
        <div className={styles.stepContentHi}>
          <p>{guide.steps[currentStep].content_hi}</p>
        </div>
      </div>

      {/* Navigation */}
      <div className={styles.navButtons}>
        <button
          className="btn btn-outline"
          onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
          disabled={currentStep === 0}
        >
          ← Previous
        </button>
        <button className="btn btn-ghost" onClick={handleShare}>
          📤 Share
        </button>
        {currentStep < guide.steps.length - 1 ? (
          <button
            className="btn btn-primary"
            onClick={() => setCurrentStep(currentStep + 1)}
          >
            Next →
          </button>
        ) : (
          <Link href="/guides" className="btn btn-secondary">
            ✓ Done
          </Link>
        )}
      </div>
    </div>
  );
}
