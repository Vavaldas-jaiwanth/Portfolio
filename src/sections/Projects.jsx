import projectsData from '../content/projects.json';

const Projects = () => {
  const featured = projectsData[0];
  const secondary = projectsData[1];

  return (
    <section id="projects" className="flex flex-col gap-8 scroll-mt-24">
      <div className="flex items-center gap-4">
        <h2 className="font-h2 text-[24px] font-semibold text-on-surface border-l-[3px] border-primary pl-[10px]">Projects.</h2>
        <div className="h-[1px] bg-outline-variant flex-1"></div>
      </div>
      
      <div className="flex flex-col gap-4">
        
        {/* Top Row - Featured */}
        <div className="w-full border border-outline-variant p-6 flex flex-col hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(93,202,165,0.2)] transition-all duration-300 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(93, 202, 165, 0.05), transparent)' }}>
          <div className="flex justify-between items-center mb-4">
            <span className="text-[10px] font-bold text-[#EF9F27] bg-[#2a1f00] px-2 py-0.5 rounded uppercase tracking-widest">
              FEATURED · 01
            </span>
            <span className="text-[10px] font-bold text-primary bg-[#002a1e] px-2 py-0.5 rounded uppercase tracking-widest">
              SIH RUNNER-UP
            </span>
          </div>
          
          <h3 className="font-h1 text-[20px] text-white font-bold mb-4">{featured.name}</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="flex flex-col gap-1 border-l border-outline-variant/30 pl-3">
              <span className="text-[10px] text-outline uppercase tracking-wider font-bold">PROBLEM</span>
              <span className="text-sm text-on-surface-variant leading-snug">Disaster response latency and lack of precise real-time geo-tracking.</span>
            </div>
            <div className="flex flex-col gap-1 border-l border-outline-variant/30 pl-3">
              <span className="text-[10px] text-outline uppercase tracking-wider font-bold">BUILT</span>
              <span className="text-sm text-on-surface-variant leading-snug">Full-stack web platform with live maps, WebSocket alerts, and role-based access.</span>
            </div>
            <div className="flex flex-col gap-1 border-l border-outline-variant/30 pl-3">
              <span className="text-[10px] text-primary uppercase tracking-wider font-bold flex items-center gap-1"><span className="text-[14px] mt-[-2px]">⚡</span> IMPACT</span>
              <span className="text-sm text-on-surface-variant leading-snug">{featured.impact}</span>
            </div>
          </div>

          <div className="flex justify-between items-end mt-auto pt-4 border-t border-outline-variant/30">
            <div className="flex flex-wrap gap-2">
              <span className="text-[11px] font-code-block text-outline border border-outline-variant px-2.5 py-0.5 rounded bg-[#0d1117]">Node.js</span>
              <span className="text-[11px] font-code-block text-outline border border-outline-variant px-2.5 py-0.5 rounded bg-[#0d1117]">React</span>
              <span className="text-[11px] font-code-block text-outline border border-outline-variant px-2.5 py-0.5 rounded bg-[#0d1117]">Socket.io</span>
              <span className="text-[11px] font-code-block text-outline border border-outline-variant px-2.5 py-0.5 rounded bg-[#0d1117]">MongoDB</span>
            </div>
            <a href="#" className="text-sm font-bold text-primary hover:text-[#8af7cf] transition-colors whitespace-nowrap hidden sm:block">View Full Details →</a>
          </div>
          <a href="#" className="text-sm font-bold text-primary hover:text-[#8af7cf] transition-colors mt-4 sm:hidden">View Full Details →</a>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row gap-4">
          
          {/* Left Card - Secondary Project */}
          <div className="w-full md:w-1/2 border border-outline-variant p-6 flex flex-col hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(93,202,165,0.1)] transition-all duration-300 rounded-xl bg-[#0d1117]">
            <div className="text-[10px] font-bold text-outline mb-3 tracking-widest opacity-80 uppercase w-max">
              INDEX_02
            </div>
            <h3 className="font-h1 text-lg text-white font-bold mb-2">{secondary.name}</h3>
            <p className="font-body-main text-sm text-outline mb-6 flex-1">
              {secondary.description}
            </p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-[11px] font-code-block text-outline border border-outline-variant px-2.5 py-0.5 rounded bg-[#0a0e1a]/50">Python</span>
              <span className="text-[11px] font-code-block text-outline border border-outline-variant px-2.5 py-0.5 rounded bg-[#0a0e1a]/50">Scikit-learn</span>
              <span className="text-[11px] font-code-block text-outline border border-outline-variant px-2.5 py-0.5 rounded bg-[#0a0e1a]/50">Streamlit</span>
            </div>
            
            <a href="#" className="text-sm font-bold text-primary hover:text-[#8af7cf] transition-colors mt-auto">View Details →</a>
          </div>

          {/* Right Card - Teaser */}
          <div className="w-full md:w-1/2 border border-dashed border-[#1e2d40] rounded-[10px] bg-[#0d1117] flex flex-col items-center justify-center p-6 gap-4 hover:border-outline-variant transition-all hover:bg-[#111827]">
            <p className="text-[14px] text-outline font-medium">+ 1 more project</p>
            <a href="#" className="bg-primary/10 border border-primary/20 text-primary px-4 py-2 rounded text-sm font-bold hover:bg-primary/20 transition-colors">
              View All Projects →
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Projects;
