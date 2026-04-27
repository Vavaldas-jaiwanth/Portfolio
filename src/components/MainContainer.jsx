import { useState, useEffect } from 'react';
import Hero from '../sections/Hero';
import Metrics from '../sections/Metrics';
import CoreStrengths from '../sections/CoreStrengths';
import Projects from '../sections/Projects';
import Experience from '../sections/Experience';
import TechStack from '../sections/TechStack';
import Education from '../sections/Education';
import Contact from '../sections/Contact';
import FadeIn from './FadeIn';

const MainContainer = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTooltip, setShowTooltip] = useState(true);

  useEffect(() => {
    // Hide tooltip after 6 seconds
    const timer = setTimeout(() => setShowTooltip(false), 6000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      
      const sections = ['hero', 'strengths', 'projects', 'experience', 'stack', 'metrics', 'education', 'contact'];
      const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, '5': 4, '6': 5, '7': 6, '8': 7 };
      
      if (keyMap[e.key] !== undefined) {
        const targetId = sections[keyMap[e.key]];
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          setShowTooltip(false);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target;
    const totalScroll = scrollHeight - clientHeight;
    const currentProgress = totalScroll > 0 ? (scrollTop / totalScroll) * 100 : 0;
    setScrollProgress(currentProgress);
  };

  return (
    <>
      <div 
        className="fixed top-0 left-0 h-[2px] bg-primary z-[100] transition-all duration-150 ease-out shadow-[0_0_8px_rgba(93,202,165,0.8)]"
        style={{ width: `${scrollProgress}%` }}
      ></div>

      <div 
        className={`fixed bottom-8 right-8 bg-[#0d1220] border border-[#1e2d40] text-outline font-code-block text-[10px] px-3 py-1.5 rounded-full shadow-2xl transition-opacity duration-1000 z-50 flex items-center gap-2 ${showTooltip ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <span className="material-symbols-outlined text-[14px] text-primary animate-pulse">keyboard</span>
        tip: press 1-8 to navigate
      </div>
      
      <main 
        className="flex-1 overflow-y-auto overflow-x-hidden p-6 lg:p-12 scroll-smooth bg-transparent"
        onScroll={handleScroll}
      >
        <div className="max-w-[1440px] mx-auto w-full flex flex-col gap-24">
          <FadeIn><Hero /></FadeIn>
          <FadeIn><CoreStrengths /></FadeIn>
          <FadeIn><Projects /></FadeIn>
          <FadeIn><Experience /></FadeIn>
          <FadeIn><TechStack /></FadeIn>
          <FadeIn><Metrics /></FadeIn>
          <FadeIn><Education /></FadeIn>
          <FadeIn><Contact /></FadeIn>
        </div>
      </main>
    </>
  );
};

export default MainContainer;
