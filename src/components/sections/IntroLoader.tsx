"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function IntroLoader({ setIsLoaded }: { setIsLoaded: (v: boolean) => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Lock scroll
    document.body.style.overflow = 'hidden';
    
    const tl = gsap.timeline();

    // Glitchy Percentage Counter
    const counter = { val: 0 };
    tl.to(counter, {
      val: 100,
      duration: 3,
      ease: "power2.inOut",
      onUpdate: () => {
        setProgress(Math.floor(counter.val));
        
        // Random glitch flashes during load
        if (Math.random() > 0.9 && textRef.current) {
          gsap.set(textRef.current, { x: (Math.random() - 0.5) * 10, filter: "hue-rotate(90deg)" });
          setTimeout(() => {
            if(textRef.current) gsap.set(textRef.current, { x: 0, filter: "hue-rotate(0deg)" });
          }, 50);
        }
      }
    });

    // Fade in text slightly delayed
    tl.fromTo(textRef.current, 
      { opacity: 0, letterSpacing: "0.5em", filter: "blur(10px)" },
      { opacity: 1, letterSpacing: "0.2em", filter: "blur(0px)", duration: 2 },
      "-=2.5"
    );

    // Blast out
    tl.to([textRef.current, percentRef.current, particlesRef.current], {
      scale: 1.5,
      opacity: 0,
      filter: "blur(20px)",
      duration: 1,
      ease: "power4.in",
      delay: 0.5
    })
    .to(containerRef.current, {
      opacity: 0,
      duration: 1,
      onComplete: () => {
        document.body.style.overflow = 'auto';
        setIsLoaded(true);
      }
    });

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [setIsLoaded]);

  return (
    <div ref={containerRef} className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black overflow-hidden pointer-events-none">
      
      {/* Particles */}
      <div ref={particlesRef} className="absolute inset-0 opacity-0 pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => {
          const top = (i * 37) % 100;
          const left = (i * 73) % 100;
          const delay = ((i * 13) % 20) / 10;
          const duration = 2 + ((i * 19) % 30) / 10;

          return (
            <div 
              key={i} 
              className="absolute w-1 h-1 bg-brand-cyan rounded-full animate-pulse shadow-[0_0_10px_#00F0FF]"
              style={{
                top: `${top}%`,
                left: `${left}%`,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`
              }}
            />
          );
        })}
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <div ref={textRef} className="text-xl md:text-3xl font-display uppercase text-white tracking-widest relative">
          <span className="relative z-10">KreaCreatives</span>
          {/* Chromatic Aberration Shadows */}
          <span className="absolute inset-0 text-red-500 z-0 translate-x-[2px] opacity-50 mix-blend-screen animate-pulse">KreaCreatives</span>
          <span className="absolute inset-0 text-brand-cyan z-0 -translate-x-[2px] opacity-50 mix-blend-screen animate-pulse" style={{ animationDelay: '0.1s' }}>KreaCreatives</span>
        </div>
        
        <div ref={percentRef} className="mt-8 text-6xl md:text-8xl font-mono font-bold text-white/20 tracking-tighter">
          {progress < 10 ? `0${progress}` : progress}%
        </div>
      </div>
      
      {/* Ambient background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,240,255,0.05)_0%,transparent_60%)] z-0" />
    </div>
  );
}
