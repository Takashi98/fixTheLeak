import { AlertCircle, Target, ShieldAlert, XCircle } from 'lucide-react';

export const leakReasons = [
  {
    title: "Weak Above The Fold",
    issue: "Visitors can't tell what you sell within 3 seconds.",
    cost: "90% bounce rate before scrolling.",
    fix: "Clear value prop and primary CTA above the fold.",
    icon: AlertCircle
  },
  {
    title: "Unclear Offer",
    issue: "Pricing, shipping, or guarantees are hidden.",
    cost: "High cart abandonment at shipping calculation.",
    fix: "Upfront pricing, obvious free shipping thresholds.",
    icon: Target
  },
  {
    title: "Low Trust",
    issue: "No reviews, social proof, or trust badges visible.",
    cost: "Cold traffic doesn't believe your claims.",
    fix: "Strategic placement of reviews and authority logos.",
    icon: ShieldAlert
  },
  {
    title: "Friction Before Checkout",
    issue: "Too many clicks to add to cart.",
    cost: "Lost momentum and dropped intent.",
    fix: "Sticky ATC buttons and streamlined funnels.",
    icon: XCircle
  }
];
