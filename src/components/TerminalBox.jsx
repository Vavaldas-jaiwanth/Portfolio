const TerminalBox = ({ lines }) => {
  return (
    <div className="w-full lg:w-[500px] rounded-xl overflow-hidden flex flex-col shrink-0 shadow-2xl transition-all duration-500 hover:shadow-primary/20 hover:-translate-y-1 relative group bg-[#0d1220] border border-primary/20 hover:border-primary/40 backdrop-blur-sm">
      
      {/* Glossy top highlight */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
      
      {/* Top Bar */}
      <div className="h-10 border-b border-primary/10 bg-white/5 flex items-center px-4 gap-2 backdrop-blur-md">
        <div className="w-3 h-3 rounded-full bg-error/90 shadow-[0_0_8px_rgba(255,180,171,0.4)]"></div>
        <div className="w-3 h-3 rounded-full bg-secondary/90 shadow-[0_0_8px_rgba(255,185,93,0.4)]"></div>
        <div className="w-3 h-3 rounded-full bg-primary/90 shadow-[0_0_8px_rgba(122,230,192,0.4)]"></div>
        <div className="ml-auto flex items-center gap-2 px-2 py-0.5 rounded bg-black/20 border border-white/5">
          <span className="material-symbols-outlined text-[12px] text-outline">terminal</span>
          <span className="font-code-block text-[10px] text-outline tracking-wider">bash -- sys_status</span>
        </div>
      </div>
      
      {/* Terminal Content */}
      <div className="p-6 font-code-block text-[14px] text-on-surface-variant flex flex-col gap-2 text-left relative z-10 leading-relaxed overflow-x-auto min-h-[300px]">
        {lines.map((line, index) => {
          if (line.includes("system_ready:")) {
            return (
              <div key={index} className="mt-4 p-3 rounded bg-primary/5 border border-primary/10 flex items-start gap-3">
                <span className="text-secondary font-bold whitespace-nowrap mt-0.5">system_ready:</span> 
                <span className="text-on-surface">{line.replace("system_ready:", "").trim()}</span>
              </div>
            );
          }
          if (line.includes("initializing")) {
            return <p key={index}><span className="text-primary font-medium">{line}</span> <span className="text-primary/70 animate-pulse">[OK]</span></p>;
          }
          if (line.includes("loading_skills")) {
            return <p key={index} className="mt-2"><span className="text-[#AFA9EC] font-medium">{line}</span></p>;
          }
          if (line.startsWith("-")) {
            return (
              <p key={index} className="pl-4 flex items-center gap-2 text-outline group-hover:text-on-surface-variant transition-colors">
                <span className="text-primary/50 text-[10px]">▹</span>
                {line.replace("-", "").trim()}
              </p>
            );
          }
          return (
            <p key={index} className="text-outline">
              {line}
            </p>
          );
        })}
        <p className="mt-2"><span className="w-2 h-4 bg-primary inline-block blink align-middle"></span></p>
      </div>

    </div>
  );
};

export default TerminalBox;
