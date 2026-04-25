import experienceData from '../content/experience.json';

const Experience = () => {
  return (
    <section id="experience" className="flex flex-col gap-8 scroll-mt-24">
      <div className="flex items-center gap-4">
        <h2 className="font-h2 text-[24px] font-semibold text-on-surface">Experience.</h2>
        <div className="h-[1px] bg-outline-variant flex-1"></div>
      </div>
      
      <div className="relative pl-8 md:pl-0">
        <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-[2px] bg-outline-variant -translate-x-1/2"></div>
        
        <div className="flex flex-col gap-12">
          {experienceData.map((exp, index) => {
            const isLeft = index % 2 === 0;

            return (
              <div key={index} className="flex flex-col md:flex-row gap-8 items-start w-full relative">
                
                <div className={`md:w-1/2 ${isLeft ? 'md:text-right md:pr-12 md:order-1' : 'md:text-right md:pr-12 md:order-1 order-2'}`}>
                  {isLeft ? (
                    <>
                      <h3 className="font-h2 text-xl text-primary">{exp.role}</h3>
                      <p className="font-label-caps text-[12px] uppercase font-bold text-on-surface mt-1">{exp.company}</p>
                      <p className="font-code-block text-xs text-outline mt-2">{exp.duration}</p>
                      <div className="border-l-2 md:border-l-0 md:border-r-2 border-primary pl-4 md:pl-0 md:pr-4 mt-4 text-left md:text-right">
                        <p className="font-body-main text-sm text-outline">{exp.points.join(' ')}</p>
                      </div>
                    </>
                  ) : (
                    <div className="border border-outline-variant rounded bg-[#0d1117] overflow-hidden ml-auto max-w-[90%] md:max-w-none hover:-translate-y-1 transition-transform shadow-lg shadow-black/20 text-left">
                      <div className="h-6 border-b border-outline-variant bg-surface-dim flex items-center px-3 gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-outline-variant"></div>
                        <span className="ml-auto font-code-block text-[9px] text-outline">task.sh</span>
                      </div>
                      <pre className="p-4 font-code-block text-xs text-on-surface-variant overflow-x-auto">
                        <span className="text-outline"># Intern assignments</span><br/>
                        <span className="text-[#EF9F27]">echo</span> <span className="text-[#AFA9EC]">"Developed e-reporting APIs"</span><br/>
                        <span className="text-[#EF9F27]">./deploy_poc.sh</span> --env=staging<br/>
                        <span className="text-primary">Status: Completed successfully</span>
                      </pre>
                    </div>
                  )}
                </div>

                <div className={`absolute left-0 md:left-1/2 rounded-full -translate-x-1/2 top-1.5 z-10 ${
                  isLeft 
                    ? 'w-5 h-5 bg-primary border-4 border-[#0a0e1a] shadow-[0_0_10px_rgba(93,202,165,0.5)]' 
                    : 'w-4 h-4 border-2 border-outline-variant bg-[#0a0e1a] md:order-2'
                }`}></div>

                <div className={`md:w-1/2 ${isLeft ? 'md:pl-12 w-full' : 'md:pl-12 md:order-3 order-1 w-full'}`}>
                  {isLeft ? (
                    <div className="border border-primary/50 rounded bg-[#0d1117] overflow-hidden shadow-lg shadow-[#5DCAA5]/5 hover:-translate-y-1 transition-transform text-left">
                      <div className="h-6 border-b border-outline-variant bg-surface-dim flex items-center px-3 gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-outline-variant"></div>
                        <span className="ml-auto font-code-block text-[9px] text-outline">payload.json</span>
                      </div>
                      <pre className="p-4 font-code-block text-xs text-on-surface-variant overflow-x-auto">
                        {"{\n"}
                        <span className="text-[#5DCAA5]">  "role"</span>: <span className="text-[#AFA9EC]">"{exp.codeSnippet.role}"</span>,{"\n"}
                        <span className="text-[#5DCAA5]">  "stack"</span>: [{exp.codeSnippet.stack.map(s => <span className="text-[#AFA9EC]" key={s}>"{s}"</span>).reduce((prev, curr) => [prev, ', ', curr])}],{"\n"}
                        <span className="text-[#5DCAA5]">  "impact"</span>: [
                        {exp.codeSnippet.impact.map((imp, idx) => (
                          <div key={idx} className="pl-4">
                            <span className="text-[#AFA9EC]">"{imp}"</span>{idx < exp.codeSnippet.impact.length - 1 ? ',' : ''}
                          </div>
                        ))}
                        {"  ]\n}"}
                      </pre>
                    </div>
                  ) : (
                    <>
                      <h3 className="font-h2 text-xl text-on-surface">{exp.role}</h3>
                      <p className="font-label-caps text-[12px] uppercase font-bold text-outline mt-1">{exp.company}</p>
                      <p className="font-code-block text-xs text-outline mt-2">{exp.duration}</p>
                      <p className="font-body-main text-sm text-outline mt-4">{exp.points.join(' ')}</p>
                    </>
                  )}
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
