import React from 'react';
import styles from './Hero.module.css';
import { Button } from '../../components/Button/Button';
import { ShieldCheck, Zap, SearchCheck, CheckCircle2, AlertCircle, ArrowUpRight } from 'lucide-react';
import { Reveal } from '../../components/Reveal/Reveal';
import { useSmoothScroll } from '../../components/SmoothScroll/SmoothScroll';

import { trackEvent } from '../../utils/analytics';

export const Hero = () => {
  const lenis = useSmoothScroll();

  const scrollToForm = () => {
    trackEvent('cta_project_review_click', { location: 'hero' });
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
    <section className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        {/* Left Column: Content (52-56%) */}
        <div className={styles.content}>
          <Reveal stagger={1} immediate>
            <h1 className={styles.title}>
              Your Website Is <br />
              <span className={styles.leakText}>Leaking Revenue.</span>
            </h1>
          </Reveal>
          
          <Reveal stagger={2} immediate>
            <p className={styles.description}>
              We find where users drop, rebuild the experience, and turn your website, Shopify store, or logic automation into a clearer path to action — fixing missed follow-ups and operational leaks.
            </p>
          </Reveal>

          <Reveal stagger={3} immediate>
            <div className={styles.pills}>
              <div className={styles.pill}>Website Development</div>
              <div className={styles.pill}>Shopify Stores</div>
              <div className={styles.pill}>Logic Automation</div>
              <div className={styles.pill}>UX & Conversion</div>
              <div className={styles.pill}>Tracking Ready</div>
            </div>
          </Reveal>

          <Reveal stagger={5} immediate>
            <div className={styles.actions}>
              <Button size="lg" className={styles.primaryBtn} onClick={scrollToForm}>
                Get a Free Project Review
              </Button>
              <Button 
                size="lg" 
                variant="secondary" 
                className={styles.secondaryBtn}
                onClick={() => {
                  trackEvent('cta_recent_work_click', { location: 'hero' });
                  if (lenis) {
                    const element = document.getElementById('work');
                    if (element) lenis.scrollTo(element, { offset: -90, duration: 1.2 });
                  } else {
                    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                See Recent Work
              </Button>
            </div>
          </Reveal>

          <Reveal stagger={6} immediate>
            <div className={styles.trustRow}>
              <div className={styles.trustItem}>
                <div className={styles.trustIconWrap}>
                  <ShieldCheck size={20} />
                </div>
                <div className={styles.trustText}>
                  <strong>No Obligation</strong>
                  <span>100% Free Review</span>
                </div>
              </div>
              <div className={styles.trustItem}>
                <div className={styles.trustIconWrap}>
                  <Zap size={20} />
                </div>
                <div className={styles.trustText}>
                  <strong>Quick Response</strong>
                  <span>Within 15 Min</span>
                </div>
              </div>
              <div className={styles.trustItem}>
                <div className={styles.trustIconWrap}>
                  <SearchCheck size={20} />
                </div>
                <div className={styles.trustText}>
                  <strong>Built With Strategy</strong>
                  <span>Not Just Design</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right Column: Visual (40-44%) */}
        <div className={styles.visualCol}>
          <Reveal className={styles.visualWrapper} scale immediate stagger={3}>
            {/* Before Browser */}
            <div className={styles.browserBefore}>
              <div className={styles.browserHeader}>
                <div className={styles.dots}><span /><span /><span /></div>
                <div className={styles.urlBar}>yourwebsite.com</div>
              </div>
              <div className={styles.browserContent}>
                <div className={styles.placeholderLines}>
                  <div className={styles.lineLong} />
                  <div className={styles.lineShort} />
                  <div className={styles.leakMarker}>
                    <AlertCircle size={14} />
                    <span>Unclear Offer</span>
                  </div>
                  <div className={styles.btnPlaceholder}>Buy Now</div>
                  <div className={styles.leakMarkerBottom}>
                    <AlertCircle size={14} />
                    <span>Weak Trust</span>
                  </div>
                </div>
                <div className={styles.statusLabel}>BEFORE</div>
              </div>
            </div>

            {/* After Browser */}
            <div className={styles.browserAfter}>
              <div className={styles.browserHeader}>
                <div className={styles.dots}><span /><span /><span /></div>
                <div className={styles.urlBar}>fixtheleak.com</div>
              </div>
              <div className={styles.browserContent}>
                <div className={styles.refinedContent}>
                  <div className={styles.activeLine} />
                  <div className={styles.activeLineShort} />
                  <div className={styles.successMarker}>
                    <CheckCircle2 size={14} />
                    <span>Clarity</span>
                  </div>
                  <div className={styles.activeBtn}>Get Started</div>
                  <div className={styles.trustBlocks}>
                    <div className={styles.trustBlock} />
                    <div className={styles.trustBlock} />
                  </div>
                </div>
                <div className={styles.statusLabelAfter}>AFTER</div>
              </div>
              
              {/* Floating Labels */}
              <div className={`${styles.floatTag} ${styles.tagClarity}`}>
                <Zap size={12} /> Clarity
              </div>
              <div className={`${styles.floatTag} ${styles.tagTrust}`}>
                <ShieldCheck size={12} /> Trust
              </div>
              <div className={`${styles.floatTag} ${styles.tagFlow}`}>
                <ArrowUpRight size={12} /> CTA Flow
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
