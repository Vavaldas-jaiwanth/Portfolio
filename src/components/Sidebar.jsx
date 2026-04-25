import React from 'react';

const Sidebar = () => {
  const navLinks = [
    { name: 'hero', icon: 'person' },
    { name: 'metrics', icon: 'bar_chart' },
    { name: 'strengths', icon: 'bolt' },
    { name: 'projects', icon: 'folder_special' },
    { name: 'experience', icon: 'history' },
    { name: 'stack', icon: 'layers' },
    { name: 'education', icon: 'school' },
    { name: 'contact', icon: 'alternate_email' }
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
        {navLinks.map((link, index) => (
          <a 
            key={index} 
            href={`#${link.name}`} 
            className={`pl-4 py-2 hover:bg-[#1e2d40] hover:text-primary cursor-pointer active:opacity-80 flex items-center gap-3 ml-2 mr-4 rounded-r-DEFAULT font-label-caps text-label-caps transition-colors ${index === 0 ? 'border-l-2 border-primary text-white bg-[#111827]' : 'text-slate-500 border-l-2 border-transparent'}`}
          >
            <span className="material-symbols-outlined text-[18px]">{link.icon}</span>
            /{link.name}
          </a>
        ))}
      </div>

      <div className="p-4 border-t border-[#1e2d40]">
        <a href="#contact" className="block w-full bg-primary text-black text-center py-3 font-label-caps text-label-caps hover:bg-opacity-90 transition-opacity">
          CONTACT ME
        </a>
      </div>
    </nav>
  );
};

export default Sidebar;
