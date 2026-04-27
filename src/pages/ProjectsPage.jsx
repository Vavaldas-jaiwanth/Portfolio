import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import projectsData from '../content/projects.json';

const ProjectsPage = () => {
  const location = useLocation();
  const [expandedId, setExpandedId] = useState(location.state?.expandId || null);

  useEffect(() => {
    if (location.state?.expandId) {
      setTimeout(() => {
        const el = document.getElementById(location.state.expandId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      
      // Clear the state so refreshing doesn't force re-expansion
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const toggleExpand = (id) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  return (
    <main className="flex-1 overflow-y-auto bg-transparent scroll-smooth">
      <div className="max-w-6xl mx-auto px-6 lg:px-12 py-16 pb-32 flex flex-col gap-12">
        
        {/* Page Header */}
        <div className="border-b border-[#1e2d40] pb-6 mb-4">
          <p className="font-code-block text-[14px] text-primary mb-2">&gt; cd projects/</p>
          <h1 className="font-h1 text-4xl md:text-5xl text-on-surface tracking-tight">
            ACTIVE_PROJECTS
          </h1>
          <p className="text-on-surface-variant font-code-block mt-4 max-w-2xl text-[14px] leading-relaxed">
            A comprehensive log of active systems, deployed architecture, and engineering impact. Select a module to decrypt detailed logs.
          </p>
        </div>

        {/* Projects List */}
        <div className="flex flex-col gap-6">
          {projectsData.map((project, index) => {
            const id = project.name.toLowerCase().replace(/ /g, '-');
            const isExpanded = expandedId === id;

            return (
              <motion.section 
                key={id} 
                id={id} 
                className="relative scroll-mt-24 group"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <div className={`relative z-10 flex flex-col border transition-all duration-300 rounded-xl overflow-hidden ${isExpanded ? 'border-primary/50 shadow-[0_0_40px_rgba(93,202,165,0.1)] bg-[#0d1220]' : 'border-[#1e2d40] hover:border-primary/40 bg-[#0a0e1a]/80 hover:bg-[#0d1220] backdrop-blur-sm'}`}>
                  
                  {/* Top Edge Highlight */}
                  <div className={`h-1 w-full transition-colors duration-500 ${isExpanded ? 'bg-primary shadow-[0_0_10px_rgba(93,202,165,0.8)]' : 'bg-transparent group-hover:bg-primary/30'}`}></div>

                  <div className="p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex-1 flex flex-col gap-3">
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-mono text-[#6e7f96] uppercase tracking-widest bg-[#111827] px-2 py-0.5 rounded border border-[#1e2d40]">{'SYS_NODE_0' + (index + 1)}</span>
                        <span className={`w-1.5 h-1.5 rounded-full ${project.status === 'ACTIVE' ? 'bg-primary animate-pulse shadow-[0_0_8px_rgba(93,202,165,0.8)]' : 'bg-error shadow-[0_0_8px_rgba(255,180,171,0.8)]'}`}></span>
                        <span className={`font-code-block text-[10px] uppercase tracking-widest ${project.status === 'ACTIVE' ? 'text-primary' : 'text-error'}`}>
                          {project.status || 'ACTIVE'}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <h2 className="font-h1 text-3xl text-white tracking-tight">{project.name}</h2>
                        <div className="flex items-center gap-3">
                          {project.github && (
                            <a href={project.github} target="_blank" rel="noreferrer" className="text-outline hover:text-white transition-colors flex items-center justify-center" title="View Source">
                              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                            </a>
                          )}
                          {project.demo && (
                            <a href={project.demo} target="_blank" rel="noreferrer" className="text-outline hover:text-primary transition-colors flex items-center justify-center mt-[1px]" title="Live Demo">
                              <span className="material-symbols-outlined text-[22px]">play_circle</span>
                            </a>
                          )}
                        </div>
                      </div>
                      
                      <p className="text-on-surface-variant font-body-main max-w-3xl leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                    
                    <button 
                      onClick={() => toggleExpand(id)}
                      className={`shrink-0 flex items-center justify-center gap-3 border px-6 py-4 rounded-lg font-code-block text-[12px] uppercase font-bold tracking-widest transition-all duration-300 w-full md:w-auto ${isExpanded ? 'bg-primary text-[#0a0e1a] border-primary shadow-[0_0_20px_rgba(93,202,165,0.3)] hover:bg-[#8af7cf]' : 'bg-[#111827] border-[#1e2d40] text-primary hover:border-primary/50 hover:bg-primary/5 hover:-translate-y-1'}`}
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        {isExpanded ? 'lock_open' : 'lock'}
                      </span>
                      <span>{isExpanded ? 'CLOSE_LOG' : 'DECRYPT_LOG'}</span>
                    </button>
                  </div>

                  {/* Expanded Content */}
                  <div className={`overflow-hidden transition-all duration-500 ease-in-out px-6 md:px-8 ${isExpanded ? 'max-h-[2500px] opacity-100 pb-8' : 'max-h-0 opacity-0 pb-0'}`}>
                    <div className="bg-[#080b14] border border-[#1e2d40] rounded-lg p-0 font-code-block text-[13px] overflow-hidden flex flex-col shadow-inner mt-4">
                      
                      {/* Top Bar of Log */}
                      <div className="bg-[#111827] border-b border-[#1e2d40] px-4 py-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="material-symbols-outlined text-primary text-[16px]">terminal</span>
                          <span className="text-on-surface-variant text-[11px] tracking-widest uppercase">system_log --detail --project="{project.name}"</span>
                        </div>
                        <div className="flex gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-error/80"></span>
                          <span className="w-2.5 h-2.5 rounded-full bg-secondary/80"></span>
                          <span className="w-2.5 h-2.5 rounded-full bg-primary/80"></span>
                        </div>
                      </div>
                      
                      <div className="p-6 lg:p-8 flex flex-col gap-10">
                        
                        {/* Links Row */}
                        {(project.architecture_link || project.demo) && (
                          <div className="flex flex-wrap gap-4 border-b border-[#1e2d40] pb-6 items-center">
                            {project.architecture_link && (
                              <a href={project.architecture_link} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-secondary hover:text-[#ffca80] transition-colors border border-secondary/30 bg-secondary/10 px-3 py-1.5 rounded">
                                <span className="material-symbols-outlined text-[14px]">account_tree</span>
                                Architecture Diagram
                              </a>
                            )}
                            
                            {project.demo && (
                              <a href={project.demo} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-primary hover:text-[#0a0e1a] transition-colors border border-primary bg-primary/10 hover:bg-primary px-4 py-1.5 rounded ml-auto font-bold shadow-[0_0_15px_rgba(93,202,165,0.2)]">
                                <span className="material-symbols-outlined text-[16px]">play_arrow</span>
                                Live Demo
                              </a>
                            )}
                          </div>
                        )}

                        {/* Detailed Blocks */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                          
                          {/* Left Column */}
                          <div className="flex flex-col gap-10">
                            
                            {/* Problem Statement */}
                            <div className="flex flex-col gap-3">
                              <p className="text-outline uppercase tracking-widest text-[10px] font-bold flex items-center gap-2">
                                <span className="w-3 h-[1px] bg-error"></span> The Problem
                              </p>
                              <p className="text-on-surface-variant font-body-main leading-relaxed pl-5 border-l border-error/30">
                                {project.problem_statement}
                              </p>
                            </div>

                            {/* Key Features */}
                            <div className="flex flex-col gap-3">
                              <p className="text-outline uppercase tracking-widest text-[10px] font-bold flex items-center gap-2">
                                <span className="w-3 h-[1px] bg-primary"></span> Core Features
                              </p>
                              <ul className="flex flex-col gap-2 pl-5">
                                {project.key_features?.map((feature, idx) => (
                                  <li key={idx} className="text-[#f0f6fc] font-body-main text-[14px] flex items-start gap-2">
                                    <span className="text-primary mt-1 text-[10px]">▶</span> {feature}
                                  </li>
                                ))}
                              </ul>
                            </div>

                          </div>

                          {/* Right Column */}
                          <div className="flex flex-col gap-10">
                            
                            {/* Challenges */}
                            <div className="flex flex-col gap-3">
                              <p className="text-outline uppercase tracking-widest text-[10px] font-bold flex items-center gap-2">
                                <span className="w-3 h-[1px] bg-secondary"></span> Technical Challenge
                              </p>
                              <p className="text-on-surface-variant font-body-main leading-relaxed pl-5 border-l border-secondary/30 bg-secondary/5 py-2 pr-4 rounded-r">
                                {project.challenges}
                              </p>
                            </div>

                            {/* Impact Terminal */}
                            <div className="flex flex-col gap-3">
                              <p className="text-outline uppercase tracking-widest text-[10px] font-bold flex items-center gap-2">
                                <span className="w-3 h-[1px] bg-[#AFA9EC]"></span> Execution Impact
                              </p>
                              <div className="bg-black/40 border border-[#1e2d40] rounded p-5 text-primary leading-relaxed relative font-code-block text-[13px]">
                                <span className="absolute top-0 left-0 w-[2px] h-full bg-[#AFA9EC]/80"></span>
                                <div className="flex items-start gap-2">
                                  <span className="text-[#6e7f96] shrink-0">$</span>
                                  <p>{project.impact}</p>
                                </div>
                              </div>
                            </div>
                            
                            {/* Tech Stack Grid */}
                            <div className="flex flex-col gap-3 mt-auto">
                              <div className="flex flex-wrap gap-2">
                                {project.tech.map((t, i) => (
                                  <span key={i} className="text-[#AFA9EC] text-[11px] font-bold border border-[#1e2d40] bg-[#0d1220] px-3 py-1.5 rounded hover:border-[#AFA9EC]/50 transition-colors cursor-default">
                                    {t}
                                  </span>
                                ))}
                              </div>
                            </div>

                          </div>
                        </div>
                        
                      </div>
                    </div>
                  </div>

                </div>
              </motion.section>
            );
          })}
        </div>

      </div>
    </main>
  );
};

export default ProjectsPage;
