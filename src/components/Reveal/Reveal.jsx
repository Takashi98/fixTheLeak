import React from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const Reveal = ({ 
  children, 
  className = '', 
  stagger = 0, 
  scale = false, 
  immediate = false 
}) => {
  const revealRef = useScrollReveal();
  
  const staggerClass = stagger ? `stagger-${stagger}` : '';
  const scaleClass = scale ? 'reveal-scale' : '';
  const immediateClass = immediate ? 'is-visible' : '';

  return (
    <div 
      ref={revealRef} 
      className={`reveal ${scaleClass} ${staggerClass} ${immediateClass} ${className}`}
    >
      {children}
    </div>
  );
};
