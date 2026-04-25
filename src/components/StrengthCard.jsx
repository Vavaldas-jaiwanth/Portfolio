const StrengthCard = ({ title, points, isPrimary }) => {
  return (
    <div className={`border border-gray-700 bg-[#0d1117] rounded-xl flex flex-col hover:border-green-400 transition-colors h-full ${isPrimary ? 'p-8' : 'p-6'}`}>
      <h3 className={`text-gray-100 font-bold mb-4 ${isPrimary ? 'text-xl' : 'text-lg'}`}>
        {title}
      </h3>
      <ul className="text-gray-400 font-mono text-sm space-y-2.5">
        {points.map((point, idx) => (
          <li key={idx} className="flex items-start">
            <span className="text-green-500 mr-2 leading-none mt-0.5">&gt;&gt;</span>
            <span className="leading-snug">{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StrengthCard;
