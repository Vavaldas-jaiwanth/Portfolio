import experienceData from '../content/experience.json';

const Experience = () => {
  return (
    <section id="experience" className="flex flex-col gap-8 scroll-mt-24">
      <div className="flex items-center gap-4">
        <h2 className="font-h2 text-[24px] font-semibold text-on-surface border-l-[3px] border-primary pl-[10px]">Experience.</h2>
        <div className="h-[1px] bg-outline-variant flex-1"></div>
      </div>
      
      <div className="relative md:mt-8">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-outline-variant/50 md:-translate-x-1/2"></div>
        
        <div className="flex flex-col gap-16 md:gap-24">
          {experienceData.map((exp, index) => {
            const isLeft = index % 2 === 0;

            return (
              <div key={index} className="relative flex w-full group">
                
                {/* Timeline Dot */}
                <div className={`absolute left-4 md:left-1/2 rounded-full -translate-x-1/2 top-1.5 z-10 transition-colors duration-300 ${
                  isLeft 
                    ? 'w-5 h-5 bg-primary border-4 border-[#0a0e1a] shadow-[0_0_10px_rgba(93,202,165,0.5)] group-hover:bg-[#8af7cf]' 
                    : 'w-4 h-4 border-2 border-primary bg-[#0a0e1a] md:top-2 group-hover:bg-primary/20'
                }`}></div>

                {/* Content Row Container */}
                <div className={`flex flex-col md:flex-row w-full items-start ${!isLeft ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Text Container */}
                  <div className={`md:w-1/2 w-full flex flex-col pl-12 md:pl-0 ${isLeft ? 'md:pr-16 md:items-end text-left md:text-right' : 'md:pl-16 md:items-start text-left'}`}>
                    <h3 className="font-h2 text-2xl text-primary font-bold">{exp.role}</h3>
                    <p className="font-label-caps text-sm uppercase font-bold text-on-surface mt-1 tracking-wider">{exp.company}</p>
                    <p className="font-code-block text-xs text-outline mt-2 bg-white/5 border border-white/10 inline-block px-2.5 py-1 rounded shadow-sm">{exp.duration}</p>
                    <div className={`mt-5 ${isLeft ? 'md:border-r-2 md:border-l-0 border-l-2 md:pr-5 pl-4 md:pl-0 border-primary/50' : 'border-l-2 pl-5 border-primary/50'}`}>
                      <p className="font-body-main text-sm text-outline leading-relaxed">{exp.points.join(' ')}</p>
                    </div>
                  </div>

                  {/* Code Snippet Container */}
                  <div className={`md:w-1/2 w-full flex flex-col pl-12 md:pl-0 mt-8 md:mt-0 ${isLeft ? 'md:pl-16 md:items-start' : 'md:pr-16 md:items-end'}`}>
                    <div className="w-full max-w-lg border border-[#1e2d40] rounded-xl bg-[#0d1117] overflow-hidden shadow-2xl hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_0_30px_rgba(93,202,165,0.1)] group-hover:border-primary/40 text-left">
                      
                      {/* Window Header */}
                      <div className="h-9 bg-[#010409] flex items-center justify-between px-4 border-b border-[#1e2d40]">
                        <div className="flex gap-2">
                          <div className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]/50"></div>
                          <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]/50"></div>
                          <div className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]/50"></div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-[13px] text-[#EF9F27]">data_object</span>
                          <span className="font-code-block text-[11px] text-[#6e7f96] tracking-wider">payload.json</span>
                        </div>
                        <div className="w-12"></div> {/* Spacer for perfect centering */}
                      </div>
                      
                      {/* Window Content */}
                      <div className="p-5 font-code-block text-[13px] overflow-x-auto w-full leading-[24px]">
                        <div className="text-[#8b949e] px-2 -mx-2 hover:bg-white/[0.03] rounded transition-colors cursor-text">{"{"}</div>
                        
                        <div className="flex group/line hover:bg-white/[0.03] px-2 -mx-2 rounded transition-colors cursor-text">
                          <span className="text-[#79c0ff] whitespace-pre">  "stack"</span><span className="text-[#8b949e]">{"\u00A0: [\u00A0"}</span>
                          <div className="flex flex-wrap gap-x-1 flex-1">
                            {(exp.codeSnippet?.stack || ['Java', 'Spring']).map((s, idx, arr) => (
                              <span key={idx}>
                                <span className="text-[#a5d6ff]">"{s}"</span>{idx < arr.length - 1 ? <span className="text-[#8b949e]">,</span> : ''}
                              </span>
                            ))}
                            <span className="text-[#8b949e]"> ],</span>
                          </div>
                        </div>

                        <div className="text-[#79c0ff] hover:bg-white/[0.03] px-2 -mx-2 rounded transition-colors whitespace-pre cursor-text">  "impact"<span className="text-[#8b949e]">: [</span></div>
                        
                        {(exp.codeSnippet?.impact || exp.points).map((imp, idx, arr) => (
                          <div key={idx} className="flex pl-6 hover:bg-white/[0.03] px-2 -mx-2 rounded transition-colors cursor-text">
                            <span className="text-[#a5d6ff]">"{imp}"</span>
                            <span className="text-[#8b949e]">{idx < arr.length - 1 ? ',' : ''}</span>
                          </div>
                        ))}
                        <div className="text-[#8b949e] hover:bg-white/[0.03] px-2 -mx-2 rounded transition-colors whitespace-pre cursor-text">  ]</div>
                        <div className="text-[#8b949e] hover:bg-white/[0.03] px-2 -mx-2 rounded transition-colors cursor-text px-2 -mx-2">{"}"}</div>
                      </div>
                    </div>
                  </div>
                  
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
