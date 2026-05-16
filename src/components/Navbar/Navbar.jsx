import React, { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '../Button/Button';
import styles from './Navbar.module.css';

import { navLinks } from '../../data/navLinks';
import { siteMeta } from '../../data/siteMeta';

import { useSmoothScroll } from '../SmoothScroll/SmoothScroll';

import { trackEvent } from '../../utils/analytics';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const lenis = useSmoothScroll();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
  }, [mobileMenuOpen]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') setMobileMenuOpen(false);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) window.addEventListener('keydown', handleKeyDown);
    else window.removeEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen, handleKeyDown]);

  const handleCtaClick = () => {
    trackEvent('cta_project_review_click', { location: 'navbar' });
    if (location.pathname === '/' && lenis) {
      const element = document.getElementById('audit-form');
      if (element) {
        lenis.scrollTo(element, { offset: -90, duration: 1.2 });
      }
    } else if (location.pathname === '/') {
      document.getElementById('audit-form')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/#audit-form';
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
        <div className={`container-lg ${styles.navbarInner}`}>
          <Link to="/" className={styles.logo}>
            <img src="/logo/fix.png" alt={siteMeta.brandName} className={styles.logoImage} />
          </Link>
          
          <div className={styles.desktopNav}>
            {navLinks.map((link, idx) => (
              <Link 
                key={idx} 
                to={link.href}
                className={`${styles.navLink} ${location.hash === link.href.replace('/', '') ? styles.active : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className={styles.actions}>
            <Button size="sm" className={styles.ctaBtn} onClick={handleCtaClick}>
              Get A Free Project Review
            </Button>
            
            <button 
              className={`${styles.mobileMenuBtn} ${mobileMenuOpen ? styles.menuOpen : ''}`} 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle menu"
            >
              <div className={styles.hamburger}>
                <span className={styles.bar}></span>
                <span className={styles.bar}></span>
                <span className={styles.bar}></span>
              </div>
            </button>
          </div>
        </div>
      </nav>

      <div className={`${styles.drawer} ${mobileMenuOpen ? styles.drawerOpen : ''}`} role="dialog">
        <div className={styles.drawerContent}>
          <div className={styles.drawerLinks}>
            {navLinks.map((link, idx) => (
              <Link 
                key={idx} 
                to={link.href} 
                className={`${styles.drawerLink} ${location.hash === link.href.replace('/', '') ? styles.activeLink : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className={styles.drawerFooter}>
            <Button size="lg" className={styles.drawerCta} onClick={handleCtaClick}>
              Get A Free Project Review
            </Button>
          </div>
        </div>
      </div>

      <div 
        className={`${styles.drawerOverlay} ${mobileMenuOpen ? styles.overlayVisible : ''}`}
        onClick={() => setMobileMenuOpen(false)}
      />
    </>
  );
};
