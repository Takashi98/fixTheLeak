import React from 'react';
import styles from './SectionHeader.module.css';

export const SectionHeader = ({ 
  eyebrow, 
  title, 
  subtitle, 
  centered = false, 
  light = false,
  className = '' 
}) => {
  return (
    <div className={`${styles.header} ${centered ? styles.centered : ''} ${light ? styles.light : ''} ${className}`}>
      {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
      {title && <h2 className={styles.title}>{title}</h2>}
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  );
};
