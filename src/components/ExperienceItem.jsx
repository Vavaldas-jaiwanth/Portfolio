const ExperienceItem = ({ exp, index }) => {
  const isLeft = index % 2 === 0;

  return (
    <div className={`flex flex-col md:flex-row w-full mb-12 relative ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
      
      {/* Timeline Dot (Visible on Desktop) */}
      <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gray-900 border-2 border-green-500 rounded-full z-10 mt-2"></div>
      
      {/* Content Container */}
      <div className={`md:w-1/2 flex flex-col ${isLeft ? 'md:pr-12 md:text-right md:items-end' : 'md:pl-12 md:text-left md:items-start'}`}>
        
        {/* Timeline Dot (Visible on Mobile) */}
        <div className="md:hidden w-3 h-3 bg-green-500 rounded-full mb-3"></div>

        <h3 className="text-2xl font-bold text-gray-100">{exp.role}</h3>
        <span className="text-lg font-medium text-gray-400 mt-1">{exp.company}</span>
        <span className="text-xs font-mono text-gray-500 mt-3 bg-gray-800/50 px-2 py-1 rounded border border-gray-700 w-max">
          {exp.duration}
        </span>
        
        <ul className={`mt-6 space-y-3 text-sm text-gray-400 text-left w-full ${isLeft ? 'md:text-right md:pr-4 md:border-r border-gray-700' : 'md:text-left md:pl-4 md:border-l border-gray-700'}`}>
          {exp.points.map((point, idx) => (
            <li key={idx} className={`flex items-start md:block`}>
              <span className="text-gray-600 mr-2 mt-0.5 md:hidden">-</span>
              <span className="">{point}</span>
            </li>
          ))}
        </ul>

      </div>

      {/* Code Snippet Container */}
      <div className={`md:w-1/2 flex flex-col mt-6 md:mt-0 ${isLeft ? 'md:pl-12 items-start' : 'md:pr-12 items-end'}`}>
        <div className="border border-gray-700 bg-[#0d1117] rounded-xl overflow-hidden w-full max-w-sm shadow-lg shadow-green-500/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-green-500/10 hover:border-gray-600">
          <div className="h-6 border-b border-gray-700 bg-gray-800 flex items-center px-3 gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-gray-500"></div>
            <span className="ml-auto font-mono text-[9px] text-gray-400">payload.json</span>
          </div>
          <pre className="p-4 font-mono text-xs text-gray-300 overflow-x-auto text-left">
            <span className="text-gray-400">{"{"}</span>
            <br />
            <span className="text-green-400">  "role"</span>: <span className="text-purple-400">"{exp.codeSnippet.role}"</span>,
            <br />
            <span className="text-green-400">  "stack"</span>: [{exp.codeSnippet.stack.map((s, i) => <span key={i}><span className="text-purple-400">"{s}"</span>{i < exp.codeSnippet.stack.length - 1 ? ', ' : ''}</span>)}],
            <br />
            <span className="text-green-400">  "impact"</span>: [
            {exp.codeSnippet.impact.map((imp, idx) => (
              <div key={idx} className="pl-4">
                <span className="text-purple-400">"{imp}"</span>{idx < exp.codeSnippet.impact.length - 1 ? ',' : ''}
              </div>
            ))}
            <span className="text-gray-400">  ]</span>
            <br />
            <span className="text-gray-400">{"}"}</span>
          </pre>
        </div>
      </div>

    </div>
  );
};

export default ExperienceItem;
