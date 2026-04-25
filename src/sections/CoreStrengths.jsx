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
              className={`border border-outline-variant bg-white/[0.02] backdrop-blur-md rounded-xl p-6 flex ${hasIcon ? 'flex-row' : 'flex-col'} gap-4 hover:border-primary hover:bg-white/[0.04] hover:shadow-[0_0_20px_rgba(93,202,165,0.1)] transition-all ${isLarge ? 'col-span-1 md:col-span-2 lg:col-span-2' : ''} hover:-translate-y-1`}
            >
              {hasIcon && (
                <span className="material-symbols-outlined text-primary text-3xl shrink-0 mt-1">{icons[iconIndex]}</span>
              )}
              <div>
                <h3 className="text-lg text-white mb-2 font-bold">{strength.title}</h3>
                <p className="text-sm text-outline">
                  {strength.points.map((pt, ptIdx) => (
                    <span key={ptIdx}>&gt;&gt; {pt}<br/></span>
                  ))}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default CoreStrengths;
