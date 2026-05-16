import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';
import { siteMeta } from '../../data/siteMeta';
import { navLinks } from '../../data/navLinks';
import { services } from '../../data/services';
import { Reveal } from '../Reveal/Reveal';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* Brand Col */}
          <Reveal className={styles.brandCol} stagger={1}>
            <Link to="/" className={styles.logo}>
              <img src="/logo/fix.png" alt={siteMeta.brandName} className={styles.logoImage} loading="lazy" />
            </Link>
            <p className={styles.description}>
              We build and improve websites, stores, and landing pages that turn more visitors into revenue.
            </p>
          </Reveal>

          {/* Nav Col */}
          <Reveal className={styles.linkCol} stagger={2}>
            <h4 className={styles.colTitle}>Navigation</h4>
            <div className={styles.links}>
              {navLinks.map((link, idx) => (
                <Link key={idx} to={link.href} className={styles.footerLink}>
                  {link.label}
                </Link>
              ))}
            </div>
          </Reveal>

          {/* Services Col */}
          <Reveal className={styles.linkCol} stagger={3}>
            <h4 className={styles.colTitle}>Services</h4>
            <div className={styles.links}>
              {services.slice(0, 4).map((s, idx) => (
                <Link key={idx} to="/#services" className={styles.footerLink}>
                  {s.title}
                </Link>
              ))}
            </div>
          </Reveal>

          {/* Contact Col */}
          <Reveal className={styles.linkCol} stagger={4}>
            <h4 className={styles.colTitle}>Get In Touch</h4>
            <div className={styles.links}>
              <a href={`mailto:${siteMeta.contactEmail}`} className={styles.footerLink}>
                {siteMeta.contactEmail}
              </a>
              <span className={styles.footerInfo}>Available for projects</span>
            </div>
          </Reveal>
        </div>

        <Reveal className={styles.bottom} stagger={5}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} {siteMeta.brandName}. All rights reserved.
          </p>
          <div className={styles.legal}>
            <Link to="#" className={styles.legalLink}>Privacy Policy</Link>
            <Link to="#" className={styles.legalLink}>Terms of Service</Link>
          </div>
        </Reveal>
      </div>
    </footer>
  );
};
