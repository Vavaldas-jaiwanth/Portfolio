import projectsData from '../content/projects.json';

const Projects = () => {
  return (
    <section id="projects" className="flex flex-col gap-8 scroll-mt-24">
      <div className="flex items-center gap-4">
        <h2 className="font-h2 text-[24px] font-semibold text-on-surface">Projects.</h2>
        <div className="h-[1px] bg-outline-variant flex-1"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projectsData.map((project, index) => (
          <div 
            key={index} 
            className="col-span-1 border p-6 flex flex-col hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(93,202,165,0.2)] transition-all duration-300 rounded-xl h-full" 
            style={{ border: '1px solid rgba(93, 202, 165, 0.3)', boxShadow: '0 0 15px rgba(93, 202, 165, 0.1)', background: 'linear-gradient(135deg, rgba(93, 202, 165, 0.05), transparent)' }}
          >
            <div className="text-[10px] font-bold text-[#5DCAA5] mb-4 tracking-widest opacity-80 uppercase w-max">
              [ PROJECT://{project.name.toUpperCase().replace(/\s+/g, '_')} ] STATUS: {project.status || 'ACTIVE'}
            </div>
            <h3 className="font-h1 text-xl text-white font-bold mb-3">{project.name}</h3>
            <p className="font-body-main text-sm text-outline mb-4 flex-1">
              {project.description}
            </p>
            
            <div className="bg-surface-dim border border-outline-variant p-3 rounded-lg mb-6 flex items-start gap-2">
              <span className="text-outline text-sm">⚡</span>
              <p className="font-body-main text-sm text-outline"><strong className="font-bold">Impact:</strong> {project.impact}</p>
            </div>

            <div className="flex flex-wrap gap-2 mt-auto pt-4">
              {project.tech.map((tag, idx) => (
                <span key={idx} className="text-xs text-outline border border-outline-variant px-3 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
