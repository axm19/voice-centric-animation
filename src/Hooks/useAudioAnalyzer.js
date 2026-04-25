import { useState, useEffect, useRef } from 'react';

const useAudioAnalyzer = () => {
  const [audioData, setAudioData] = useState(new Uint8Array(0));
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const audioContext = useRef(null);
  const analyzer = useRef(null);
  const animationFrame = useRef(null);

  const startSpeech = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioContext.current = new (window.AudioContext || window.webkitAudioContext)();
      analyzer.current = audioContext.current.createAnalyser();
      const source = audioContext.current.createMediaStreamSource(stream);
      source.connect(analyzer.current);
      analyzer.current.fftSize = 64; 
      setIsAnalyzing(true);
    } catch (err) {
      console.error("Microphone access denied", err);
    }
  };

  const stopSpeech = () => {
    if (audioContext.current) audioContext.current.close();
    cancelAnimationFrame(animationFrame.current);
    setIsAnalyzing(false);
    setAudioData(new Uint8Array(0));
  };

  useEffect(() => {
    if (!isAnalyzing) return;
    const updateData = () => {
      const data = new Uint8Array(analyzer.current.frequencyBinCount);
      analyzer.current.getByteFrequencyData(data);
      setAudioData(data);
      animationFrame.current = requestAnimationFrame(updateData);
    };
    updateData();
    return () => cancelAnimationFrame(animationFrame.current);
  }, [isAnalyzing]);

  return { audioData, isAnalyzing, startSpeech, stopSpeech };
};

export default useAudioAnalyzer;