import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import styles from './Services.module.css';
import { services } from '../../data/services';
import { ChevronDown } from 'lucide-react';
import { Reveal } from '../../components/Reveal/Reveal';

export const Services = () => {
  const [expandedIndex, setExpandedIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleToggle = (index) => {
    if (!isMobile) return;
    setExpandedIndex(expandedIndex === index ? -1 : index);
  };

  return (
    <section className={`${styles.section}`} id="services">
      <div className={styles.container}>
        <Reveal className={styles.header}>
          <SectionHeader 
            eyebrow="SERVICES"
            title="Conversion-First Websites, Shopify Stores & Automation Systems" 
            subtitle="We don’t just make pages look better. We build digital systems that are clear, fast, easy to use, and ready for growth."
            centered 
          />
        </Reveal>

        <div className={styles.grid}>
          {services.map((service, index) => {
            const Icon = service.icon;
            const isExpanded = isMobile ? expandedIndex === index : true;
            
            return (
              <Reveal 
                key={index} 
                stagger={(index % 6) + 1}
                scale
                className={`${styles.card} ${isExpanded ? styles.expanded : ''} ${service.isPremium ? styles.premium : ''}`}
              >
                <div onClick={() => handleToggle(index)} style={{ cursor: isMobile ? 'pointer' : 'default' }}>
                  <div className={styles.cardHeader}>
                    <div className={styles.iconWrapper}>
                      <Icon size={24} strokeWidth={2} />
                    </div>
                    
                    <div className={styles.titleArea}>
                      <span className={styles.kicker}>{service.kicker}</span>
                      <h3 className={styles.cardTitle}>{service.title}</h3>
                      {isMobile && (
                        <span className={styles.mobileOutcome}>{service.outcome}</span>
                      )}
                    </div>

                    {isMobile && (
                      <ChevronDown 
                        className={`${styles.chevron} ${isExpanded ? styles.rotate : ''}`} 
                        size={20} 
                      />
                    )}
                  </div>
                  
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={isMobile ? { height: 0, opacity: 0 } : false}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className={styles.expandableContent}
                      >
                        <p className={styles.cardDescription}>{service.description}</p>
                        
                        <div className={styles.footer}>
                          {service.includes && <p className={styles.deliverables}>{service.includes}</p>}
                          <span className={styles.outcomeChip}>{service.outcome}</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Global Standards Row */}
        <Reveal className={styles.standardsRow} stagger={3}>
          <div className={styles.standardsInner}>
            <span className={styles.standardsLabel}>Every build includes:</span>
            <div className={styles.standardsList}>
              {[
                "Revenue Leak Diagnosis",
                "Conversion UX Structure",
                "Mobile Conversion Optimization",
                "Tracking-Ready Setup",
                "Handover & Improvement Support"
              ].map((item, i) => (
                <div key={i} className={styles.standardItem}>
                  <div className={styles.dot} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};



