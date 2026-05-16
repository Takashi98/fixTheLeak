import React from 'react';
import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import { Check, X } from 'lucide-react';
import styles from './Fit.module.css';

const goodFits = [
  "You want a serious website, store, or logic automation build",
  "You care about UX, speed, clarity, and conversions",
  "You want business thinking, not just pretty design",
  "You are ready to share clear requirements and feedback",
  "You want a clean long-term foundation"
];

const badFits = [
  "You only want the cheapest possible build",
  "You want everything done without clarity or inputs",
  "You only care about decoration, not business outcomes",
  "You expect complex logic automation in unrealistic timelines",
  "You are not ready to make decisions quickly"
];

import { Reveal } from '../../components/Reveal/Reveal';

export const Fit = () => {
  return (
    <section className={styles.section} id="fit">
      <div className={styles.container}>
        <Reveal>
          <SectionHeader 
            eyebrow="QUALIFICATION"
            title="Are We Made For Each Other?" 
            subtitle="We work best with founders and businesses that want useful, strategic, and performance-focused digital experiences."
            centered 
          />
        </Reveal>

        <div className={styles.grid}>
          {/* Good Fit */}
          <Reveal className={`${styles.card} ${styles.goodFit}`} scale stagger={1}>
            <div className={styles.label}>Good fit if</div>
            <ul className={styles.list}>
              {goodFits.map((item, i) => (
                <li key={i} className={styles.listItem}>
                  <Check size={18} className={styles.iconGood} strokeWidth={3} />
                  <span className={styles.text}>{item}</span>
                </li>
              ))}
            </ul>
            <p className={styles.endLine}>If that sounds like you, we can probably help.</p>
          </Reveal>

          {/* Bad Fit */}
          <Reveal className={`${styles.card} ${styles.badFit}`} scale stagger={2}>
            <div className={styles.label}>Not a fit if</div>
            <ul className={styles.list}>
              {badFits.map((item, i) => (
                <li key={i} className={styles.listItem}>
                  <X size={18} className={styles.iconBad} strokeWidth={3} />
                  <span className={styles.text}>{item}</span>
                </li>
              ))}
            </ul>
            <p className={styles.endLine}>If that sounds like you, we are probably not the right team.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

