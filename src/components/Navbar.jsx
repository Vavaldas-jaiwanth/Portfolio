import heroData from '../content/hero.json';

const Navbar = () => {
  return (
    <header className="bg-[#0a0e1a] text-primary font-inter text-sm font-medium tracking-tight top-0 border-b border-[#1e2d40] flex justify-between items-center h-14 px-6 w-full z-40 transition-all duration-75 ease-in-out shrink-0">
      <div className="flex items-center gap-4 w-1/3">
        <div className="flex items-center bg-[#111827] border border-[#1e2d40] rounded px-3 py-1.5 w-full max-w-sm">
          <span className="material-symbols-outlined text-slate-400 text-[18px] mr-2">search</span>
          <input className="bg-transparent border-none outline-none text-slate-300 w-full placeholder-slate-500 text-sm focus:ring-0 p-0" placeholder="Search documentation..." type="text" />
        </div>
      </div>
      
      <div className="text-lg font-black tracking-tighter text-primary uppercase absolute left-1/2 -translate-x-1/2 hidden lg:block">
        {heroData.name}
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 border border-[#1e2d40] bg-[#111827] px-3 py-1 rounded">
          <div className="w-2 h-2 rounded-full bg-[#10B981]"></div>
          <span className="text-xs text-slate-300 font-label-caps">SYS ONLINE</span>
        </div>
        <button className="hover:bg-[#111827] hover:text-white p-2 rounded text-primary transition-all duration-75 ease-in-out">
          <span className="material-symbols-outlined">sensors</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
