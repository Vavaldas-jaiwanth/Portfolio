import projectsData from '../content/projects.json';
import ProjectCard from '../components/ProjectCard';

const Projects = () => {
  return (
    <section id="projects" className="flex flex-col gap-8 py-24 border-b border-gray-800/50">
      <div className="flex items-center gap-4">
        <h2 className="text-3xl font-bold text-gray-100 tracking-tight">Projects.</h2>
        <div className="h-[1px] bg-gray-700 flex-1"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projectsData.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
