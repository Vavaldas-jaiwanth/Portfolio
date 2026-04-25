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
                    <div className="w-full max-w-lg border border-primary/20 rounded-xl bg-gradient-to-br from-[#0d1220] to-[#0a0e1a] overflow-hidden shadow-xl shadow-primary/5 hover:-translate-y-2 transition-all duration-300 hover:shadow-primary/10 hover:border-primary/40 text-left group-hover:border-primary/30">
                      
                      {/* Window Header */}
                      <div className="h-8 border-b border-outline-variant/50 bg-white/5 flex items-center px-4 gap-2 backdrop-blur-sm">
                        <div className="w-2.5 h-2.5 rounded-full bg-outline-variant group-hover:bg-error/80 transition-colors"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-outline-variant group-hover:bg-secondary/80 transition-colors"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-outline-variant group-hover:bg-primary/80 transition-colors"></div>
                        <span className="ml-auto font-code-block text-[10px] text-outline opacity-70">
                          {isLeft ? 'payload.json' : 'task.sh'}
                        </span>
                      </div>
                      
                      {/* Window Content */}
                      <pre className="p-5 font-code-block text-[13px] text-on-surface-variant overflow-x-auto leading-relaxed">
                        {isLeft ? (
                          <>
                            <span className="text-outline-variant">{"{"}</span>{"\n"}
                            <span className="text-primary">  "role"</span>: <span className="text-[#AFA9EC]">"{exp.codeSnippet?.role || exp.role}"</span>,{"\n"}
                            <span className="text-primary">  "stack"</span>: [{(exp.codeSnippet?.stack || ['Java', 'Spring']).map(s => <span className="text-[#AFA9EC]" key={s}>"{s}"</span>).reduce((prev, curr) => [prev, ', ', curr])}],{"\n"}
                            <span className="text-primary">  "impact"</span>: [
                            {(exp.codeSnippet?.impact || exp.points).map((imp, idx, arr) => (
                              <div key={idx} className="pl-4">
                                <span className="text-[#AFA9EC]">"{imp}"</span>{idx < arr.length - 1 ? ',' : ''}
                              </div>
                            ))}
                            {"  ]\n"}
                            <span className="text-outline-variant">{"}"}</span>
                          </>
                        ) : (
                          <>
                            <span className="text-outline"># Intern assignments</span><br/>
                            <span className="text-[#EF9F27]">echo</span> <span className="text-[#AFA9EC]">"Developed e-reporting APIs"</span><br/>
                            <span className="text-[#EF9F27]">./deploy_poc.sh</span> --env=staging<br/>
                            <span className="text-primary mt-3 block flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                              Status: Completed successfully
                            </span>
                          </>
                        )}
                      </pre>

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
