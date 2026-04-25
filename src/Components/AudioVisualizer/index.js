import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import styles from './style.module.css';

const AudioVisualizer = ({ audioData }) => {
  useEffect(() => {
  if (!audioData || audioData.length === 0) return; 
  let ctx = gsap.context(() => {
    const bars = document.querySelectorAll(`.${styles.bar}`);
    if (bars.length === 0) return; 

  bars.forEach((bar, i) => {
  const rawValue = audioData[i] || 0;
  const boost = 1 + (i / bars.length) * 2; 
  const value = rawValue * boost;

  gsap.to(bar, {
    height: Math.max(10, value * 0.8),
    duration: 0.1,
    overwrite: "auto",
    ease: "power2.out"
  });
});
    });

  return () => ctx.revert();
}, [audioData]);
  return (
    <div className={styles.visualizer}>
      {Array.from({ length: 16 }).map((_, i) => (
        <div key={i} className={styles.bar} />
      ))}
    </div>
  );
};

export default AudioVisualizer;