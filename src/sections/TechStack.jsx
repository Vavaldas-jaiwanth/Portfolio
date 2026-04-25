import StackPanel from '../components/StackPanel';

const TechStack = () => {
  return (
    <section id="stack" className="flex flex-col py-24 border-b border-gray-800/50">
      <div className="flex items-center gap-4 mb-4">
        <h2 className="text-3xl font-bold text-gray-100 tracking-tight">Technical Stack.</h2>
        <div className="h-[1px] bg-gray-700 flex-1"></div>
      </div>
      
      <p className="text-gray-400 max-w-2xl text-sm leading-relaxed">
        System-level view of tools, architecture, and workflows.
      </p>

      <StackPanel />
    </section>
  );
};

export default TechStack;
