import React from 'react';

const Sidebar = () => {
  const navLinks = [
    { name: 'profile', id: 'hero', method: 'GET' },
    { name: 'strengths', id: 'strengths', method: 'GET' },
    { name: 'projects', id: 'projects', method: 'GET' },
    { name: 'experience', id: 'experience', method: 'GET' },
    { name: 'stack', id: 'stack', method: 'GET' },
    { name: 'metrics', id: 'metrics', method: 'GET' },
    { name: 'education', id: 'education', method: 'GET' }
  ];

  return (
    <nav className="hidden md:flex bg-[#0d1220] h-full w-64 flex-col border-r border-[#1e2d40] z-50 shrink-0">
      <div className="p-6 border-b border-[#1e2d40]">
        <div className="flex items-center gap-2 mb-1">
          <span className="material-symbols-outlined text-primary">terminal</span>
          <h1 className="text-primary font-black text-xl">VAVALDAS_OS</h1>
        </div>
        <p className="font-inter text-xs font-bold tracking-widest uppercase text-slate-500">v1.0.4-stable</p>
      </div>

      <div className="flex-1 overflow-y-auto py-4 flex flex-col gap-1">
        <p className="px-6 mb-2 font-inter text-xs font-bold tracking-widest uppercase text-slate-500">INTRODUCTION</p>
        
        {navLinks.map((link, index) => {
          const isActive = index === 0;
          return (
            <a 
              key={index} 
              href={`#${link.id}`} 
              className={`pl-4 py-2 hover:bg-[#141c2e] cursor-pointer flex items-center gap-3 ml-2 mr-4 rounded-r-DEFAULT transition-colors ${isActive ? 'border-l-[2px] border-primary bg-[#111827]' : 'border-l-[2px] border-transparent'}`}
            >
              <span className="bg-[#2a1f00] text-[#EF9F27] font-bold text-[9px] rounded-[3px] px-[6px] py-[1px] leading-tight shrink-0 tracking-wider">GET</span>
              <span className={`font-code-block text-[13px] ${isActive ? 'text-[#f0f6fc]' : 'text-[#6e7f96]'}`}>/{link.name}</span>
            </a>
          );
        })}
      </div>

      <div className="p-4 border-t border-[#1e2d40]">
        <div className="w-full flex items-center justify-center gap-2 mb-4">
          <span className="w-2 h-0.5 bg-[#1e2d40]"></span>
          <span className="w-2 h-0.5 bg-[#1e2d40]"></span>
          <span className="w-2 h-0.5 bg-[#1e2d40]"></span>
        </div>
        <a href="#contact" className="pl-4 py-2 hover:bg-[#141c2e] cursor-pointer flex items-center gap-3 ml-2 mr-4 rounded-r-DEFAULT transition-colors border-l-[2px] border-transparent">
          <span className="bg-[#002a1e] text-[#5DCAA5] font-bold text-[9px] rounded-[3px] px-[6px] py-[1px] leading-tight shrink-0 tracking-wider">POST</span>
          <span className="font-code-block text-[13px] text-[#6e7f96]">/contact</span>
        </a>
      </div>
    </nav>
  );
};

export default Sidebar;
