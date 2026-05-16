import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, X } from 'lucide-react';
import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import styles from './Work.module.css';
import { projects } from '../../data/projects';
import { Reveal } from '../../components/Reveal/Reveal';

const DeviceMockup = ({ desktopImage, mobileImage, title }) => (
  <div className={styles.mockupContainer}>
    {/* Desktop Browser */}
    <div className={styles.desktopFrame}>
      <div className={styles.browserHeader}>
        <span /><span /><span />
      </div>
      <div className={styles.browserScreen}>
        <img src={desktopImage} alt={`${title} desktop`} className={styles.mockupImg} loading="lazy" />
      </div>
    </div>

    {/* iPhone 16 Pro */}
    {mobileImage && (
      <div className={styles.iphoneFrame}>
        <div className={styles.dynamicIsland} />
        <div className={styles.iphoneScreen}>
          <img src={mobileImage} alt={`${title} mobile`} className={styles.mockupImg} loading="lazy" />
        </div>
      </div>
    )}
  </div>
);

export const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const mainProject = projects.find(p => p.isMain) || projects[0];
  const snapshots = projects.filter(p => p.isSnapshot);

  // Handle Escape key
  React.useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const openModal = (e, project) => {
    e.preventDefault();
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <section className={styles.workSection} id="work">
      <div className={styles.container}>
        <Reveal>
          <SectionHeader 
            eyebrow="PORTFOLIO"
            title="Selected Store Builds" 
            subtitle="Selected Shopify projects showing how we approach storefront UX, product presentation, mobile experience, and conversion-focused design."
            centered 
            className={styles.sectionHeader}
          />
        </Reveal>

        {/* Featured Card */}
        <Reveal className={styles.featuredShowcase} scale>
          <div className={styles.featuredCard}>
            <div className={styles.featuredVisual}>
              <img src={mainProject.coverImage} alt={mainProject.title} className={styles.coverImg} />
              <div className={styles.visualOverlay} />
            </div>

            <div className={styles.featuredContent}>
              <div className={styles.contentHeader}>
                <span className={styles.featuredLabel}>{mainProject.type}</span>
                <h3 className={styles.projectTitle}>{mainProject.title}</h3>
              </div>
              
              <div className={styles.projectBrief}>
                <p className={styles.improvedText}>{mainProject.description}</p>
                <div className={styles.keyAreasBlock}>
                  <span className={styles.label}>Key areas:</span>
                  <div className={styles.keyAreasGrid}>
                    {mainProject.keyAreas.slice(0, 4).map((area, i) => (
                      <div key={i} className={styles.areaItem}>
                        <Check size={14} className={styles.checkIcon} />
                        <span>{area}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <button 
                onClick={(e) => openModal(e, mainProject)} 
                className={styles.ctaBtn}
              >
                View Project <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Supporting Grid */}
        <div className={styles.supportingGrid}>
          {snapshots.map((project, idx) => (
            <Reveal key={project.title} stagger={idx + 1} scale className={styles.projectCard}>
              <div className={styles.cardVisual}>
                <img src={project.coverImage} alt={project.title} className={styles.cardCoverImg} />
                <div className={styles.cardVisualOverlay} />
              </div>

              <div className={styles.cardContent}>
                <div className={styles.cardHeader}>
                  <span className={styles.cardType}>{project.type}</span>
                  <h4 className={styles.cardTitle}>{project.title}</h4>
                </div>
                <p className={styles.cardDesc}>{project.description}</p>
                
                <div className={styles.cardFooter}>
                  <button 
                    onClick={(e) => openModal(e, project)} 
                    className={styles.viewProjectBtn}
                  >
                    View Project <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className={styles.modalOverlay} onClick={closeModal}>
            <motion.div 
              className={styles.modalContent}
              onClick={e => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <button className={styles.closeBtn} onClick={closeModal} aria-label="Close">
                <X size={24} />
              </button>

              <div className={styles.modalBody}>
                {/* Header for Mobile (First on mobile) */}
                <div className={styles.mobileHeader}>
                  <span className={styles.modalType}>{selectedProject.type}</span>
                  <h3 className={styles.modalTitle}>{selectedProject.title}</h3>
                </div>

                <div className={styles.modalVisual}>
                  <DeviceMockup 
                    desktopImage={selectedProject.desktopImages[0]}
                    mobileImage={selectedProject.mobileImages[0]}
                    title={selectedProject.title}
                  />
                </div>

                <div className={styles.modalInfo}>
                  {/* Header for Desktop */}
                  <div className={styles.desktopHeader}>
                    <span className={styles.modalType}>{selectedProject.type}</span>
                    <h3 className={styles.modalTitle}>{selectedProject.title}</h3>
                  </div>

                  <div className={styles.modalSection}>
                    <h4 className={styles.modalLabel}>Project Overview</h4>
                    <p className={styles.modalDescription}>{selectedProject.overview}</p>
                  </div>

                  <div className={styles.modalGrid}>
                    <div className={styles.modalSection}>
                      <h4 className={styles.modalLabel}>UX Decisions</h4>
                      <div className={styles.modalKeyAreas}>
                        {selectedProject.uxDecisions.map((decision, i) => (
                          <div key={i} className={styles.modalAreaItem}>
                            <div className={styles.bullet} />
                            <span>{decision}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className={styles.modalSection}>
                      <h4 className={styles.modalLabel}>Key Focus Points</h4>
                      <div className={styles.modalKeyAreas}>
                        {selectedProject.keyAreas.map((area, i) => (
                          <div key={i} className={styles.modalAreaItem}>
                            <Check size={16} className={styles.modalCheck} />
                            <span>{area}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className={styles.modalSection}>
                    <h4 className={styles.modalLabel}>Project Scope</h4>
                    <div className={styles.scopeTags}>
                      {selectedProject.scopeTags.map((tag, i) => (
                        <span key={i} className={styles.scopeTag}>{tag}</span>
                      ))}
                    </div>
                  </div>

                  <div className={styles.modalFooter}>
                    <div className={styles.modalMeta}>
                      <span className={styles.modalLabel}>Platform</span>
                      <span className={styles.modalValue}>{selectedProject.tag}</span>
                    </div>
                    <button onClick={closeModal} className={styles.modalCloseLink}>
                      Return to Showcase
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
