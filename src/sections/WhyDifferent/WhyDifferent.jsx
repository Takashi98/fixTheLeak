import React from 'react';
import styles from './WhyDifferent.module.css';
import { Button } from '../../components/Button/Button';
import { Check } from 'lucide-react';
import { Reveal } from '../../components/Reveal/Reveal';
import { useSmoothScroll } from '../../components/SmoothScroll/SmoothScroll';

export const WhyDifferent = () => {
  const lenis = useSmoothScroll();

  const scrollToForm = () => {
    if (lenis) {
      const element = document.getElementById('audit-form');
      if (element) {
        lenis.scrollTo(element, { offset: -90, duration: 1.2 });
      }
    } else {
      document.getElementById('audit-form')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const benefits = [
    "Conversion-first structure",
    "Mobile-first user experience",
    "Tracking-ready implementation",
    "Business logic before visual design"
  ];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Left Column: Big Headline */}
          <div className={styles.leftCol}>
            <Reveal>
              <span className={styles.eyebrow}>WHY FIXTHELEAK</span>
              <h2 className={styles.title}>
                Built by marketers who understand development — not developers who ignore business outcomes.
              </h2>
            </Reveal>
          </div>

          {/* Right Column: Narrative & Benefits */}
          <div className={styles.rightCol}>
            <Reveal stagger={1}>
              <p className={styles.description}>
                Most websites are built like design projects. But your website is part of your sales system. 
                It has to explain the offer, build trust, handle objections, load fast, track actions, and push users toward the next step.
              </p>
            </Reveal>

            <Reveal stagger={2}>
              <div className={styles.benefitsList}>
                {benefits.map((benefit, idx) => (
                  <div key={idx} className={styles.benefitRow}>
                    <Check size={18} className={styles.checkIcon} strokeWidth={3} />
                    <span className={styles.benefitText}>{benefit}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal stagger={3}>
              <div className={styles.actionArea}>
                <Button 
                  size="lg" 
                  onClick={scrollToForm}
                  className={styles.ctaBtn}
                >
                  Get a Free Project Review
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
