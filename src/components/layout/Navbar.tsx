"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const menuItems = ["Home", "Services", "Work", "About", "Pricing", "Contact"];

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
    return () => unsubscribe();
  }, [scrollY]);

  // Increase glassmorphism blur and background opacity on scroll
  const blur = useTransform(scrollY, [0, 200], ["blur(0px)", "blur(12px)"]);
  const backgroundColor = useTransform(
    scrollY,
    [0, 200],
    ["rgba(5, 5, 5, 0)", "rgba(5, 5, 5, 0.6)"]
  );
  const border = useTransform(
    scrollY,
    [0, 200],
    ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.1)"]
  );

  return (
    <motion.header 
      className="fixed top-0 left-0 w-full z-40 flex items-center justify-between px-6 md:px-12 py-6 transition-all duration-300"
      style={{ backgroundColor, backdropFilter: blur, WebkitBackdropFilter: blur, borderBottomWidth: 1, borderColor: border }}
    >
      <div className="text-xl font-display uppercase tracking-widest text-white">
        Krea<span className="text-brand-cyan">/</span>C
      </div>

      <nav className="hidden md:flex gap-8">
        {menuItems.map((item, i) => (
          <a 
            key={i} 
            href={`#${item.toLowerCase()}`}
            className="text-xs font-mono uppercase tracking-widest text-white/60 hover:text-white transition-colors duration-300"
            data-interactive
          >
            {item}
          </a>
        ))}
      </nav>

      <button className="md:hidden flex flex-col gap-1.5" data-interactive>
        <span className="w-6 h-[1px] bg-white block" />
        <span className="w-4 h-[1px] bg-white block" />
        <span className="w-6 h-[1px] bg-white block" />
      </button>
    </motion.header>
  );
}
