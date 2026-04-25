const TerminalBox = ({ lines }) => {
  return (
    <div className="w-full lg:w-[500px] border border-outline-variant rounded bg-[#0d1117] overflow-hidden flex flex-col shrink-0 shadow-lg shadow-[#5DCAA5]/10">
      
      <div className="h-8 border-b border-outline-variant bg-surface-dim flex items-center px-4 gap-2">
        <div className="w-3 h-3 rounded-full bg-error"></div>
        <div className="w-3 h-3 rounded-full bg-secondary"></div>
        <div className="w-3 h-3 rounded-full bg-primary"></div>
        <span className="ml-auto font-code-block text-[10px] text-outline">bash -- sys_status</span>
      </div>
      
      <div className="p-6 font-code-block text-[14px] text-on-surface-variant flex flex-col gap-2 text-left">
        {lines.map((line, index) => {
          if (line.includes("system_ready:")) {
            return (
              <p key={index} className="mt-2">
                <span className="text-secondary">system_ready:</span> {line.replace("system_ready:", "")}
              </p>
            );
          }
          if (line.includes("initializing")) {
            return <p key={index}><span className="text-primary">{line}</span> <span className="text-outline">[OK]</span></p>;
          }
          if (line.includes("loading_skills")) {
            return <p key={index}><span className="text-[#AFA9EC]">{line}</span></p>;
          }
          if (line.startsWith("-")) {
            return <p key={index} className="pl-4 text-outline">{line}</p>;
          }
          return (
            <p key={index} className="text-outline">
              {line}
            </p>
          );
        })}
        <p className="mt-4"><span className="blink">_</span></p>
      </div>

    </div>
  );
};

export default TerminalBox;
