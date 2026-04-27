import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import projectsData from '../content/projects.json';

const Sidebar = () => {
  const location = useLocation();
  const isProjectsPage = location.pathname === '/projects';
  const defaultLinks = [
    { name: 'profile', id: 'hero', type: 'dir' },
    { name: 'strengths', id: 'strengths', type: 'dir' },
    { name: 'projects', id: 'projects', type: 'dir' },
    { name: 'experience', id: 'experience', type: 'dir' },
    { name: 'stack', id: 'stack', type: 'dir' },
    { name: 'metrics', id: 'metrics', type: 'dir' },
    { name: 'education', id: 'education', type: 'dir' }
  ];

  const projectLinks = projectsData.map(p => ({
    name: p.name.toLowerCase().replace(/ /g, '-'),
    id: p.name.toLowerCase().replace(/ /g, '-'),
    type: 'dir'
  }));

  const navLinks = isProjectsPage ? projectLinks : defaultLinks;

  const [activeSection, setActiveSection] = useState(() => {
    if (location.hash) return location.hash.replace('#', '');
    return isProjectsPage ? (projectLinks[0]?.id || '') : 'hero';
  });

  useEffect(() => {
    if (!location.hash) {
      setActiveSection(isProjectsPage ? (projectLinks[0]?.id || '') : 'hero');
    }
  }, [location.pathname, isProjectsPage]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );

    // Give DOM a moment to render sections
    const timeoutId = setTimeout(() => {
      navLinks.forEach((link) => {
        const el = document.getElementById(link.id);
        if (el) observer.observe(el);
      });
      if (!isProjectsPage) {
        const contactEl = document.getElementById('contact');
        if (contactEl) observer.observe(contactEl);
      }
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, [navLinks, isProjectsPage, location.pathname]);

  return (
    <nav className="hidden md:flex bg-[#0d1220] h-full w-64 flex-col border-r border-[#1e2d40] z-50 shrink-0">
      <div className="p-6 border-b border-[#1e2d40] bg-[#0a0e1a]/50 relative overflow-hidden">
        {/* Subtle Background Glow */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 blur-[40px] rounded-full pointer-events-none"></div>
        
        {/* Status Row */}
        <div className="flex items-center justify-between mb-5 relative z-10">
          <div className="flex items-center gap-1.5 px-2 py-1 bg-primary/10 border border-primary/20 rounded-md">
            <div className="w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_5px_rgba(93,202,165,0.8)] animate-pulse"></div>
            <span className="text-[9px] font-code-block text-primary uppercase tracking-widest leading-none mt-px">Connected</span>
          </div>
          <span className="text-[10px] font-code-block text-slate-500">v1.0.4</span>
        </div>

        {/* Main Brand Area */}
        <Link to="/" className="flex items-center gap-3 relative z-10 group block cursor-pointer">
          <div className="w-10 h-10 rounded-lg bg-[#0d1220] border border-[#1e2d40] flex items-center justify-center shadow-inner shrink-0 group-hover:border-primary/50 transition-colors">
            <span className="material-symbols-outlined text-primary text-[20px]">terminal</span>
          </div>
          <div className="flex flex-col">
            <h1 className="text-white font-black text-lg leading-none tracking-tight mb-1 group-hover:text-primary transition-colors">JAIV_SYS</h1>
            <p className="text-[#6e7f96] font-code-block text-[9px] uppercase tracking-widest">Root Workspace</p>
          </div>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto py-4 flex flex-col gap-1">
        
        {isProjectsPage && (
          <div className="mb-4 px-4">
            <Link to="/" className="w-full flex items-center justify-center gap-2 border border-primary/30 bg-primary/10 hover:bg-primary/20 text-primary px-3 py-2 rounded transition-all duration-150">
              <span className="font-code-block text-[11px] font-bold tracking-wider">cd ..</span>
            </Link>
          </div>
        )}

        <p className="px-6 mb-2 font-inter text-xs font-bold tracking-widest uppercase text-slate-500">
          {isProjectsPage ? 'ACTIVE_PROJECTS' : 'INTRODUCTION'}
        </p>
        
        {navLinks.map((link, index) => {
          const isActive = activeSection === link.id;
          return (
            <a 
              key={index} 
              href={`#${link.id}`} 
              onClick={() => setActiveSection(link.id)}
              className={`pl-4 py-2 hover:bg-[#141c2e] cursor-pointer flex items-center gap-3 ml-2 mr-4 rounded-r-DEFAULT transition-colors ${isActive ? 'border-l-[2px] border-primary bg-[#111827]' : 'border-l-[2px] border-transparent'}`}
            >
              <span className="bg-[#2a1f00] text-[#EF9F27] font-bold text-[9px] rounded-[3px] px-[6px] py-[1px] leading-tight shrink-0 tracking-wider">{link.type}</span>
              <span className={`font-code-block text-[13px] ${isActive ? 'text-[#f0f6fc]' : 'text-[#6e7f96]'}`}>/{link.name}</span>
            </a>
          );
        })}
      </div>

      {!isProjectsPage && (
        <div className="p-4 border-t border-[#1e2d40]">
          <div className="w-full flex items-center justify-center gap-2 mb-4">
            <span className="w-2 h-0.5 bg-[#1e2d40]"></span>
            <span className="w-2 h-0.5 bg-[#1e2d40]"></span>
            <span className="w-2 h-0.5 bg-[#1e2d40]"></span>
          </div>
          <a 
            href="#contact" 
            onClick={() => setActiveSection('contact')}
            className={`pl-4 py-2 hover:bg-[#141c2e] cursor-pointer flex items-center gap-3 ml-2 mr-4 rounded-r-DEFAULT transition-colors ${activeSection === 'contact' ? 'border-l-[2px] border-primary bg-[#111827]' : 'border-l-[2px] border-transparent'}`}
          >
            <span className="bg-[#002a1e] text-[#5DCAA5] font-bold text-[9px] rounded-[3px] px-[6px] py-[1px] leading-tight shrink-0 tracking-wider">exe</span>
            <span className={`font-code-block text-[13px] ${activeSection === 'contact' ? 'text-[#f0f6fc]' : 'text-[#6e7f96]'}`}>./contact.sh</span>
          </a>
        </div>
      )}
    </nav>
  );
};

export default Sidebar;
