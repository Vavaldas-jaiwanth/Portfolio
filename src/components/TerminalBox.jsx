const TerminalBox = ({ lines }) => {
  return (
    <div className="w-full lg:w-[500px] border border-gray-700 rounded bg-gray-900 flex flex-col flex-shrink-0 shadow-lg">
      <div className="h-8 border-b border-gray-700 bg-gray-800 flex items-center px-4 gap-2">
        <div className="w-3 h-3 rounded-full bg-red-500"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
        <div className="w-3 h-3 rounded-full bg-green-500"></div>
        <span className="ml-auto font-mono text-[10px] text-gray-500">bash -- sys_status</span>
      </div>
      <div className="p-6 font-mono text-sm text-gray-400 flex flex-col gap-2">
        {lines.map((line, index) => {
          const isLast = index === lines.length - 1;
          return (
            <p key={index} className={isLast ? "text-green-400 mt-2" : "text-gray-500"}>
              {line}{isLast ? "_" : ""}
            </p>
          );
        })}
      </div>
    </div>
  );
};

export default TerminalBox;
