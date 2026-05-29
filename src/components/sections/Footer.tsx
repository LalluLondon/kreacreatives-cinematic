"use client";

export default function Footer() {
  return (
    <footer className="w-full bg-black pt-32 pb-12 px-6 relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-16">
        
        {/* Brand */}
        <div className="flex flex-col">
          <h2 className="text-3xl md:text-5xl font-display uppercase tracking-tighter text-white mb-6">
            Krea<span className="text-brand-cyan">Creatives</span>
          </h2>
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-white/40 max-w-sm">
            Engineering digital universes for the next generation of visionary brands.
          </p>
        </div>

        {/* Minimal Grid Links */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24">
          <div className="flex flex-col gap-4">
            <h4 className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/30 mb-2">Social</h4>
            {['Twitter', 'Instagram', 'LinkedIn', 'Awwwards'].map((link) => (
              <a key={link} href="#" className="text-xs font-sans tracking-widest text-white/70 hover:text-brand-cyan transition-colors duration-300" data-interactive>
                {link}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/30 mb-2">Contact</h4>
            <a href="mailto:hello@kreacreatives.com" className="text-xs font-sans tracking-widest text-white/70 hover:text-brand-cyan transition-colors duration-300" data-interactive>
              hello@kreacreatives.com
            </a>
            <p className="text-xs font-sans tracking-widest text-white/50 mt-4">
              Los Angeles, CA<br/>
              Digital Realm
            </p>
          </div>
        </div>
      </div>

      {/* Glow Divider */}
      <div className="w-full max-w-7xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-brand-cyan/30 to-transparent mt-24 mb-8" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/30">
          © {new Date().getFullYear()} KreaCreatives. All Rights Reserved.
        </p>
        <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/30 hover:text-white transition-colors duration-300 cursor-none" data-interactive>
          Privacy Policy / Terms
        </p>
      </div>
    </footer>
  );
}
