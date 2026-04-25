import heroData from '../content/hero.json';
import TerminalBox from '../components/TerminalBox';

const Hero = () => {
  return (
    <section id="hero" className="pt-8 flex flex-col lg:flex-row gap-12 items-start justify-between min-h-[716px]">
      
      <div className="flex-1 flex flex-col gap-6 max-w-2xl">
        <div>
          <p className="font-code-block text-[14px] text-primary mb-2">&gt; whoami</p>
          <h1 className="font-h1 text-5xl md:text-6xl text-on-surface mb-2 tracking-tight">
            {heroData.name}
          </h1>
          <h2 className="font-h2 text-[24px] text-on-surface-variant text-xl">
            {heroData.role}
          </h2>
        </div>
        
        <p className="text-body-main font-body-main text-outline leading-relaxed">
          {heroData.description}
        </p>
        
        <div className="flex flex-wrap gap-3 mt-4">
          {heroData.badges.map((badge, index) => {
            const badgeColors = ['bg-secondary', 'bg-primary', 'bg-[#AFA9EC]'];
            const colorClass = badgeColors[index % badgeColors.length];
            return (
              <div key={index} className="border border-outline-variant bg-[#0d1117] px-4 py-2 rounded font-label-caps text-[12px] uppercase font-bold flex items-center gap-2 text-on-surface hover:border-primary transition-colors cursor-default">
                <span className={`w-2 h-2 rounded-full ${colorClass}`}></span> {badge}
              </div>
            );
          })}
        </div>
      </div>

      <TerminalBox lines={heroData.terminal.lines} />

    </section>
  );
};

export default Hero;
