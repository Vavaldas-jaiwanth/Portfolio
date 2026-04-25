import { useState } from 'react';
import stackData from '../content/techstack.json';

const StackPanel = () => {
  const [activeTab, setActiveTab] = useState('backend');

  const tabs = [
    { id: 'backend', label: 'backend.json' },
    { id: 'data', label: 'data.json' },
    { id: 'infra', label: 'infra.json' }
  ];

  const renderJsonStructure = (tabId, data) => {
    return (
      <>
        <span className="text-gray-500">{"{"}</span>
        <br />
        <div className="pl-4">
          <span className="text-green-500/80 font-bold">"{tabId}"</span>: <span className="text-gray-500">{"{"}</span>
          <br />
          {Object.entries(data).map(([key, values], index, array) => (
            <div key={key} className="pl-4">
              <span className="text-green-500/80">"{key}"</span>: <span className="text-gray-500">[</span>
              {values.map((val, vIdx) => (
                <span key={vIdx}>
                  <span className="text-purple-300 font-medium">"{val}"</span>{vIdx < values.length - 1 ? <span className="text-gray-500">, </span> : ''}
                </span>
              ))}
              <span className="text-gray-500">]</span>{index < array.length - 1 ? <span className="text-gray-500">,</span> : ''}
            </div>
          ))}
          <span className="text-gray-500">{"}"}</span>
        </div>
        <span className="text-gray-500">{"}"}</span>
      </>
    );
  };

  return (
    <div className="border border-gray-700 rounded-xl bg-[#0d1117] flex flex-col lg:flex-row overflow-hidden shadow-lg shadow-green-500/5 mt-8">
      
      {/* Left side: Tabs */}
      <div className="flex flex-row lg:flex-col border-b lg:border-b-0 lg:border-r border-gray-700 bg-gray-800/50 min-w-[200px] overflow-x-auto">
        <div className="p-3 border-b border-gray-700 flex items-center gap-2 lg:hidden min-w-[60px]">
          <div className="w-3 h-3 rounded-full bg-red-500 shrink-0"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500 shrink-0"></div>
          <div className="w-3 h-3 rounded-full bg-green-500 shrink-0"></div>
        </div>
        
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-4 text-xs font-mono text-left flex items-center gap-2 transition-all whitespace-nowrap lg:whitespace-normal border-b-2 lg:border-b-0 lg:border-l-2 ${
              activeTab === tab.id 
                ? 'bg-[#0a0e1a] text-green-400 border-green-400 font-bold' 
                : 'text-gray-400 hover:bg-[#111827] hover:text-gray-200 border-transparent'
            }`}
          >
            <span className={`font-bold ${activeTab === tab.id ? 'text-green-500' : 'text-gray-600'}`}>{`{}`}</span> {tab.label}
          </button>
        ))}
      </div>

      {/* Right side: Code Panel */}
      <div className="p-6 font-mono text-sm flex-1 overflow-x-auto bg-[#0a0e1a]">
        <pre className="text-left leading-relaxed">
          <span className="text-gray-600 italic mb-6 block">
            // System configuration map for {activeTab} stack
          </span>
          {renderJsonStructure(activeTab, stackData[activeTab])}
        </pre>
      </div>

    </div>
  );
};

export default StackPanel;
