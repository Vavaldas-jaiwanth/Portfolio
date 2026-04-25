const MetricCard = ({ label, value }) => {
  return (
    <div className="border border-gray-700 bg-[#0d1117] p-6 flex flex-row items-center gap-4 hover:border-green-400 transition-colors rounded-xl h-full">
      <h3 className="text-xl font-bold text-gray-100 whitespace-nowrap">{value}</h3>
      <p className="text-base font-medium text-gray-400">{label}</p>
    </div>
  );
};

export default MetricCard;
