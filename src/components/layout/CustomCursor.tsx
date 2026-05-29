"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useAudio } from "./AudioProvider";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const trailContainerRef = useRef<HTMLDivElement>(null);
  const audio = useAudio();
  
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = dotRef.current;
    const trailContainer = trailContainerRef.current;
    if (!cursor || !dot || !trailContainer) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;
    let isMagnetic = false;
    let magneticTarget: HTMLElement | null = null;
    let lastTrailTime = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isMagnetic) {
        gsap.set(dot, { x: mouseX, y: mouseY });
      } else if (magneticTarget) {
        // Magnetic pull calculations
        const rect = magneticTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const distanceX = mouseX - centerX;
        const distanceY = mouseY - centerY;
        
        gsap.set(dot, { x: centerX + distanceX * 0.2, y: centerY + distanceY * 0.2 });
        // Magnetize the target itself slightly
        gsap.to(magneticTarget, { x: distanceX * 0.1, y: distanceY * 0.1, duration: 0.3 });
      }

      // Particle Trail Logic
      const now = performance.now();
      if (now - lastTrailTime > 50 && !isMagnetic) { // Emit every 50ms during fast move
        lastTrailTime = now;
        const particle = document.createElement('div');
        particle.className = 'absolute w-1 h-1 bg-brand-cyan/50 rounded-full shadow-[0_0_5px_#00F0FF] pointer-events-none z-[9998]';
        particle.style.left = `${mouseX}px`;
        particle.style.top = `${mouseY}px`;
        trailContainer.appendChild(particle);
        
        gsap.to(particle, {
          y: mouseY + (Math.random() * 20 - 10),
          x: mouseX + (Math.random() * 20 - 10),
          opacity: 0,
          scale: 0,
          duration: 0.8,
          ease: "power2.out",
          onComplete: () => particle.remove()
        });
      }
    };

    window.addEventListener("mousemove", onMouseMove);

    const render = () => {
      if (!isMagnetic) {
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        gsap.set(cursor, { x: cursorX, y: cursorY });
      }
      requestAnimationFrame(render);
    };
    render();

    const handleHover = (e: Event) => {
      isMagnetic = true;
      magneticTarget = e.currentTarget as HTMLElement;
      setIsHovering(true);
      audio.playHoverSound();

      const rect = magneticTarget.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      gsap.to(cursor, { 
        x: centerX, 
        y: centerY,
        width: rect.width + 20, 
        height: rect.height + 20, 
        borderRadius: "8px",
        borderColor: "rgba(0, 240, 255, 0.5)", 
        backgroundColor: "rgba(0, 240, 255, 0.05)",
        duration: 0.3 
      });
      gsap.to(dot, { scale: 0, duration: 0.2 });
    };

    const handleLeave = () => {
      isMagnetic = false;
      setIsHovering(false);
      if (magneticTarget) {
        gsap.to(magneticTarget, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
        magneticTarget = null;
      }

      gsap.to(cursor, { 
        width: 32, 
        height: 32, 
        borderRadius: "50%",
        borderColor: "rgba(255, 255, 255, 0.3)", 
        backgroundColor: "transparent", 
        duration: 0.3 
      });
      gsap.to(dot, { scale: 1, duration: 0.2 });
    };

    const handleClick = () => {
      audio.playClickSound();
      gsap.to(cursor, { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 });
    };

    // Attach listeners dynamically using event delegation for SPAs
    const attachListeners = () => {
      const interactiveElements = document.querySelectorAll("a, button, input, textarea, [data-interactive]");
      interactiveElements.forEach((el) => {
        // Prevent duplicate attachments
        el.removeEventListener("mouseenter", handleHover);
        el.removeEventListener("mouseleave", handleLeave);
        el.removeEventListener("click", handleClick);
        
        el.addEventListener("mouseenter", handleHover);
        el.addEventListener("mouseleave", handleLeave);
        el.addEventListener("click", handleClick);
      });
    };

    attachListeners();
    // Poll for new elements (useful in React without full refactoring)
    const interval = setInterval(attachListeners, 1000);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      clearInterval(interval);
    };
  }, [audio]);

  return (
    <>
      <div ref={trailContainerRef} className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9998] hidden md:block" />
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-white/30 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 hidden md:block backdrop-blur-sm" 
        style={{ boxShadow: isHovering ? '0 0 20px rgba(0,240,255,0.3)' : 'none', transition: 'box-shadow 0.3s' }}
      />
      <div 
        ref={dotRef} 
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2 hidden md:block" 
      />
    </>
  );
}
