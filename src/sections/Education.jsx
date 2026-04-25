import educationData from '../content/education.json';

const Education = () => {
  return (
    <section id="education" className="flex flex-col gap-6 py-24 border-b border-gray-800/50">
      <div className="flex items-center gap-4 mb-2">
        <h2 className="text-3xl font-bold text-gray-100 tracking-tight">Education.</h2>
        <div className="h-[1px] bg-gray-700 flex-1"></div>
      </div>
      
      <div className="border border-gray-700 bg-[#0d1117] p-6 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 w-full">
        
        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 w-full">
          {/* 1. Degree */}
          <h3 className="text-xl font-bold text-gray-100">
            {educationData.degree}
          </h3>
          
          <div className="hidden md:block w-1.5 h-1.5 rounded-full bg-gray-600"></div>

          {/* 2. Institute */}
          <p className="text-base text-gray-400 font-medium">
            {educationData.institute}
          </p>
          
          <div className="hidden md:block w-1.5 h-1.5 rounded-full bg-gray-600"></div>

          {/* 3. Duration */}
          <p className="text-sm font-mono text-gray-500">
            {educationData.duration}
          </p>
        </div>

        {/* 4. CGPA Badge */}
        <div className="mt-2 md:mt-0 whitespace-nowrap">
          <span className="inline-flex items-center px-4 py-1.5 bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-bold font-mono rounded-full">
            CGPA: {educationData.cgpa}
          </span>
        </div>

      </div>
    </section>
  );
};

export default Education;
