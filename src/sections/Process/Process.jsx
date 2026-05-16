import React from 'react';
import styles from './Process.module.css';
import { processSteps } from '../../data/processSteps';
import { 
  Search, 
  BarChart3, 
  LayoutTemplate, 
  Zap, 
  LineChart 
} from 'lucide-react';
import { Reveal } from '../../components/Reveal/Reveal';

const icons = [Search, BarChart3, LayoutTemplate, Zap, LineChart];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
  }
};


export const Process = () => {
  return (
    <section className={styles.process} id="process">
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Left Column — Sticky-ish Text */}
          <div className={styles.leftCol}>
            <Reveal>
              <span className={styles.eyebrow}>PROCESS</span>
              <h2 className={styles.title}>How We Build & Improve</h2>
              <p className={styles.subtitle}>
                Every project starts with clarity first — then design, development, tracking, and improvement.
              </p>
              
              <div className={styles.methodStatement}>
                <p>We focus on business outcomes first, then build the website, store, or logic automation system that achieves them clearly.</p>
              </div>
            </Reveal>
          </div>

          {/* Right Column — Timeline Cards */}
          <div className={styles.rightCol}>
            {/* Visual connector line */}
            <div className={styles.connectorLine} />

            {processSteps.map((step, idx) => {
              const Icon = icons[idx];
              return (
                <Reveal key={idx} stagger={(idx % 5) + 1} scale>
                  <div className={styles.stepCard}>
                    <div className={styles.stepHeader}>
                      <div className={styles.stepBadge}>
                        {step.num}
                      </div>
                      <div className={styles.iconBox}>
                        <Icon size={22} strokeWidth={2} />
                      </div>
                    </div>
                    
                    <div className={styles.cardContent}>
                      <h3 className={styles.stepTitle}>{step.title}</h3>
                      <p className={styles.stepDescription}>{step.desc}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

