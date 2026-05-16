/**
 * Safely tracks events to GA4 (gtag) and Meta Pixel (fbq) if they exist.
 */
export const trackEvent = (eventName, params = {}) => {
  // 1. Google Analytics 4 (gtag)
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }

  // 2. Meta Pixel (fbq)
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    // Check if it's a standard event or custom
    const standardEvents = ['Contact', 'Lead', 'SubmitApplication', 'ViewContent'];
    if (standardEvents.includes(eventName)) {
      window.fbq('track', eventName, params);
    } else {
      window.fbq('trackCustom', eventName, params);
    }
  }
  
  // 3. Debug log (optional, only in dev)
  if (import.meta.env.DEV) {
    console.log(`[Analytics] Tracked: ${eventName}`, params);
  }
};
