"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import IntroLoader from "@/components/sections/IntroLoader";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Manifesto from "@/components/sections/Manifesto";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portfolio";
import About from "@/components/sections/About";
import CTA from "@/components/sections/CTA";
import Pricing from "@/components/sections/Pricing";
import Testimonials from "@/components/sections/Testimonials";
import Footer from "@/components/sections/Footer";
import BackgroundCanvas from "@/components/layout/BackgroundCanvas";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <main className="relative min-h-screen bg-black text-white selection:bg-brand-cyan selection:text-black font-sans">
      
      {/* GLSL WebGL Global Background */}
      <BackgroundCanvas />

      {/* Intro sequence blocker */}
      {!isLoaded && <IntroLoader setIsLoaded={setIsLoaded} />}

      {/* 
        Main content fades in after loader finishes. 
        pointer-events control prevents interaction during load.
      */}
      <div className={`transition-opacity duration-1000 relative z-10 ${isLoaded ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <Navbar />
        
        <SectionStacker>
          <Hero isLoaded={isLoaded} />
        </SectionStacker>
        
        <SectionStacker>
          <Manifesto />
        </SectionStacker>
        
        <SectionStacker>
          <About />
        </SectionStacker>

        <SectionStacker>
          <Services />
        </SectionStacker>
        
        <SectionStacker>
          <Portfolio />
        </SectionStacker>
        
        <SectionStacker>
          <Pricing />
        </SectionStacker>
        
        <SectionStacker>
          <Testimonials />
        </SectionStacker>
        
        <SectionStacker>
          <CTA />
        </SectionStacker>

        <SectionStacker>
          <Footer />
        </SectionStacker>
      </div>
    </main>
  );
}

// Matveyan-style overlapping scroll transition wrapper
function SectionStacker({ children }: { children: React.ReactNode }) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
          pin: true,
          pinSpacing: false
        }
      });

      tl.to(sectionRef.current, {
        scale: 0.95,
        opacity: 0,
        filter: "blur(10px)",
        transformOrigin: "top center",
        ease: "power2.inOut"
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div ref={sectionRef} className="w-full relative z-0 origin-top">
      {children}
    </div>
  );
}
