import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../../components/Button/Button';
import { projects } from '../../data/projects';
import { CheckCircle2, ChevronLeft, Layout, Smartphone, ShoppingBag, ShieldCheck } from 'lucide-react';
import styles from './CaseStudyPage.module.css';

export const CaseStudyPage = () => {
  const { slug } = useParams();
  
  // For now, we only have content for SideWalk
  const project = projects.find(p => p.slug === slug) || projects[0];

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <Link to="/" className={styles.backLink}>
            <ChevronLeft size={20} /> Back to Home
          </Link>
          <div className={styles.heroContent}>
            <div className={styles.meta}>
              <span className={styles.badge}>{project.category}</span>
              <span className={styles.dot}></span>
              <span className={styles.industry}>{project.industry}</span>
            </div>
            <h1 className={styles.title}>{project.title}</h1>
            <p className={styles.subtitle}>
              Premium Shopify storefront built for product discovery and mobile-first browsing.
            </p>
          </div>
        </div>
      </section>

      {/* Project Specs */}
      <section className={styles.specs}>
        <div className="container">
          <div className={styles.specsGrid}>
            <div className={styles.specItem}>
              <span className={styles.specLabel}>Platform</span>
              <span className={styles.specValue}>{project.platform}</span>
            </div>
            <div className={styles.specItem}>
              <span className={styles.specLabel}>Industry</span>
              <span className={styles.specValue}>{project.industry}</span>
            </div>
            <div className={styles.specItem}>
              <span className={styles.specLabel}>Status</span>
              <span className={styles.specValue}>Showcase / Live</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className={styles.mainContent}>
        <div className="container">
          <div className={styles.contentGrid}>
            <div className={styles.textColumn}>
              <div className={styles.section}>
                <h2>Project Overview</h2>
                <p>
                  SideWalk needed a warm, premium ecommerce experience that could communicate product quality, guide users through best-sellers, and make mobile product discovery smoother. 
                </p>
              </div>

              <div className={styles.section}>
                <h2>The Problem</h2>
                <p>
                  The previous storefront lacked a clear narrative. High-quality products were buried under a generic template that didn't inspire trust or guide the customer journey effectively, especially on mobile devices where most of their traffic originated.
                </p>
              </div>

              <div className={styles.section}>
                <h2>What We Built</h2>
                <ul className={styles.checkList}>
                  <li>
                    <CheckCircle2 size={20} className={styles.checkIcon} />
                    <span>Conversion-focused homepage flow</span>
                  </li>
                  <li>
                    <CheckCircle2 size={20} className={styles.checkIcon} />
                    <span>Premium product storytelling blocks</span>
                  </li>
                  <li>
                    <CheckCircle2 size={20} className={styles.checkIcon} />
                    <span>Optimized collection & product discovery</span>
                  </li>
                  <li>
                    <CheckCircle2 size={20} className={styles.checkIcon} />
                    <span>Mobile-first product page (PDP) experience</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className={styles.visualColumn}>
              <div className={styles.imageCard}>
                <img src={project.images.desktopHome} alt="Desktop Homepage" className={styles.mainImg} />
                <span className={styles.imgLabel}>Desktop Homepage Layout</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Screens Section */}
      <section className={styles.keyScreens}>
        <div className="container">
          <div className={styles.screensHeader}>
            <h2>Key Screens & UX Focus</h2>
            <p>Designed with a focus on visual hierarchy and reduced cognitive load.</p>
          </div>
          <div className={styles.screensGrid}>
            <div className={styles.screenCard}>
              <div className={styles.phoneFrame}>
                <img src={project.images.mobileProduct} alt="Mobile PDP" />
              </div>
              <div className={styles.screenMeta}>
                <h3>Mobile-first PDP</h3>
                <p>Sticky 'Add to Cart', clear pricing, and high-impact product imagery.</p>
              </div>
            </div>
            <div className={styles.outcomesGrid}>
              <div className={styles.outcomeCard}>
                <Layout size={32} className={styles.outcomeIcon} />
                <h4>Premium Homepage Flow</h4>
                <p>Sequential storytelling that leads from brand value to products.</p>
              </div>
              <div className={styles.outcomeCard}>
                <Smartphone size={32} className={styles.outcomeIcon} />
                <h4>Mobile Discovery</h4>
                <p>Thumb-friendly navigation and gesture-optimized product grids.</p>
              </div>
              <div className={styles.outcomeCard}>
                <ShoppingBag size={32} className={styles.outcomeIcon} />
                <h4>Stronger Discovery</h4>
                <p>Filtering and search optimized for FMCG inventory.</p>
              </div>
              <div className={styles.outcomeCard}>
                <ShieldCheck size={32} className={styles.outcomeIcon} />
                <h4>Trust-led Store UX</h4>
                <p>Integrated social proof and clear shipping expectations.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Outcome Section */}
      <section className={styles.outcome}>
        <div className="container">
          <div className={styles.outcomeBox}>
            <h2>The Result</h2>
            <p>
              The new SideWalk Coffee Store is more than just a shop; it's a digital brand experience. By focusing on mobile product discovery and trust cues, we transformed a basic storefront into a premium ecommerce destination.
            </p>
            <div className={styles.resultLabels}>
              <span className={styles.resultLabel}>Clearer Discovery</span>
              <span className={styles.resultLabel}>Stronger Storytelling</span>
              <span className={styles.resultLabel}>Mobile-first UX</span>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className={styles.finalCta}>
        <div className="container">
          <div className={styles.ctaCard}>
            <h3>Ready to fix your website’s revenue leaks?</h3>
            <p>Get a free review of your website, landing page, or ecommerce experience and identify your biggest conversion opportunities.</p>
            <Button 
              size="large" 
              onClick={() => window.location.href = '/#audit-form'}
              className={styles.ctaButton}
            >
              Get A Free Project Review
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
