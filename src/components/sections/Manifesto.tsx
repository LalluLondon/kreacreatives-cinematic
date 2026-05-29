"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const stats = [
  { label: "Projects Completed", value: 142, suffix: "+" },
  { label: "Clients Worldwide", value: 36, suffix: "" },
  { label: "Creative Satisfaction Rate", value: 99, suffix: "%" },
  { label: "Years of Experience", value: 12, suffix: "" }
];

export default function Manifesto() {
  const containerRef = useRef<HTMLElement>(null);
  const text1Ref = useRef<HTMLHeadingElement>(null);
  const text2Ref = useRef<HTMLHeadingElement>(null);
  const statsContainerRef = useRef<HTMLDivElement>(null);
  const statRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=150%", // Extend scroll duration for pinning/morphing
          scrub: 1,
          pin: true,
        }
      });

      // Morphing text animation
      tl.to(text1Ref.current, { opacity: 0, filter: "blur(20px)", scale: 1.2, duration: 1 })
        .fromTo(text2Ref.current, 
          { opacity: 0, filter: "blur(20px)", scale: 0.8 }, 
          { opacity: 1, filter: "blur(0px)", scale: 1, duration: 1 }, 
          "-=0.5"
        )
        // Fade in stats after morph
        .fromTo(statsContainerRef.current, 
          { opacity: 0, y: 50 }, 
          { opacity: 1, y: 0, duration: 1 }
        );

      // Animate stat counters when they come into view (during the pinned sequence)
      statRefs.current.forEach((stat, index) => {
        if (!stat) return;
        const targetValue = stats[index].value;
        const counterObj = { val: 0 };
        
        ScrollTrigger.create({
          trigger: containerRef.current,
          start: "top center",
          onEnter: () => {
            gsap.to(counterObj, {
              val: targetValue,
              duration: 2,
              ease: "power2.out",
              delay: index * 0.2,
              onUpdate: () => {
                if (stat.querySelector('.stat-num')) {
                  stat.querySelector('.stat-num')!.textContent = Math.floor(counterObj.val).toString();
                }
              }
            });
          }
        });
      });
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* Video Background */}
      <video 
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="/manifesto-bg.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Depth Fog and Cinematic Overlays */}
      <div className="absolute inset-0 bg-black/60 z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-90 z-10" />
      
      {/* Subtle Glow Lines */}
      <div className="absolute inset-0 z-10 pointer-events-none opacity-20 bg-[linear-gradient(rgba(0,240,255,0.1)_1px,transparent_1px)] bg-[size:100%_4px]" />

      <div className="relative z-20 flex flex-col items-center justify-center w-full max-w-7xl px-6 h-full">
        
        {/* Morphing Typography Container */}
        <div className="relative h-32 md:h-48 w-full flex items-center justify-center mb-16">
          <h2 
            ref={text1Ref} 
            className="absolute text-4xl md:text-6xl lg:text-[6vw] font-display uppercase tracking-widest text-center whitespace-nowrap text-white"
          >
            Powered by Creativity.
          </h2>
          <h2 
            ref={text2Ref} 
            className="absolute text-4xl md:text-6xl lg:text-[6vw] font-display uppercase tracking-widest text-center whitespace-nowrap text-glow"
            style={{ opacity: 0 }}
          >
            Engineered for Impact.
          </h2>
        </div>

        {/* Animated Stats Grid */}
        <div ref={statsContainerRef} className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 w-full opacity-0">
          {stats.map((stat, i) => (
            <div 
              key={i} 
              ref={(el) => { statRefs.current[i] = el; }}
              className="flex flex-col items-center text-center group"
            >
              <div className="text-4xl md:text-6xl font-mono text-brand-cyan mb-4 group-hover:text-glow transition-all duration-300">
                <span className="stat-num">0</span>
                <span>{stat.suffix}</span>
              </div>
              <div className="text-xs md:text-sm font-mono uppercase tracking-widest text-white/60">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
