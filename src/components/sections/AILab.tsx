"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export default function AILab() {
  const containerRef = useRef<HTMLElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (!containerRef.current || !coreRef.current) return;

    gsap.to(coreRef.current, {
      rotate: 360,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });
  }, []);

  return (
    <section ref={containerRef} className="w-full min-h-screen py-32 px-6 md:px-24 flex items-center justify-center relative z-10 overflow-hidden bg-[#030303]">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

      <div className="flex flex-col md:flex-row items-center gap-16 md:gap-32 w-full max-w-6xl relative z-10">
        <div className="w-full md:w-1/2 flex justify-center">
          <div className="relative w-64 h-64 md:w-96 md:h-96 flex items-center justify-center">
            {/* AI Core visual representation */}
            <div className="absolute inset-0 rounded-full border border-brand-cyan/20 animate-[spin_10s_linear_infinite]" />
            <div className="absolute inset-4 rounded-full border border-brand-cyan/40 border-dashed animate-[spin_15s_linear_infinite_reverse]" />
            <div ref={coreRef} className="absolute inset-8 rounded-full border border-brand-cyan shadow-[0_0_30px_rgba(0,240,255,0.3)]">
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-brand-cyan/50" />
              <div className="absolute top-0 left-1/2 w-[1px] h-full bg-brand-cyan/50" />
            </div>
            <div className="text-brand-cyan font-mono text-xs tracking-widest bg-black px-2 z-10">AI_CORE</div>
          </div>
        </div>

        <div className="w-full md:w-1/2">
          <h2 className="text-sm font-mono tracking-widest text-brand-cyan mb-6 uppercase">Laboratory</h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-display uppercase leading-none mb-8">
            Cognitive<br/>Architecture
          </h3>
          <p className="text-white/60 font-sans max-w-md text-sm md:text-base">
            Integrating advanced language models and generative systems to build interfaces that don't just respond, but anticipate. We bridge the gap between artificial intelligence and human emotion.
          </p>
          <div className="mt-12 flex flex-col gap-4">
            {["Generative 3D Models", "Predictive UX", "Neural Animations"].map((tech, i) => (
              <div key={i} className="flex items-center gap-4 text-xs font-mono tracking-widest uppercase text-white/40">
                <div className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
