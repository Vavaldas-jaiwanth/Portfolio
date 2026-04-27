import { useState, useEffect } from 'react';
import heroData from '../content/hero.json';

const Navbar = ({ onOpenTerminal }) => {
  const [timeStr, setTimeStr] = useState('00:00:00');

  const [cpu, setCpu] = useState(14);
  const [mem, setMem] = useState(1.2);

  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      const formatter = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      setTimeStr(formatter.format(date));
    };

    updateTime();
    const clockInterval = setInterval(updateTime, 1000);
    
    const telemetryInterval = setInterval(() => {
      setCpu(Math.floor(Math.random() * (24 - 8 + 1)) + 8);
      setMem((Math.random() * (1.6 - 1.1) + 1.1).toFixed(1));
    }, 2500);

    return () => {
      clearInterval(clockInterval);
      clearInterval(telemetryInterval);
    };
  }, []);

  return (
    <header className="bg-[#0a0e1a] text-primary font-inter text-sm font-medium tracking-tight top-0 border-b border-[#1e2d40] flex justify-between items-center h-14 px-4 md:px-6 w-full z-40 transition-all duration-75 ease-in-out shrink-0">
      
      {/* Brand (Mobile only) */}
      <div className="md:hidden flex items-center gap-2">
        <span className="material-symbols-outlined text-primary text-[18px]">terminal</span>
        <span className="text-white font-black text-sm tracking-tight">JAIV_SYS</span>
      </div>

      {/* Telemetry (Tablet and up) */}
      <div className="hidden md:flex items-center gap-4 w-1/3">
        <div className="flex items-center gap-3 lg:gap-4 bg-[#111827] border border-[#1e2d40] shadow-inner rounded px-3 lg:px-4 py-1.5 w-auto max-w-sm select-none">
          <div className="flex items-center gap-2" title="CPU Load">
            <span className="material-symbols-outlined text-slate-500 text-[14px]">memory</span>
            <span className="text-[10px] text-slate-400 font-code-block tracking-wider w-[45px]">CPU <span className={`font-bold transition-colors ${cpu > 20 ? 'text-secondary' : 'text-primary'}`}>{cpu}%</span></span>
          </div>
          <div className="hidden lg:block w-px h-3 bg-[#1e2d40]"></div>
          <div className="hidden lg:flex items-center gap-2" title="Memory Usage">
            <span className="material-symbols-outlined text-slate-500 text-[14px]">storage</span>
            <span className="text-[10px] text-slate-400 font-code-block tracking-wider w-[55px]">MEM <span className="text-[#AFA9EC] font-bold">{mem}G</span></span>
          </div>
          <div className="hidden xl:block w-px h-3 bg-[#1e2d40]"></div>
          <div className="hidden xl:flex items-center gap-2" title="Network Latency">
            <span className="material-symbols-outlined text-slate-500 text-[14px]">wifi</span>
            <span className="text-[10px] text-slate-400 font-code-block tracking-wider">PING <span className="text-primary font-bold">12ms</span></span>
          </div>
        </div>
      </div>
      
      {/* Centered Name (Large screens only) */}
      <div className="absolute left-1/2 -translate-x-1/2 hidden xl:flex items-center justify-center animate-neon">
        <span className="text-[16px] font-black tracking-[0.2em] uppercase select-none" style={{ color: 'transparent', WebkitTextStroke: '1px var(--color-primary)' }}>
          {heroData.name}
        </span>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2 md:gap-4">
        
        {/* Status indicator */}
        <div className="flex items-center rounded border border-[#1e2d40] font-code-block text-[11px] tracking-wider shadow-inner overflow-hidden shrink-0">
          <div className="hidden sm:flex px-2 md:px-3 py-1.5 text-slate-300 items-center gap-1.5 md:gap-2 border-r border-[#1e2d40] bg-[#0d1220]">
            <span className="material-symbols-outlined text-[13px] text-slate-500">schedule</span>
            <span className="w-[60px] text-center">{timeStr}</span>
            <span className="hidden md:inline text-slate-500">IST</span>
          </div>
          <div className="px-2 md:px-3 py-1.5 flex items-center gap-1.5 md:gap-2 bg-primary/10 text-primary uppercase font-bold">
            <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(93,202,165,0.8)] animate-pulse"></div>
            <span className="hidden sm:inline">ONLINE</span>
            <span className="sm:hidden">ON</span>
          </div>
        </div>

        {/* Terminal Button */}
        <button 
          onClick={onOpenTerminal}
          className="flex items-center gap-1.5 md:gap-2 border border-primary/30 bg-primary/10 hover:bg-primary/20 text-primary px-2 md:px-3 py-1.5 rounded transition-all duration-150 group shrink-0"
          title="Open Terminal (Cmd + K)"
        >
          <span className="material-symbols-outlined text-[16px] group-hover:scale-110 transition-transform">terminal</span>
          <span className="hidden md:inline text-[10px] font-code-block font-bold">CMD+K</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
