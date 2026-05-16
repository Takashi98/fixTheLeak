import { 
  LayoutTemplate, 
  MonitorSmartphone, 
  ShoppingCart, 
  Network, 
  RefreshCcw, 
  Activity
} from 'lucide-react';

export const services = [
  { 
    kicker: 'BUSINESS & SERVICE BRANDS',
    title: 'Website Development', 
    description: 'High-authority business websites built to explain your offer, build trust, and drive clearer paths to action.',
    includes: 'Focus: Authority building, clear messaging, sales intent',
    outcome: 'Built for clarity',
    icon: MonitorSmartphone
  },
  { 
    kicker: 'E-COMMERCE & DTC',
    title: 'Shopify Store Development', 
    description: 'Shopify stores built for smoother shopping flows, cleaner product discovery, and higher mobile confidence.',
    includes: 'Focus: Smooth buying flow, mobile-first UX, conversion logic',
    outcome: 'Built for sales',
    icon: ShoppingCart
  },
  { 
    kicker: 'ADS & LEAD GEN',
    title: 'Landing Page Builds', 
    description: 'Single-objective pages built to maximize ad spend by removing friction and focusing on a single user action.',
    includes: 'Focus: Ad-spend efficiency, single-action flow, fast loading',
    outcome: 'Built for conversion',
    icon: LayoutTemplate
  },
  { 
    kicker: 'INTERNAL TOOLS & APPS',
    title: 'Business Logic Automation', 
    description: 'Custom dashboards, CRM tools, and workflow automations that reduce manual work, missed follow-ups, and operational leaks.',
    includes: 'Focus: Internal efficiency, automated logic, lead routing',
    outcome: 'Fixes internal leaks',
    icon: Network,
    isPremium: true
  },
  { 
    kicker: 'UX & PERFORMANCE',
    title: 'UX & Conversion Fixes', 
    description: 'We find and fix where users drop off, improve form completion rates, and clear the path to conversion.',
    includes: 'Focus: Fixing drop-offs, mobile-UX polish, trust sections',
    outcome: 'Built for usability',
    icon: RefreshCcw
  },
  { 
    kicker: 'DATA & ATTRIBUTION',
    title: 'Tracking & Integrations', 
    description: 'Know exactly where your revenue comes from with tracking that connects your ads to actual business results.',
    includes: 'Focus: Conversion tracking, CRM sync, revenue attribution',
    outcome: 'Built for growth',
    icon: Activity
  }
];



