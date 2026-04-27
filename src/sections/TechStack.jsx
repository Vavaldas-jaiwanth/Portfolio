import techStackData from '../content/techstack.json';

const TechStack = () => {
  const displayConfig = {
    "backend": {
      id: '01',
      title: 'Backend Core',
      icon: 'dns',
      color: 'text-primary',
      dotColor: 'bg-primary',
      bg: 'bg-primary/10',
      border: 'border-primary/30',
      glow: 'group-hover:shadow-[0_0_30px_rgba(93,202,165,0.1)]'
    },
    "frontend": {
      id: '02',
      title: 'Frontend Client',
      icon: 'devices',
      color: 'text-secondary', 
      dotColor: 'bg-secondary',
      bg: 'bg-secondary/10',
      border: 'border-secondary/30',
      glow: 'group-hover:shadow-[0_0_30px_rgba(255,185,93,0.1)]'
    },
    "databases": {
      id: '03',
      title: 'Data Storage',
      icon: 'database',
      color: 'text-[#AFA9EC]', 
      dotColor: 'bg-[#AFA9EC]',
      bg: 'bg-[#AFA9EC]/10',
      border: 'border-[#AFA9EC]/30',
      glow: 'group-hover:shadow-[0_0_30px_rgba(175,169,236,0.1)]'
    },
    "tools": {
      id: '04',
      title: 'DevOps & Tools',
      icon: 'build',
      color: 'text-[#38BDF8]', 
      dotColor: 'bg-[#38BDF8]',
      bg: 'bg-[#38BDF8]/10',
      border: 'border-[#38BDF8]/30',
      glow: 'group-hover:shadow-[0_0_30px_rgba(56,189,248,0.1)]'
    },
    "AI & cloud": {
      id: '05',
      title: 'AI & Cloud',
      icon: 'cloud',
      color: 'text-error', 
      dotColor: 'bg-error',
      bg: 'bg-error/10',
      border: 'border-error/30',
      glow: 'group-hover:shadow-[0_0_30px_rgba(255,180,171,0.1)]'
    }
  };

  const stackData = Object.entries(techStackData).map(([key, data]) => {
    return {
      ...(displayConfig[key] || {
        id: '99',
        title: key.toUpperCase(),
        icon: 'code',
        color: 'text-outline',
        dotColor: 'bg-outline',
        bg: 'bg-white/5',
        border: 'border-white/10',
        glow: 'group-hover:shadow-none'
      }),
      items: Array.isArray(data) ? data : []
    };
  });

  return (
    <section id="stack" className="flex flex-col gap-8 scroll-mt-24 relative">
      <div className="flex items-center gap-4 relative z-10">
        <h2 className="font-h2 text-[24px] font-semibold text-on-surface border-l-[3px] border-primary pl-[10px]">Technical Stack.</h2>
        <div className="h-[1px] bg-outline-variant flex-1"></div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-full max-h-96 bg-primary/5 blur-[120px] rounded-full pointer-events-none z-0"></div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
        {stackData.map((module) => (
          <div key={module.id} className={`bg-[#0d1220] border border-[#1e2d40] rounded-xl p-6 relative overflow-hidden group transition-all duration-500 hover:-translate-y-1 ${module.glow} hover:border-outline-variant`}>
            
            {/* Schematic Dot Grid Background */}
            <div className="absolute inset-0 opacity-[0.2] pointer-events-none z-0 transition-opacity duration-500 group-hover:opacity-[0.4]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.1) 1px, transparent 0)', backgroundSize: '16px 16px' }}></div>

            {/* Large Watermark ID */}
            <div className={`absolute -bottom-8 -right-4 text-[140px] font-black font-code-block opacity-[0.02] group-hover:opacity-[0.06] transition-opacity duration-500 pointer-events-none leading-none select-none`}>
              {module.id}
            </div>

            {/* Header */}
            <div className="flex items-center gap-4 mb-6 border-b border-[#1e2d40] pb-4 relative z-10">
              <div className={`w-10 h-10 rounded-lg ${module.bg} ${module.border} border flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500`}>
                <span className={`material-symbols-outlined ${module.color}`}>{module.icon}</span>
              </div>
              <div>
                <div className="text-[10px] text-outline tracking-widest font-code-block uppercase mb-1 flex items-center gap-2">
                  MODULE_{module.id}
                  <span className={`w-1.5 h-1.5 rounded-full ${module.dotColor} animate-pulse opacity-80`}></span>
                </div>
                <h3 className="font-h2 text-white font-bold tracking-wide text-sm uppercase">{module.title}</h3>
              </div>
            </div>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-2.5 relative z-10 mt-2">
              {module.items.map((item, idx) => (
                <div key={idx} className="group/item flex items-center gap-2 border border-[#1e2d40] bg-[#0a0e1a]/80 backdrop-blur px-3 py-1.5 rounded-md hover:bg-[#111827] transition-all duration-300 hover:-translate-y-0.5 shadow-sm hover:border-outline-variant hover:shadow-[0_4px_12px_rgba(0,0,0,0.5)] cursor-default">
                  <span className={`font-code-block text-[10px] text-outline opacity-40 transition-colors duration-300 group-hover/item:opacity-100 group-hover/item:${module.color}`}>
                    //
                  </span>
                  <span className="font-code-block text-[13px] text-on-surface-variant group-hover/item:text-white transition-colors">{item}</span>
                </div>
              ))}
            </div>

          </div>
        ))}
      </div>
    </section>
  );
};

export default TechStack;
