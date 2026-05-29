"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

export default function Portfolio() {
  const containerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projects = [
    {
      id: 1,
      title: "Krea Hub",
      category: "Digital Agency Infrastructure",
      desc: "An aggressive, fast-paced digital agency platform utilizing heavy neon accents and industrial raw typography.",
      color: "#FF4D00",
      theme: "cyberpunk", // triggers specific CSS background
      link: "https://kreacreativeshub.vercel.app/",
      stats: ["React / Vercel", "GSAP Kinetics", "Custom Cursor"]
    },
    {
      id: 2,
      title: "The Knight's Oath",
      category: "Interactive Documentary",
      desc: "A cinematic film experience blending historical storytelling with parallax WebGL scrolling and immersive audio.",
      color: "#C9A84C",
      theme: "historical",
      link: "https://jjustdoit.vercel.app/",
      stats: ["Parallax Scroll", "Ken Burns Math", "Film Grain CSS"]
    },
    {
      id: 3,
      title: "Lumen Estates",
      category: "Luxury Real Estate",
      desc: "Ultra-minimalist architectural property platform featuring clean lines, silver frost glass, and high-end typography.",
      color: "#00F0FF",
      theme: "minimalist",
      link: "https://kreacreatives-104310372701.asia-southeast1.run.app/",
      stats: ["React Router", "Vite", "Luxury UI"]
    }
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Horizontal Scroll Logic
    // We have 3 items. To scroll them fully, we move the track left by (number of items - 1) * 100vw
    const tl = gsap.to(trackRef.current, {
      xPercent: -100 * (projects.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 1,
        start: "top top",
        end: `+=${projects.length * 100}%`,
      }
    });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [projects.length]);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-black text-white">
      
      {/* Background Interactive Shader Layers */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden transition-colors duration-1000"
           style={{ backgroundColor: hoveredProject !== null ? '#050505' : '#000' }}>
        
        {/* Theme 1: Krea Hub (Neon Cyberpunk) */}
        <div className={`absolute inset-0 transition-opacity duration-1000 ${hoveredProject === 1 ? 'opacity-100' : 'opacity-0'}`}>
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,77,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,77,0,0.03)_1px,transparent_1px)] bg-[size:40px_40px] animate-[pulse_2s_ease-in-out_infinite]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF4D00] rounded-full blur-[150px] opacity-10 mix-blend-screen" />
        </div>

        {/* Theme 2: Knight's Oath (Gold Cinematic) */}
        <div className={`absolute inset-0 transition-opacity duration-1000 ${hoveredProject === 2 ? 'opacity-100' : 'opacity-0'}`}>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay animate-[pulse_4s_infinite]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#C9A84C] rounded-full blur-[200px] opacity-[0.08] mix-blend-screen scale-150 animate-[pulse_8s_infinite_alternate]" />
        </div>

        {/* Theme 3: Lumen Estates (Silver Minimalist) */}
        <div className={`absolute inset-0 transition-opacity duration-1000 ${hoveredProject === 3 ? 'opacity-100' : 'opacity-0'}`}>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-transparent via-[#00F0FF]/5 to-transparent backdrop-blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-white rounded-full blur-[100px] opacity-[0.03] mix-blend-screen" />
        </div>
      </div>

      <div className="absolute top-12 left-6 md:left-12 z-20 pointer-events-none">
        <h3 className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/50">
          Selected Archives
        </h3>
      </div>

      {/* Track */}
      <div 
        ref={trackRef} 
        className="flex h-full w-[300vw]"
      >
        {projects.map((project, index) => (
          <div 
            key={project.id} 
            className="w-[100vw] h-full flex flex-col md:flex-row items-center justify-center p-6 md:p-24 gap-12 md:gap-24 relative z-10"
          >
            {/* Project Info */}
            <div className="w-full md:w-1/3 flex flex-col items-start z-10">
              <p className="text-[10px] font-mono uppercase tracking-[0.3em] mb-6" style={{ color: project.color }}>
                0{index + 1} / {project.category}
              </p>
              
              <h2 className="text-5xl md:text-8xl lg:text-[7vw] font-display uppercase leading-[0.8] tracking-tighter mb-8">
                {project.title.split(' ').map((word, i) => (
                  <span key={i} className="block">{word}</span>
                ))}
              </h2>
              
              <p className="text-sm font-sans tracking-widest text-white/60 leading-relaxed mb-12 max-w-sm">
                {project.desc}
              </p>

              <div className="flex flex-col gap-4 mb-12">
                {project.stats.map((stat, i) => (
                  <div key={i} className="flex items-center gap-4 border-b border-white/10 pb-2 w-full max-w-[200px]">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: project.color }} />
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/70">{stat}</span>
                  </div>
                ))}
              </div>

              <a 
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4"
                data-interactive
              >
                <div 
                  className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:border-transparent"
                  style={{ backgroundColor: hoveredProject === project.id ? project.color + '20' : 'transparent' }}
                >
                  <div className="w-1 h-1 bg-white rounded-full transition-all duration-300 group-hover:w-3 group-hover:h-3 group-hover:bg-black" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] transition-colors duration-300 group-hover:text-white" style={{ color: hoveredProject === project.id ? project.color : 'rgba(255,255,255,0.5)' }}>
                  Launch Experience
                </span>
              </a>
            </div>

            {/* Project Visual Portal */}
            <div 
              className="w-full md:w-1/2 aspect-[4/3] md:aspect-video relative group cursor-none"
              data-interactive
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Portal Frame */}
              <div className="absolute inset-0 border border-white/10 transition-colors duration-700 z-20 group-hover:border-transparent" />
              
              {/* Glass overlay */}
              <div className="absolute inset-0 bg-white/5 backdrop-blur-[2px] z-10 transition-all duration-700 group-hover:backdrop-blur-0 group-hover:bg-transparent" />
              
              {/* Abstract Visual Representation based on theme */}
              <div className="absolute inset-0 overflow-hidden bg-[#0A0A0A]">
                <div 
                  className="w-full h-full transition-transform duration-[2s] ease-out group-hover:scale-110"
                  style={{
                    background: project.theme === 'cyberpunk' 
                      ? 'linear-gradient(45deg, #111 25%, transparent 25%), linear-gradient(-45deg, #111 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #111 75%), linear-gradient(-45deg, transparent 75%, #111 75%)'
                      : project.theme === 'historical'
                      ? 'radial-gradient(ellipse at center, rgba(201,168,76,0.15) 0%, #000 100%)'
                      : 'linear-gradient(135deg, #050505 0%, #151515 100%)',
                    backgroundSize: project.theme === 'cyberpunk' ? '20px 20px' : 'auto'
                  }}
                >
                  {/* Subtle noise over the abstract shape */}
                  <div className="absolute inset-0 opacity-30 mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
                </div>
              </div>

              {/* Reveal text on hover */}
              <div className="absolute inset-0 flex items-center justify-center z-30 opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none">
                <span className="text-[10px] font-mono uppercase tracking-[0.5em] text-white/80 bg-black/50 px-6 py-2 backdrop-blur-md rounded-full border border-white/10">
                  Enter Portal
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
