import React from 'react';
import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import styles from './Features.module.css';
import { features } from '../../data/features';
import { Reveal } from '../../components/Reveal/Reveal';

export const Features = () => {
  return (
    <section className={styles.section} id="included">
      <div className={styles.container}>
        <Reveal>
          <SectionHeader 
            eyebrow="INCLUDED"
            title="What Every Project Includes" 
            subtitle="Every website, store, and logic automation project we build includes the strategic foundation and technical quality needed to perform."
            centered 
            className={styles.headerOverride}
          />
        </Reveal>
        
        <div className={styles.grid}>
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={idx} stagger={(idx % 6) + 1} scale className={styles.card}>
                <div className={styles.iconWrapper}>
                  <Icon size={22} strokeWidth={2.5} />
                </div>
                <h4 className={styles.cardTitle}>{item.title}</h4>
                <p className={styles.cardDesc}>{item.desc}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

