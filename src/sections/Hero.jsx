import heroData from '../content/hero.json';
import Badge from '../components/Badge';
import TerminalBox from '../components/TerminalBox';

const Hero = () => {
  return (
    <section id="home" className="pt-24 pb-12 flex flex-col lg:flex-row gap-12 items-start justify-between min-h-screen border-b border-gray-800/50">
      <div className="flex-1 flex flex-col gap-6 max-w-2xl">
        <div>
          <p className="font-mono text-green-400 mb-2 text-sm">&gt; whoami</p>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-100 mb-2 tracking-tight">
            {heroData.name}
          </h1>
          <h2 className="text-xl font-semibold text-gray-400">
            {heroData.role}
          </h2>
        </div>
        
        <p className="text-base text-gray-500 leading-relaxed max-w-prose">
          {heroData.description}
        </p>
        
        <div className="flex flex-wrap gap-3 mt-4">
          {heroData.badges.map((badge, index) => (
            <Badge key={index} text={badge} />
          ))}
        </div>
      </div>
      
      <TerminalBox lines={heroData.terminal.lines} />
    </section>
  );
};

export default Hero;
