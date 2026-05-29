"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export default function About() {
  const containerRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const storyRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Draw the timeline line
    if (lineRef.current) {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top center",
            end: "bottom bottom",
            scrub: true,
          }
        }
      );
    }

    // Story paragraphs fade in and slide up
    storyRefs.current.forEach((el, index) => {
      if (!el) return;
      gsap.fromTo(el, 
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section id="about" ref={containerRef} className="relative w-full min-h-[200vh] bg-black py-40 overflow-hidden flex justify-center">
      
      {/* Orbital Animations */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none opacity-20 z-0 hidden md:block">
        <div className="absolute inset-0 border border-white/10 rounded-full animate-[spin_60s_linear_infinite]" />
        <div className="absolute inset-8 border border-white/5 rounded-full animate-[spin_40s_linear_infinite_reverse]" />
        <div className="absolute top-0 left-1/2 w-2 h-2 bg-brand-cyan rounded-full shadow-[0_0_10px_#00F0FF] -translate-x-1/2 -translate-y-1/2 animate-[spin_60s_linear_infinite]" />
      </div>

      <div className="relative z-10 w-full max-w-4xl px-6 flex flex-col items-center">
        
        {/* Mission Statement */}
        <h2 className="text-4xl md:text-7xl font-display uppercase leading-[1.1] tracking-tighter text-center mb-40 text-white mix-blend-difference">
          We don't build websites.<br/>
          <span className="text-brand-cyan">We engineer digital universes.</span>
        </h2>

        {/* Timeline Container */}
        <div className="relative w-full flex flex-col items-center gap-32">
          
          {/* Vertical Drawing Line */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-white/10 origin-top z-0">
            <div ref={lineRef} className="w-full h-full bg-brand-cyan origin-top" style={{ transform: "scaleY(0)" }} />
          </div>

          {/* Story Points */}
          <div ref={el => { storyRefs.current[0] = el; }} className="relative z-10 w-full md:w-1/2 ml-auto pl-12">
            <div className="absolute top-2 -left-[5px] w-3 h-3 bg-black border border-brand-cyan rounded-full" />
            <h3 className="text-sm font-mono uppercase tracking-widest text-brand-cyan mb-4">The Philosophy</h3>
            <p className="text-xl md:text-3xl font-sans text-white/80 font-light leading-relaxed">
              True elegance requires restraint. We strip away the unnecessary, leaving only what is absolutely critical to the emotional narrative.
            </p>
          </div>

          <div ref={el => { storyRefs.current[1] = el; }} className="relative z-10 w-full md:w-1/2 mr-auto pr-12 text-right">
            <div className="absolute top-2 -right-[5px] w-3 h-3 bg-black border border-brand-cyan rounded-full" />
            <h3 className="text-sm font-mono uppercase tracking-widest text-brand-cyan mb-4">The Process</h3>
            <p className="text-xl md:text-3xl font-sans text-white/80 font-light leading-relaxed">
              Every interaction is mathematically orchestrated. Physics-based motion, spatial audio, and WebGL rendering combine to form a seamless digital architecture.
            </p>
          </div>

          <div ref={el => { storyRefs.current[2] = el; }} className="relative z-10 w-full md:w-1/2 ml-auto pl-12">
            <div className="absolute top-2 -left-[5px] w-3 h-3 bg-brand-cyan rounded-full shadow-[0_0_10px_#00F0FF]" />
            <h3 className="text-sm font-mono uppercase tracking-widest text-brand-cyan mb-4">The Result</h3>
            <p className="text-xl md:text-3xl font-sans text-white/80 font-light leading-relaxed">
              Award-winning digital experiences that don't just load—they breathe. Experiences that leave a lasting, visceral impact on your audience.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
