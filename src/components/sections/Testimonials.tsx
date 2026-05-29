"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const testimonials = [
  {
    quote: "KreaCreatives didn't just build a website; they engineered an entire digital ecosystem that completely redefined our brand's trajectory.",
    author: "Elena Rostova",
    role: "CEO, Nova AI"
  },
  {
    quote: "Their grasp of cinematic motion and WebGL is unparalleled. The final product feels less like software and more like interactive art.",
    author: "Marcus Vance",
    role: "Director, Eclipse Studio"
  },
  {
    quote: "We asked for a standard corporate site. They delivered a futuristic digital archive that won us three Awwwards. Absolute visionaries.",
    author: "Sarah Jenkins",
    role: "Founder, Shadow Protocol"
  }
];

export default function Testimonials() {
  const containerRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!containerRef.current) return;

    const cards = cardsRef.current.filter(Boolean);
    
    // Set initial 3D stacked state
    gsap.set(cards, {
      opacity: (i) => i === 0 ? 1 : 0,
      scale: (i) => 1 - (i * 0.1),
      y: (i) => i * 40,
      zIndex: (i) => cards.length - i
    });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=300%", // Pin for a long time to allow smooth unstacking
          pin: true,
          scrub: 1,
        }
      });

      // Animate the cards unstacking sequentially
      cards.forEach((card, i) => {
        if (i === 0) return; // Skip the first one as it's already active
        
        const previousCard = cards[i - 1];

        tl.to(previousCard, {
          opacity: 0,
          y: -100,
          scale: 1.1,
          filter: "blur(10px)",
          duration: 1
        }, i * 1)
        .to(card, {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 1
        }, i * 1);
      });
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center">
      
      {/* Dynamic Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,240,255,0.03)_0%,rgba(0,0,0,1)_60%)] pointer-events-none z-0" />

      <div className="absolute top-1/4 text-center w-full z-10">
        <h2 className="text-xs font-mono uppercase tracking-[0.5em] text-white/30">
          Client Archives
        </h2>
      </div>

      <div className="relative w-full max-w-4xl h-[400px] flex items-center justify-center z-20">
        {testimonials.map((testimonial, i) => (
          <div 
            key={i}
            ref={el => { cardsRef.current[i] = el; }}
            className="absolute w-full px-6 flex flex-col items-center text-center origin-bottom"
          >
            <p className="text-2xl md:text-5xl font-sans text-white font-light leading-tight tracking-wide max-w-3xl mb-12">
              "{testimonial.quote}"
            </p>
            <div className="flex flex-col items-center">
              <div className="w-12 h-[1px] bg-brand-cyan mb-6 shadow-[0_0_10px_#00F0FF]" />
              <h4 className="text-lg font-display uppercase tracking-widest text-white">{testimonial.author}</h4>
              <p className="text-xs font-mono uppercase tracking-widest text-white/50 mt-2">{testimonial.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
