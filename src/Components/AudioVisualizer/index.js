import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useAudioAnalyzer } from '../../Hooks/useAudioAnalyzer';
import styles from './style.module.css';

const AudioVisualizer = () => {
  const { audioData, startAnalysis, stopAnalysis, isReady } = useAudioAnalyzer(32);
  const barsRef = useRef([]);

  useEffect(() => {
    let ctx = gsap.context(() => {
      if (audioData.length > 0) {
        audioData.forEach((value, i) => {
          if (barsRef.current[i]) {
            gsap.to(barsRef.current[i], {
              height: `${10 + (value / 255) * 150}px`,
              backgroundColor: `hsl(${200 + value / 3}, 100%, 50%)`,
              duration: 0.1,
              ease: "power1.out"
            });
          }
        });
      }
    });
    return () => ctx.revert();
  }, [audioData]);

  const handleStop = () => {
    stopAnalysis();
    gsap.to(barsRef.current, {
      height: "20px",
      backgroundColor: "#00fff2",
      duration: 0.5,
      ease: "power2.out"
    });
  };

  return (
    <div className={styles.container}>
      {!isReady ? (
        <button className={styles.btn} onClick={startAnalysis}>
          Allow Microphone
        </button>
      ) : (
        <>
          <div className={styles.visualizer}>
            {Array.from({ length: 16 }).map((_, i) => (
              <div
                key={i}
                ref={(el) => (barsRef.current[i] = el)}
                className={styles.bar}
              />
            ))}
          </div>
          <button 
            className={styles.btn} 
            onClick={handleStop}
            style={{ marginTop: '20px', background: '#ff4b2b' }}
          >
            Stop Mic
          </button>
        </>
      )}
    </div>
  );
};

export default AudioVisualizer;