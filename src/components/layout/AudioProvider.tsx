"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

interface AudioContextType {
  playHoverSound: () => void;
  playClickSound: () => void;
  playGlitchSound: () => void;
  isMuted: boolean;
  toggleMute: () => void;
}

const AudioContext = createContext<AudioContextType | null>(null);

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) throw new Error("useAudio must be used within an AudioProvider");
  return context;
};

export default function AudioProvider({ children }: { children: React.ReactNode }) {
  const [isMuted, setIsMuted] = useState(true);
  
  const audioCtxRef = useRef<AudioContext | null>(null);
  const bgmRef = useRef<HTMLAudioElement | null>(null);
  const filterNodeRef = useRef<BiquadFilterNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    bgmRef.current = new Audio("/soundtrack.mp3");
    bgmRef.current.loop = true;

    const initAudio = () => {
      if (!audioCtxRef.current) {
        const Ctx = window.AudioContext || (window as any).webkitAudioContext;
        audioCtxRef.current = new Ctx();
        
        if (bgmRef.current) {
          const source = audioCtxRef.current.createMediaElementSource(bgmRef.current);
          
          // Filter for muffled reading sections vs cinematic swelling
          const filter = audioCtxRef.current.createBiquadFilter();
          filter.type = "lowpass";
          filter.frequency.value = 20000; // Open by default
          filterNodeRef.current = filter;

          // Gain node for volume control
          const gain = audioCtxRef.current.createGain();
          gain.gain.value = 0.5;
          gainNodeRef.current = gain;

          source.connect(filter).connect(gain).connect(audioCtxRef.current.destination);
          
          bgmRef.current.play().catch(() => {});
          
          // Setup scroll-linked audio swelling
          ScrollTrigger.create({
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            onUpdate: (self) => {
              // Dynamic frequency cutoff based on scroll velocity and position
              const velocity = Math.abs(self.getVelocity());
              const targetFreq = 5000 + Math.min(velocity * 10, 15000); // Swell on fast scroll
              if (filterNodeRef.current) {
                gsap.to(filterNodeRef.current.frequency, { value: targetFreq, duration: 0.5 });
              }
            }
          });
        }
      }
      setIsMuted(false);
      window.removeEventListener('click', initAudio);
      window.removeEventListener('scroll', initAudio);
    };
    
    window.addEventListener('click', initAudio, { once: true });
    window.addEventListener('scroll', initAudio, { once: true });
    
    return () => {
      window.removeEventListener('click', initAudio);
      window.removeEventListener('scroll', initAudio);
      bgmRef.current?.pause();
      if (audioCtxRef.current?.state !== 'closed') audioCtxRef.current?.close();
    };
  }, []);

  const playSynth = (type: OscillatorType, freqStart: number, freqEnd: number, duration: number, vol = 0.1) => {
    if (isMuted || !audioCtxRef.current) return;
    try {
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freqEnd, ctx.currentTime + duration);
      
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(vol, ctx.currentTime + duration * 0.2);
      gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + duration);
      
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch(e) {}
  };

  const playHoverSound = () => playSynth("sine", 600, 800, 0.15, 0.05);
  const playClickSound = () => playSynth("square", 200, 50, 0.2, 0.08);
  const playGlitchSound = () => {
    // Quick burst of sawtooth noise
    playSynth("sawtooth", 100, 800, 0.1, 0.05);
    setTimeout(() => playSynth("sawtooth", 800, 100, 0.1, 0.05), 50);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (bgmRef.current) {
      if (isMuted) {
        bgmRef.current.play();
        if (gainNodeRef.current) gsap.to(gainNodeRef.current.gain, { value: 0.5, duration: 1 });
      } else {
        if (gainNodeRef.current) gsap.to(gainNodeRef.current.gain, { value: 0, duration: 1, onComplete: () => bgmRef.current?.pause() });
      }
    }
  };

  return (
    <AudioContext.Provider value={{ playHoverSound, playClickSound, playGlitchSound, isMuted, toggleMute }}>
      {children}
    </AudioContext.Provider>
  );
}
