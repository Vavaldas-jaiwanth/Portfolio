import strengthsData from '../content/strengths.json';
import StrengthCard from '../components/StrengthCard';

const CoreStrengths = () => {
  const primaryStrengths = strengthsData.slice(0, 2);
  const secondaryStrengths = strengthsData.slice(2);

  return (
    <section id="strengths" className="flex flex-col gap-8 py-24 border-b border-gray-800/50">
      <div className="flex items-center gap-4">
        <h2 className="text-3xl font-bold text-gray-100 tracking-tight">Core Strengths.</h2>
        <div className="h-[1px] bg-gray-700 flex-1"></div>
      </div>
      
      <div className="flex flex-col gap-6">
        {/* Top Row: Primary Strengths */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {primaryStrengths.map((strength, index) => (
            <StrengthCard 
              key={index} 
              title={strength.title} 
              points={strength.points} 
              isPrimary={true} 
            />
          ))}
        </div>
        
        {/* Bottom Row: Secondary Strengths */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {secondaryStrengths.map((strength, index) => (
            <StrengthCard 
              key={index} 
              title={strength.title} 
              points={strength.points} 
              isPrimary={false} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreStrengths;
