const Badge = ({ text }) => {
  return (
    <div className="border border-gray-700 bg-gray-900/50 px-4 py-2 rounded text-xs font-bold tracking-widest uppercase flex items-center gap-2 text-gray-300">
      <span className="w-2 h-2 rounded-full bg-green-500"></span>
      {text}
    </div>
  );
};

export default Badge;
