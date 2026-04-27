import strengthsData from '../content/strengths.json';

const CoreStrengths = () => {
  const icons = ['dns', 'psychology', 'memory'];

  return (
    <section id="strengths" className="flex flex-col gap-8 scroll-mt-24">
      <div className="flex items-center gap-4">
        <h2 className="font-h2 text-[24px] font-semibold text-on-surface border-l-[3px] border-primary pl-[10px]">Core Strengths.</h2>
        <div className="h-[1px] bg-outline-variant flex-1"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {strengthsData.map((strength, index) => {
          const isLarge = index === 0;
          const hasIcon = [0, 3, 5].includes(index);
          const iconIndex = [0, 3, 5].indexOf(index);
          
          return (
            <div 
              key={index} 
              className={`group border border-[#1e2d40] bg-white/[0.02] backdrop-blur-md rounded-xl p-6 flex ${hasIcon ? 'flex-row' : 'flex-col'} gap-4 hover:border-[#5DCAA5] hover:shadow-[0_4px_16px_rgba(93,202,165,0.1)] transition-all duration-300 ease-out ${isLarge ? 'col-span-1 md:col-span-2 lg:col-span-2' : ''} hover:-translate-y-0.5`}
            >
              {hasIcon && (
                <span className="material-symbols-outlined text-primary/50 group-hover:text-primary transition-colors duration-300 text-3xl shrink-0 mt-1">{icons[iconIndex]}</span>
              )}
              <div className="w-full">
                <h3 className="text-lg text-white mb-2 font-bold">{strength.title}</h3>
                <div className="flex flex-col font-code-block text-[13px] leading-[1.6]">
                  {strength.points.map((pt, ptIdx) => {
                    const isLast = ptIdx === strength.points.length - 1;
                    const colonIndex = pt.indexOf(':');
                    let key = pt, val = '';
                    if (colonIndex !== -1) {
                      key = pt.substring(0, colonIndex + 1);
                      val = pt.substring(colonIndex + 1);
                    }
                    return (
                      <div key={ptIdx} className="flex items-start transition-colors">
                        <span className="text-[#1e2d40] group-hover:text-primary/60 transition-colors mr-2 select-none">
                          {isLast ? '└──' : '├──'}
                        </span>
                        <span className="text-outline group-hover:text-white transition-colors">
                          {key}
                          {val && <span className="text-primary ml-1">{val}</span>}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default CoreStrengths;
