import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import projectsData from '../content/projects.json';
import SpotlightCard from '../components/SpotlightCard';

const Projects = () => {
  const navigate = useNavigate();
  const featured = projectsData[0];
  const secondary = projectsData[1];

  const handleNavigate = (projectName) => {
    const id = projectName ? projectName.toLowerCase().replace(/ /g, '-') : null;
    navigate('/projects', { state: { expandId: id } });
  };

  return (
    <section id="projects" className="flex flex-col gap-8 scroll-mt-24">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4"
      >
        <h2 className="font-h2 text-[24px] font-semibold text-on-surface border-l-[3px] border-primary pl-[10px]">Projects.</h2>
        <div className="h-[1px] bg-outline-variant flex-1"></div>
      </motion.div>
      
      <div className="flex flex-col gap-4">
        
        {/* Top Row - Featured */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-full"
        >
          <SpotlightCard className="w-full border border-outline-variant p-8 flex flex-col hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_0_30px_rgba(93,202,165,0.15)] transition-all duration-300 rounded-xl bg-[#0a0e1a] relative overflow-hidden group/featured">
            
            {/* Featured Background Glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-[80px] -mr-20 -mt-20 pointer-events-none transition-opacity duration-500 group-hover/featured:bg-primary/20"></div>

            <div className="flex justify-between items-center mb-6">
              <span className="text-[11px] font-bold text-[#EF9F27] bg-[#2a1f00] px-3 py-1 rounded border border-[#EF9F27]/30 uppercase tracking-widest z-10 shadow-[0_0_10px_rgba(239,159,39,0.2)]">
                FEATURED · 01
              </span>
              <span className="text-[10px] font-bold text-primary bg-[#002a1e] px-2 py-0.5 rounded border border-primary/20 uppercase tracking-widest z-10">
                SIH RUNNER-UP
              </span>
            </div>
            
            <div className="flex items-center gap-4 mb-6 z-10">
              <h3 className="font-h1 text-[28px] text-white font-bold tracking-tight">{featured.name}</h3>
              <div className="flex items-center gap-3">
                {featured.github && (
                  <a href={featured.github} target="_blank" rel="noreferrer" className="text-outline hover:text-primary transition-colors flex items-center justify-center" title="View Source">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                  </a>
                )}
                {featured.demo && (
                  <a href={featured.demo} target="_blank" rel="noreferrer" className="text-outline hover:text-primary transition-colors flex items-center justify-center mt-[1px]" title="Live Demo">
                    <span className="material-symbols-outlined text-[24px]">play_circle</span>
                  </a>
                )}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 z-10">
              {featured.metrics?.map((metric, idx) => (
                <div key={idx} className="bg-[#111827]/60 border border-[#1e2d40] rounded-lg p-4 flex flex-col justify-center group-hover/featured:border-primary/30 transition-colors backdrop-blur-sm">
                  <span className="text-[10px] text-primary uppercase tracking-wider font-bold mb-1">Metric 0{idx + 1}</span>
                  <span className="text-sm text-on-surface-variant leading-snug">{metric}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-end mt-auto pt-4 border-t border-outline-variant/30 z-10">
              <div className="flex flex-wrap gap-2">
                {featured.tech?.map((t, idx) => (
                  <span key={idx} className="text-[11px] font-code-block text-outline border border-outline-variant px-3 py-1 rounded bg-[#0d1117]">{t}</span>
                ))}
              </div>
              <button onClick={() => handleNavigate(featured.name)} className="text-[13px] font-bold text-primary hover:text-[#8af7cf] transition-all whitespace-nowrap hidden sm:flex items-center gap-1 hover:gap-2">
                View Full Details <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
              </button>
            </div>
            <button onClick={() => handleNavigate(featured.name)} className="text-sm font-bold text-primary hover:text-[#8af7cf] transition-colors mt-4 sm:hidden text-left z-10">View Full Details →</button>
          </SpotlightCard>
        </motion.div>

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row gap-4">
          
          {/* Left Card - Secondary Project */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full md:w-1/2"
          >
            <SpotlightCard className="h-full border border-outline-variant p-6 flex flex-col hover:-translate-y-1 hover:border-[#AFA9EC]/40 hover:shadow-[0_0_20px_rgba(175,169,236,0.15)] transition-all duration-300 rounded-xl bg-[#0d1117] group/card relative overflow-hidden">
              
              {/* Colorful Glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#AFA9EC]/5 rounded-full blur-[60px] -mr-10 -mt-10 pointer-events-none opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 group-hover/card:bg-[#AFA9EC]/15"></div>
              <div className="flex justify-between items-start mb-4 z-10">
                <div className="text-[10px] font-bold text-outline opacity-70 tracking-widest uppercase w-max">
                  INDEX_02
                </div>
                <div className="flex items-center gap-3">
                  {secondary.github && (
                    <a href={secondary.github} target="_blank" rel="noreferrer" className="text-outline hover:text-white transition-colors flex items-center justify-center" title="View Source">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                    </a>
                  )}
                  {secondary.demo && (
                    <a href={secondary.demo} target="_blank" rel="noreferrer" className="text-outline hover:text-white transition-colors flex items-center justify-center mt-[1px]" title="Live Demo">
                      <span className="material-symbols-outlined text-[18px]">play_circle</span>
                    </a>
                  )}
                </div>
              </div>
              
              <h3 className="font-h1 text-lg text-white font-bold mb-4 z-10">{secondary.name}</h3>
              
              <div className="flex flex-col gap-3 mb-6 flex-1 z-10">
                {secondary.metrics?.slice(0, 2).map((metric, idx) => (
                  <div key={idx} className="flex flex-col gap-1 border-l border-outline-variant pl-3">
                    <span className="text-[13px] text-on-surface-variant font-body-main leading-tight">{metric}</span>
                  </div>
                ))}
              </div>
              
              <div className="flex flex-wrap gap-2 mb-6 z-10 mt-auto">
                {secondary.tech?.slice(0, 3).map((t, idx) => (
                  <span key={idx} className="text-[11px] font-code-block text-outline border border-[#1e2d40] px-2.5 py-0.5 rounded bg-[#0a0e1a]">{t}</span>
                ))}
              </div>
              
              <button onClick={() => handleNavigate(secondary.name)} className="text-[13px] font-bold text-primary hover:text-[#8af7cf] transition-all text-left z-10 flex items-center gap-1 group-hover/card:gap-2 w-max">
                View Details <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
              </button>
            </SpotlightCard>
          </motion.div>

          {/* Right Card - Teaser */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="w-full md:w-1/2"
          >
            <SpotlightCard className="h-full border border-dashed border-[#1e2d40] rounded-[10px] bg-[#0d1117] flex flex-col hover:border-outline-variant transition-all hover:bg-[#111827]">
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6 gap-4 z-10 w-full h-full">
                <p className="text-[14px] text-outline font-medium">+ 1 more project</p>
                <button onClick={() => handleNavigate(null)} className="bg-primary/10 border border-primary/20 text-primary px-4 py-2 rounded text-[13px] font-bold hover:bg-primary/20 transition-colors">
                  View All Projects →
                </button>
              </div>
            </SpotlightCard>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Projects;
