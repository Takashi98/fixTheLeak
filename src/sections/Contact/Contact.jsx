import React, { useState } from 'react';
import styles from './Contact.module.css';
import { Button } from '../../components/Button/Button';
import { Reveal } from '../../components/Reveal/Reveal';
import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import { trackEvent } from '../../utils/analytics';

export const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [loadTime] = useState(Date.now());

  const handleSubmit = async (e) => {
    e.preventDefault();
    trackEvent('project_review_form_submit');
    setLoading(true);
    setError(null);

    const formData = new FormData(e.target);
    
    // 1. Honeypot check
    const honeypot = formData.get('companyWebsiteConfirm');
    
    // 2. Time check (minimum 3 seconds)
    const timeElapsed = Date.now() - loadTime;

    if (honeypot || timeElapsed < 3000) {
      // Silently block spam by pretending it succeeded
      console.log("Spam detected and blocked silently.");
      setTimeout(() => {
        setSubmitted(true);
        setLoading(false);
      }, 1000);
      return;
    }

    const webhookUrl = import.meta.env.VITE_AUDIT_WEBHOOK_URL;

    if (!webhookUrl) {
      console.warn("DEV WARNING: VITE_AUDIT_WEBHOOK_URL environment variable is missing. Form submission will fail.");
    }

    const payload = {
      name: formData.get('name'),
      contact: formData.get('contact'),
      projectLink: formData.get('url'),
      projectType: formData.get('projectNeed'),
      biggestProblem: formData.get('problem'),
      submittedAt: new Date().toISOString(),
      pageUrl: window.location.href,
      userAgent: navigator.userAgent
    };

    try {
      if (!webhookUrl) {
        throw new Error('Webhook URL is not configured');
      }

      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      
      trackEvent('project_review_form_success');
      setSubmitted(true);
    } catch (err) {
      console.error("Submission error:", err);
      setError("Something went wrong. Please try again or contact us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={styles.contact} id="audit-form">
      <div className="container">
        <Reveal>
          <SectionHeader 
            eyebrow="GET STARTED"
            title="Get a free project review"
            subtitle="Tell us what you are building or fixing. We’ll review it and send back a clear next-step recommendation."
            centered
          />
        </Reveal>

        <div className={styles.formContainer}>
          <Reveal className={styles.formCard} scale>
            {submitted ? (
              <div className={styles.success}>
                <div className={styles.successIcon}>✓</div>
                <h3 className={styles.successTitle}>Request received — we’ll review your project.</h3>
                <p className={styles.successMessage}>
                  We’ll check your website, store, or project and share 3 specific leaks affecting clarity, trust, or conversions. If useful, we’ll send it as a short Loom-style walkthrough or written audit.
                </p>
                <span className={styles.successNote}>We’ll get back to you soon.</span>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.inputGrid}>
                  {/* Honeypot field — hidden from users */}
                  <div className={styles.hpField} aria-hidden="true">
                    <input type="text" name="companyWebsiteConfirm" tabIndex="-1" autoComplete="off" />
                  </div>
                  
                  <div className={styles.inputGroup}>
                    <label>Name</label>
                    <input type="text" name="name" placeholder="Full Name" required />
                  </div>
                  <div className={styles.inputGroup}>
                    <label>Email or WhatsApp</label>
                    <input type="text" name="contact" placeholder="Email or phone number" required />
                  </div>
                  <div className={styles.inputGroup}>
                    <label>Website / Project Link</label>
                    <input type="text" name="url" placeholder="https://yourwebsite.com" />
                  </div>
                  <div className={styles.inputGroup}>
                    <label>What do you need?</label>
                    <select name="projectNeed" required>
                      <option value="">Select an option</option>
                      <option value="Website Development">Website Development</option>
                      <option value="Shopify Store Development">Shopify Store Development</option>
                      <option value="Landing Page">Landing Page</option>
                      <option value="Logic Automation">Logic Automation</option>
                      <option value="UX/CRO Improvements">UX/CRO Improvements</option>
                      <option value="Not Sure Yet">Not Sure Yet</option>
                    </select>
                  </div>
                </div>

                <div className={styles.inputGroup}>
                  <label>What is the biggest problem right now?</label>
                  <textarea name="problem" rows="3" placeholder="Tell us what is leaking, broken, or needs building..." required></textarea>
                </div>
                
                <Button size="lg" className={styles.submitBtn} type="submit" disabled={loading}>
                  {loading ? 'Processing...' : 'Get My Free Project Review'}
                </Button>

                {error && (
                  <div className={styles.errorMessage}>
                    {error}
                  </div>
                )}
                
                <div className={styles.auditPromise}>
                  <p className={styles.promiseMain}>
                    We’ll review your website, store, or project and share 3 specific leaks that are hurting clarity, trust, or conversions.
                  </p>
                  <p className={styles.promiseSub}>
                    Usually shared as a short Loom-style walkthrough or written audit.
                  </p>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
};
