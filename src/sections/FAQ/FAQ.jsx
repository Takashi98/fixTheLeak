import React, { useState } from 'react';
import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import styles from './FAQ.module.css';
import { Plus, Minus } from 'lucide-react';
import { faqs } from '../../data/faqs';
import { Reveal } from '../../components/Reveal/Reveal';

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={`section ${styles.faqSection}`} id="faqs">
      <div className="container">
        <Reveal>
          <SectionHeader 
            eyebrow="SUPPORT"
            title="Frequently Asked Questions" 
            subtitle="Everything you need to know about how we work, what we build, and how we fix leaks."
            centered 
            className={styles.header}
          />
        </Reveal>
        <div className={styles.accordion}>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <Reveal key={index} stagger={(index % 8) + 1} scale>
                <div className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}>
                  <button 
                    className={styles.question} 
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                  >
                    <span className={styles.questionText}>{faq.question}</span>
                    <div className={styles.iconWrapper}>
                      {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                    </div>
                  </button>
                  <div className={`${styles.answerWrap} ${isOpen ? styles.answerOpen : ''}`}>
                    <div className={styles.answerInner}>
                      <p className={styles.answerText}>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
