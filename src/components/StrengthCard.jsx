const StrengthCard = ({ title, points, isPrimary }) => {
  return (
    <div className={`border border-gray-700 bg-[#0d1117] rounded-xl flex flex-col hover:border-green-400 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:shadow-green-500/10 cursor-default h-full ${isPrimary ? 'p-8 shadow-lg shadow-black/20' : 'p-6 opacity-90 hover:opacity-100'}`}>
      <h3 className={`text-gray-100 font-bold mb-4 ${isPrimary ? 'text-2xl' : 'text-xl'}`}>
        {title}
      </h3>
      <ul className="text-gray-400 font-mono text-sm space-y-2.5">
        {points.map((point, idx) => (
          <li key={idx} className="flex items-start">
            <span className="text-gray-600 mr-2 leading-none mt-0.5">-</span>
            <span className="leading-snug text-balance">{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StrengthCard;
