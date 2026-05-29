"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export default function CTA() {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top center",
      }
    });

    tl.fromTo(textRef.current,
      { opacity: 0, filter: "blur(30px)", scale: 1.2, y: 50 },
      { opacity: 1, filter: "blur(0px)", scale: 1, y: 0, duration: 2, ease: "power3.out" }
    )
    .fromTo(buttonRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" },
      "-=1"
    );

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={containerRef} className="relative w-full min-h-screen bg-black flex flex-col items-center justify-center px-6 overflow-hidden">
      
      {/* Dramatic Glow Lighting & Depth Fog */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(0,240,255,0.15)_0%,transparent_70%)] pointer-events-none z-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-80 pointer-events-none z-0" />
      
      {/* Ambient Particles */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30 mix-blend-screen bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <div className="relative z-10 text-center flex flex-col items-center">
        
        <div className="mb-8 w-px h-24 bg-gradient-to-b from-transparent to-brand-cyan opacity-50" />
        
        <h2 
          ref={textRef}
          className="text-5xl md:text-8xl lg:text-[9vw] font-display uppercase tracking-tighter leading-[0.9] text-white max-w-6xl mix-blend-difference"
        >
          Let's Build The <span className="text-brand-cyan text-glow">Future</span> Together.
        </h2>

        <button 
          ref={buttonRef}
          className="mt-20 px-12 py-6 border border-brand-cyan/30 bg-brand-cyan/5 text-white text-sm font-mono uppercase tracking-[0.3em] hover:bg-brand-cyan hover:text-black hover:shadow-[0_0_40px_rgba(0,240,255,0.4)] transition-all duration-700 backdrop-blur-md relative overflow-hidden group"
          data-interactive
        >
          <span className="relative z-10">Start Your Project</span>
          <div className="absolute inset-0 bg-brand-cyan transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-0" />
        </button>
      </div>
    </section>
  );
}
