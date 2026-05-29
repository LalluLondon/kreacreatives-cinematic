"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export default function Hero({ isLoaded }: { isLoaded: boolean }) {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Mouse parallax effect
    const onMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      
      gsap.to(titleRef.current, { x: x * 1.5, y: y * 1.5, duration: 1, ease: "power2.out" });
      gsap.to(subtitleRef.current, { x: x, y: y, duration: 1, ease: "power2.out" });
      gsap.to(buttonsRef.current, { x: x * 0.5, y: y * 0.5, duration: 1, ease: "power2.out" });
    };
    
    window.addEventListener("mousemove", onMouseMove);

    if (isLoaded) {
      if (videoRef.current) {
        videoRef.current.play().catch(() => {});
      }

      const tl = gsap.timeline();
      
      // Blur-to-sharp and staggered animation for the title (Slowed down for cinematic pacing)
      const titleChars = titleRef.current?.querySelectorAll(".char") || [];
      tl.fromTo(titleChars, 
        { opacity: 0, filter: "blur(20px)", scale: 1.1, y: 20 },
        { opacity: 1, filter: "blur(0px)", scale: 1, y: 0, duration: 2.5, stagger: 0.15, ease: "power3.inOut" }
      )
      // Subtitle motion blur transition (Slowed down)
      .fromTo(subtitleRef.current,
        { opacity: 0, filter: "blur(10px)", y: 15 },
        { opacity: 1, filter: "blur(0px)", y: 0, duration: 2.5, ease: "power2.inOut" },
        "-=2"
      )
      // Buttons fade in elegantly
      .fromTo(buttonsRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 2, ease: "power2.inOut" },
        "-=1.5"
      );

      // Scroll trigger for cinematic reveal (parallax out)
      gsap.to(containerRef.current, {
        y: "20%",
        opacity: 0,
        filter: "blur(10px)",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
    }

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [isLoaded]);

  // Simple split text helper
  const splitText = (text: string) => {
    return text.split("").map((char, i) => (
      <span key={i} className="char inline-block">{char === " " ? "\u00A0" : char}</span>
    ));
  };

  return (
    <section ref={containerRef} className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-black">
      
      {/* Video Background - Highly restrained and dark */}
      <video 
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-40 mix-blend-luminosity"
        src="/hero-bg.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Cinematic Overlays - Minimalist edge fog */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-90 z-10" />

      {/* Extreme Negative Space Container */}
      <div className="relative z-20 text-center flex flex-col items-center justify-center max-w-screen-xl px-6 h-full mt-10">
        
        {/* Dominant Typography */}
        <h1 
          ref={titleRef}
          className="text-5xl md:text-8xl lg:text-[11vw] font-display font-medium uppercase leading-[0.8] tracking-tighter whitespace-nowrap text-white"
          style={{ perspective: "1000px" }}
        >
          {splitText("KreaCreatives")}
        </h1>
        
        <p 
          ref={subtitleRef}
          className="mt-12 md:mt-16 text-sm md:text-lg font-sans tracking-[0.4em] text-white/60 font-light max-w-3xl uppercase"
        >
          We design futuristic digital experiences that feel alive.
        </p>

        {/* Minimalist CTA Buttons */}
        <div ref={buttonsRef} className="mt-20 flex flex-col sm:flex-row gap-8">
          <button 
            className="px-10 py-5 bg-white text-black text-xs font-mono uppercase tracking-[0.2em] hover:bg-white/90 transition-colors duration-500"
            data-interactive
          >
            View Projects
          </button>
          <button 
            className="px-10 py-5 border border-white/20 text-white/80 text-xs font-mono uppercase tracking-[0.2em] hover:border-white hover:text-white transition-colors duration-500"
            data-interactive
          >
            Start a Project
          </button>
        </div>
      </div>
    </section>
  );
}
