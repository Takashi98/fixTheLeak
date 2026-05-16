import React from 'react';
import styles from './WhyLeaksHappen.module.css';
import { 
  AlertTriangle, 
  Target, 
  ShieldAlert, 
  ShoppingCart, 
  TrendingDown,
  MousePointerClick,
  BarChart3,
  ShieldCheck,
  Zap,
  MoveRight,
  CheckCircle2,
  Shield
} from 'lucide-react';
import { Reveal } from '../../components/Reveal/Reveal';

const problems = [
  { 
    title: "Unclear Message", 
    description: "Visitors don’t quickly understand what you offer, who it’s for, or why they should care.",
    icon: AlertTriangle 
  },
  { 
    title: "Weak Trust", 
    description: "The page doesn’t give enough proof, credibility, or confidence before asking for action.",
    icon: ShieldAlert 
  },
  { 
    title: "Poor Mobile Flow", 
    description: "Most traffic comes from mobile, but the experience feels cramped, slow, or hard to use.",
    icon: Target 
  },
  { 
    title: "Broken Conversion Path", 
    description: "Users want to move forward, but CTAs, forms, offers, or page flow create friction.",
    icon: MousePointerClick 
  },
];

export const WhyLeaksHappen = () => {
  return (
    <section className={styles.whyLeaks} id="why-leaks">
      <div className={styles.container}>
        <Reveal>
          <div className={styles.header}>
            <h2 className={styles.title}>Most Websites Don’t Fail Because of Design.<br />They Fail Because Users Don’t Know What To Do Next.</h2>
            <p className={styles.subtitle}>
              Beautiful pages don’t convert when the message is unclear, trust is weak, mobile flow is broken, or the next step is confusing.
            </p>
          </div>
        </Reveal>
        
        <div className={styles.grid}>
          {problems.map((p, idx) => (
            <Reveal key={idx} stagger={(idx % 4) + 1} scale>
              <div className={styles.card}>
                <div className={styles.iconWrapper}>
                  <p.icon size={28} strokeWidth={2} />
                </div>
                <h3 className={styles.cardTitle}>{p.title}</h3>
                <p className={styles.cardDescription}>{p.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className={styles.highlightLine}>
            <p>That’s what we fix before we design, build, or rebuild anything.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};


