"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Starter",
    price: "$5k",
    desc: "Essential digital architecture for emerging brands.",
    features: ["Landing Page", "Basic Branding", "Motion Elements", "Responsive Design"]
  },
  {
    name: "Pro",
    price: "$15k",
    desc: "Comprehensive immersive experiences for established companies.",
    features: ["Multi-page Website", "Full Branding", "Premium Animations", "SEO Optimization", "CMS Integration"]
  },
  {
    name: "Elite",
    price: "Custom",
    desc: "Unrestricted creative engineering. A truly bespoke digital universe.",
    features: ["Full Creative Direction", "Advanced Motion Experience", "3D Interactions", "AI Integrations", "Premium Support", "Custom Strategy"]
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="w-full min-h-screen bg-black py-32 px-6 flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Subtle Depth Fog */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black to-black opacity-90 pointer-events-none z-0" />

      <div className="relative z-10 w-full max-w-7xl">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-7xl font-display uppercase tracking-tighter text-white">
            Investment
          </h2>
          <p className="mt-6 text-sm font-mono uppercase tracking-widest text-white/40">
            Partner with us to engineer the future.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {plans.map((plan, i) => (
            <HoverCard key={i} plan={plan} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function HoverCard({ plan, index }: { plan: typeof plans[0], index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const isElite = plan.name === "Elite";

  return (
    <motion.div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, delay: index * 0.2, ease: "easeOut" }}
      whileHover={{ scale: 1.02 }}
      className={`relative p-10 flex flex-col group overflow-hidden border border-white/10 bg-black/50 backdrop-blur-md rounded-2xl ${isElite ? 'lg:-translate-y-8 lg:scale-105 shadow-[0_0_50px_rgba(0,240,255,0.05)]' : ''}`}
      data-interactive
    >
      {/* Holographic Spotlight */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"
        style={{
          background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 255, 255, 0.05), transparent 40%)`
        }}
      />
      
      {/* Subtle border glow for elite */}
      {isElite && <div className="absolute inset-0 border border-brand-cyan/20 rounded-2xl pointer-events-none" />}
      
      <h4 className="text-sm font-mono uppercase tracking-widest text-white/50 mb-2 relative z-10 group-hover:text-white transition-colors duration-300">{plan.name}</h4>
      <div className={`text-4xl md:text-5xl font-display mb-8 relative z-10 ${isElite ? 'text-brand-cyan text-glow' : 'text-white'}`}>{plan.price}</div>
      <p className="text-white/40 text-sm mb-12 flex-grow relative z-10 leading-relaxed">{plan.desc}</p>
      
      <ul className="space-y-4 mb-12 relative z-10">
        {plan.features.map((feature, j) => (
          <li key={j} className="text-xs font-mono uppercase tracking-widest flex items-center border-b border-white/5 pb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-white/20 mr-4 group-hover:bg-brand-cyan transition-colors duration-500" />
            <span className="text-white/70">{feature}</span>
          </li>
        ))}
      </ul>
      
      <button className="w-full py-5 text-xs font-mono tracking-[0.2em] uppercase border border-white/20 hover:border-white hover:bg-white hover:text-black transition-all duration-500 relative z-10" data-interactive>
        Initiate Sequence
      </button>
    </motion.div>
  );
}
