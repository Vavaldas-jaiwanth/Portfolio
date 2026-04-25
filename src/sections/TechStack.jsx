import StackPanel from '../components/StackPanel';

const TechStack = () => {
  return (
    <section id="stack" className="flex flex-col gap-8 scroll-mt-24">
      <div className="flex items-center gap-4">
        <h2 className="font-h2 text-[24px] font-semibold text-on-surface">Technical Stack.</h2>
        <div className="h-[1px] bg-outline-variant flex-1"></div>
      </div>
      
      <StackPanel />
    </section>
  );
};

export default TechStack;
