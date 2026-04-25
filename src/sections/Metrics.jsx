import metricsData from '../content/metrics.json';

const Metrics = () => {
  const icons = ['star', 'military_tech', 'emoji_events', 'rocket_launch'];
  const colors = ['text-secondary', 'text-[#AFA9EC]', 'text-error', 'text-primary'];

  return (
    <section id="metrics" className="flex flex-col gap-8 scroll-mt-24">
      <div className="flex items-center gap-4">
        <h2 className="font-h2 text-[24px] font-semibold text-on-surface border-l-[3px] border-primary pl-[10px]">Metrics &amp; Achievements.</h2>
        <div className="h-[1px] bg-outline-variant flex-1"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="border border-primary bg-[#0d1511] p-8 flex flex-col items-center justify-center gap-4 text-center col-span-1 md:col-span-3 lg:col-span-1 md:row-span-2 shadow-lg shadow-primary/10 rounded-xl transition-all duration-300 ease-out hover:-translate-y-1">
          <span className="material-symbols-outlined text-primary text-5xl mb-2">code</span>
          <h3 className="font-h1 text-4xl text-on-surface">{metricsData.primary.value}</h3>
          <p className="font-h2 text-lg text-primary">{metricsData.primary.label}</p>
        </div>
        
        {metricsData.secondary.map((metric, index) => (
          <div key={index} className="border border-outline-variant bg-[#0d1117] p-6 flex flex-row items-center gap-4 hover:border-primary transition-all duration-300 ease-out hover:-translate-y-1 rounded-xl">
            <span className={`material-symbols-outlined ${colors[index % colors.length]} text-3xl`}>{icons[index % icons.length]}</span>
            <h3 className="font-h2 text-lg text-on-surface">{metric.label} {metric.value}</h3>
          </div>
        ))}
        
      </div>
    </section>
  );
};

export default Metrics;
