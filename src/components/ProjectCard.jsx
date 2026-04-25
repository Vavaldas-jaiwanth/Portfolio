const ProjectCard = ({ project }) => {
  return (
    <div className="border border-gray-700 bg-[#0d1117] p-6 flex flex-col hover:border-green-400 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:shadow-green-500/10 cursor-default rounded-xl min-h-[360px] h-full">
      <div className="text-[10px] font-bold text-green-400 mb-4 tracking-widest opacity-80 uppercase w-max">
        [ PROJECT://{project.name.toUpperCase().replace(/\s+/g, '_')} ] STATUS: {project.status || 'ACTIVE'}
      </div>
      <h3 className="text-2xl text-gray-100 font-bold mb-3">{project.name}</h3>
      <p className="text-sm text-gray-400 mb-4 flex-1 leading-relaxed">
        {project.description}
      </p>
      
      <div className="bg-green-500/10 border border-green-500/20 p-3 rounded-lg mb-6 flex items-start gap-2">
        <span className="text-green-400 text-sm leading-none mt-0.5">⚡</span>
        <p className="text-sm text-gray-300 leading-snug">
          <strong className="font-bold text-gray-200">Impact:</strong> {project.impact}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-gray-800/50">
        {project.tech.map((tag, idx) => (
          <span key={idx} className="text-[11px] font-mono text-gray-400 border border-gray-700 px-3 py-1 rounded-full bg-[#0a0e1a]/50">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ProjectCard;
