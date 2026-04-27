import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import heroData from '../content/hero.json';
import TerminalBox from '../components/TerminalBox';

const Hero = () => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % heroData.roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  return (
    <section id="hero" className="pt-8 flex flex-col lg:flex-row gap-12 items-start justify-between min-h-[716px]">
      
      <div className="flex-1 flex flex-col gap-6 max-w-2xl">
        <div>
          <p className="font-code-block text-[14px] text-primary mb-2">&gt; whoami</p>
          <h1 className="font-h1 text-5xl md:text-6xl text-on-surface mb-2 tracking-tight">
            {heroData.name}
          </h1>
          <div className="h-[32px] md:h-[36px] flex items-center mb-2">
            <AnimatePresence mode="wait">
              <motion.h2 
                key={currentRoleIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="font-h2 text-[20px] md:text-[24px] text-on-surface-variant"
              >
                {heroData.roles[currentRoleIndex]}
              </motion.h2>
            </AnimatePresence>
          </div>
        </div>
        
        <p className="text-body-main font-body-main text-outline leading-relaxed">
          {heroData.description}
        </p>
        
        <div className="flex flex-wrap gap-3 mt-4">
          {heroData.badges.map((badge, index) => {
            const badgeColors = ['bg-secondary', 'bg-primary', 'bg-[#AFA9EC]'];
            const colorClass = badgeColors[index % badgeColors.length];
            return (
              <div key={index} className="border border-outline-variant bg-[#0d1117] px-4 py-2 rounded font-label-caps text-[12px] uppercase font-bold flex items-center gap-2 text-on-surface hover:border-primary transition-colors cursor-default">
                <span className={`w-2 h-2 rounded-full ${colorClass}`}></span> {badge}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-4 mt-6">
          <a 
            href="/Jaiwanth__Resume.pdf" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group relative flex items-center gap-2 bg-primary text-[#0a0e1a] px-6 py-3 rounded font-code-block font-bold text-[13px] uppercase tracking-wider overflow-hidden transition-transform hover:-translate-y-0.5 shadow-[0_0_15px_rgba(93,202,165,0.2)]"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
            <span className="material-symbols-outlined text-[18px] relative z-10">download</span>
            <span className="relative z-10">Download Resume</span>
          </a>
          
          <a 
            href="#contact" 
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center gap-2 border border-[#1e2d40] hover:border-primary/50 bg-[#0d1220] text-on-surface-variant hover:text-primary px-6 py-3 rounded font-code-block font-bold text-[13px] uppercase tracking-wider transition-all duration-300 hover:shadow-[0_0_15px_rgba(93,202,165,0.1)] hover:-translate-y-0.5"
          >
            <span className="material-symbols-outlined text-[18px]">terminal</span>
            <span>Init_Contact</span>
          </a>
        </div>
      </div>

      <TerminalBox />

    </section>
  );
};

export default Hero;
