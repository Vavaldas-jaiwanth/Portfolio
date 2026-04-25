import educationData from '../content/education.json';

const Education = () => {
  return (
    <section id="education" className="flex flex-col gap-8 scroll-mt-24">
      <div className="flex items-center gap-4">
        <h2 className="font-h2 text-[24px] font-semibold text-on-surface border-l-[3px] border-primary pl-[10px]">Education.</h2>
        <div className="h-[1px] bg-outline-variant flex-1"></div>
      </div>
      
      <div className="border border-outline-variant bg-[#0d1117] px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4 rounded-xl transition-all duration-300 ease-out hover:border-outline hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5 cursor-default">
        
        <h3 className="font-h2 text-base text-on-surface font-semibold">
          {educationData.degree}
        </h3>
        
        <div className="hidden md:block w-px h-6 bg-outline-variant"></div>

        <p className="font-body-main text-sm text-outline">
          {educationData.institute}
        </p>
        
        <div className="hidden md:block w-px h-6 bg-outline-variant"></div>

        <div className="bg-surface-dim border border-outline-variant px-3 py-1 rounded">
          <p className="font-label-caps text-primary text-xs tracking-widest">CGPA: {educationData.cgpa}</p>
        </div>

      </div>
    </section>
  );
};

export default Education;
