import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Image as ImageIcon } from 'lucide-react';
import styles from './ProjectCard.module.css';

export const ProjectCard = ({ 
  title, 
  description, 
  images, 
  projectType, 
  slug, 
  problem,
  improvements = [],
  builtFor,
  chips = [],
  layout = 'grid' 
}) => {
  const [imgError, setImgError] = useState(false);
  const isFeatured = layout === 'featured';
  const displayImage = images?.desktopHome || images?.desktopProduct;

  return (
    <div className={`${styles.card} ${isFeatured ? styles.featured : styles.gridCard}`}>
      <div className={styles.imageWrapper}>
        <div className={styles.browserMockup}>
          <div className={styles.mockupHeader}>
            <span /> <span /> <span />
          </div>
          
          {!imgError && displayImage ? (
            <img 
              src={displayImage} 
              alt={title} 
              className={styles.image} 
              onError={() => setImgError(true)}
            />
          ) : (
            <div className={styles.imagePlaceholder}>
              <ImageIcon size={32} className={styles.placeholderIcon} />
              <span className={styles.placeholderLabel}>Project preview</span>
            </div>
          )}
        </div>
      </div>
      
      <div className={styles.content}>
        <div className={styles.header}>
          <span className={styles.tag}>{isFeatured ? "FEATURED LEAK FIX" : projectType}</span>
        </div>
        
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>

        {isFeatured && (
          <div className={styles.featuredStrategic}>
            {problem && (
              <div className={styles.strategicBlock}>
                <p className={styles.strategicLabel}>Problem:</p>
                <p className={styles.strategicText}>{problem}</p>
              </div>
            )}
            
            {improvements.length > 0 && (
              <div className={styles.strategicBlock}>
                <p className={styles.strategicLabel}>What we improved:</p>
                <ul className={styles.improvementsList}>
                  {improvements.map((item, idx) => (
                    <li key={idx} className={styles.improvementItem}>
                      <Check size={14} className={styles.checkIcon} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {builtFor && (
              <div className={styles.strategicBlock}>
                <p className={styles.strategicLabel}>Built for:</p>
                <p className={styles.strategicText}>{builtFor}</p>
              </div>
            )}
          </div>
        )}

        {!isFeatured && chips.length > 0 && (
          <div className={styles.tagsArea}>
            {chips.map((tag, idx) => (
              <span key={idx} className={styles.miniTag}>{tag}</span>
            ))}
          </div>
        )}
        
        <Link to={`/case-studies/${slug}`} className={styles.link}>
          {isFeatured ? "View Case Study" : "View Work"} <ArrowRight size={16} className={styles.arrow} />
        </Link>
      </div>
    </div>
  );
};



