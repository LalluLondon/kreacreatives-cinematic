"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

const services = [
  { id: "01", title: "Web Design", desc: "Award-winning cinematic interfaces." },
  { id: "02", title: "Brand Identity", desc: "Futuristic and scalable visual systems." },
  { id: "03", title: "Motion Graphics", desc: "High-end 3D and 2D animation." },
  { id: "04", title: "AI Content Creation", desc: "Next-gen generative media workflows." },
  { id: "05", title: "Creative Development", desc: "WebGL, Shaders, and creative coding." },
  { id: "06", title: "UI/UX Design", desc: "Frictionless digital user journeys." },
  { id: "07", title: "Video Editing", desc: "Cinematic post-production." },
  { id: "08", title: "Social Media Branding", desc: "Viral, high-impact digital presence." }
];

export default function Services() {
  return (
    <section id="services" className="relative w-full min-h-screen bg-black py-32 px-6 flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,240,255,0.05)_0%,rgba(0,0,0,1)_70%)] z-0 pointer-events-none" />
      
      <div className="relative z-10 w-full max-w-7xl">
        <h2 className="text-4xl md:text-7xl font-display uppercase tracking-widest mb-24 text-center">
          The <span className="text-brand-cyan">Laboratory</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: typeof services[0], index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Framer Motion values for 3D Tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  // Spotlight effect
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;
    
    setMousePos({ x: localX, y: localY });
    
    // Set 3D tilt values relative to center
    x.set(localX - rect.width / 2);
    y.set(localY - rect.height / 2);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative h-80 rounded-2xl bg-white/[0.02] border border-white/5 p-8 flex flex-col justify-between cursor-none"
      data-interactive
    >
      {/* Animated Neon Border on Hover */}
      <div 
        className={`absolute inset-0 rounded-2xl border-[2px] transition-colors duration-500 pointer-events-none z-0 ${isHovered ? 'border-brand-cyan/50' : 'border-transparent'}`} 
        style={{
          boxShadow: isHovered ? 'inset 0 0 30px rgba(0, 240, 255, 0.1)' : 'none'
        }}
      />

      {/* Holographic Glow Spotlight */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0 rounded-2xl overflow-hidden"
        style={{
          background: `radial-gradient(300px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 240, 255, 0.15), transparent 60%)`
        }}
      />

      {/* Content moved slightly forward in 3D space */}
      <div className="relative z-10 flex flex-col h-full justify-between pointer-events-none" style={{ transform: "translateZ(30px)" }}>
        <span className="text-xs font-mono text-white/30 group-hover:text-brand-cyan transition-colors duration-300">
          {service.id}
        </span>
        
        <div>
          <h4 className="text-2xl font-display text-white mb-3 group-hover:text-glow transition-all duration-300">
            {service.title}
          </h4>
          <p className="text-sm font-sans text-white/40 group-hover:text-white/80 transition-colors duration-300 leading-relaxed">
            {service.desc}
          </p>
        </div>
      </div>
      
      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-brand-cyan/0 group-hover:border-brand-cyan/100 transition-colors duration-300 rounded-tl-2xl" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-brand-cyan/0 group-hover:border-brand-cyan/100 transition-colors duration-300 rounded-br-2xl" />
    </motion.div>
  );
}
