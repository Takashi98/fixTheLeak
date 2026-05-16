import React from 'react';
import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import styles from './Industries.module.css';
import { 
  Globe, ShoppingBag, Layout, LineChart,
  CheckCircle2
} from 'lucide-react';
import { Reveal } from '../../components/Reveal/Reveal';

const techGroups = [
  {
    category: "Websites",
    icon: Globe,
    items: ["React", "Next.js", "WordPress", "Framer"]
  },
  {
    category: "Shopify",
    icon: ShoppingBag,
    items: ["Shopify", "Liquid", "Custom Sections", "Theme Development"]
  },
  {
    category: "Logic Automation",
    icon: Layout,
    items: ["Node.js", "Express", "Lead Systems", "CRM Tools", "Workflow Automation", "Admin Panels"]
  },
  {
    category: "Tracking & Growth",
    icon: LineChart,
    items: ["GTM", "Meta Pixel", "CAPI", "Analytics", "CRM Integrations", "WhatsApp/API Integrations"]
  }
];

export const Industries = () => {
  return (
    <section className={styles.section} id="tech">
      <div className={styles.container}>
        <Reveal>
          <SectionHeader 
            eyebrow="CAPABILITIES"
            title="Built Across The Platforms Your Business Actually Needs" 
            subtitle="From fast marketing websites to Shopify stores and custom logic automation systems, we choose the stack based on your business goal — not hype."
            centered 
            className={styles.headerOverride}
          />
        </Reveal>
        
        <div className={styles.grid}>
          {techGroups.map((group, idx) => (
            <Reveal key={idx} stagger={idx + 1} className={styles.groupCard}>
              <div className={styles.groupHeader}>
                <div className={styles.iconWrapper}>
                  <group.icon size={20} strokeWidth={2.5} />
                </div>
                <h3 className={styles.groupTitle}>{group.category}</h3>
              </div>
              <div className={styles.itemsList}>
                {group.items.map((item, i) => (
                  <div key={i} className={styles.techItem}>
                    <CheckCircle2 size={14} className={styles.checkIcon} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
