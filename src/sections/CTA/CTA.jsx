import React from 'react';
import { Button } from '../../components/Button/Button';
import { siteMeta } from '../../data/siteMeta';
import styles from './CTA.module.css';
import { Reveal } from '../../components/Reveal/Reveal';
import { useSmoothScroll } from '../../components/SmoothScroll/SmoothScroll';
import { trackEvent } from '../../utils/analytics';

export const CTA = () => {
  const lenis = useSmoothScroll();

  const scrollToForm = () => {
    trackEvent('cta_project_review_click', { location: 'footer_cta' });
    if (lenis) {
      const element = document.getElementById('audit-form');
      if (element) {
        lenis.scrollTo(element, { offset: -90, duration: 1.2 });
      }
    } else {
      document.getElementById('audit-form')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className={`section section-dark ${styles.cta}`}>
      <div className="container">
        <Reveal className={styles.content} scale>
          <span className={styles.eyebrow}>READY TO START?</span>
          <h2 className={styles.title}>
            Your website, store, or business software should work harder for your business.
          </h2>
          <p className={styles.subtitle}>
            If your digital experience looks good but doesn’t create enough action, clarity, or trust — we’ll show you what needs to change.
          </p>

          <div className={styles.actions}>
            <Button 
              size="lg" 
              variant="primaryOnDark"
              onClick={scrollToForm}
              className={styles.ctaBtn}
            >
              Get a Free Project Review
            </Button>
            <div className={styles.servicePillList}>
              Websites • Shopify Stores • Landing Pages • Logic Automation
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
