import metricsData from '../content/metrics.json';
import MetricCard from '../components/MetricCard';

const Metrics = () => {
  return (
    <section id="metrics" className="flex flex-col gap-8 py-24 border-b border-gray-800/50">
      <div className="flex items-center gap-4">
        <h2 className="text-3xl font-bold text-gray-100 tracking-tight">Metrics &amp; Achievements.</h2>
        <div className="h-[1px] bg-gray-700 flex-1"></div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Primary Metric */}
        <div className="lg:col-span-1 border border-green-500/50 bg-[#0d1511] p-8 flex flex-col items-center justify-center gap-4 text-center shadow-lg shadow-green-500/10 rounded-xl min-h-[200px]">
          <h3 className="text-5xl font-black text-gray-100">{metricsData.primary.value}</h3>
          <p className="text-lg font-semibold text-green-400">{metricsData.primary.label}</p>
        </div>
        
        {/* Secondary Metrics Container */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {metricsData.secondary.map((metric, index) => (
            <MetricCard key={index} label={metric.label} value={metric.value} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Metrics;
