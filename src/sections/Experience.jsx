import experienceData from '../content/experience.json';
import ExperienceItem from '../components/ExperienceItem';

const Experience = () => {
  return (
    <section id="experience" className="flex flex-col gap-8 py-24 border-b border-gray-800/50">
      <div className="flex items-center gap-4 mb-8">
        <h2 className="text-3xl font-bold text-gray-100 tracking-tight">Experience.</h2>
        <div className="h-[1px] bg-gray-700 flex-1"></div>
      </div>
      
      <div className="relative mt-8">
        {/* Central Vertical Line (Desktop only) */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-gray-800 -translate-x-1/2"></div>
        
        <div className="flex flex-col gap-4">
          {experienceData.map((exp, index) => (
            <ExperienceItem key={index} exp={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
