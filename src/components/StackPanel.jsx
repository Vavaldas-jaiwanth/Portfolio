import { useState } from 'react';
import stackData from '../content/techstack.json';

const StackPanel = () => {
  const [activeTab, setActiveTab] = useState('backend');

  const tabs = [
    { id: 'backend', label: 'backend.json' },
    { id: 'data', label: 'data.json' },
    { id: 'infra', label: 'infra.json' }
  ];

  const renderJsonStructure = (data) => {
    return (
      <>
        <span className="text-on-surface-variant">{"{"}</span>
        <br />
        {Object.entries(data).map(([key, values], index, array) => (
          <div key={key} className="pl-4">
            <span className="text-primary">"{key}"</span>: <span className="text-on-surface-variant">[</span>
            {values.map((val, vIdx) => (
              <span key={vIdx}>
                <span className="text-[#AFA9EC]">"{val}"</span>{vIdx < values.length - 1 ? <span className="text-on-surface-variant">, </span> : ''}
              </span>
            ))}
            <span className="text-on-surface-variant">]</span>{index < array.length - 1 ? <span className="text-on-surface-variant">,</span> : ''}
          </div>
        ))}
        <span className="text-on-surface-variant">{"}"}</span>
      </>
    );
  };

  return (
    <div className="border border-outline-variant rounded bg-[#0d1117] overflow-hidden flex flex-col lg:flex-row">
      
      <div className="flex flex-row lg:flex-col border-b lg:border-b-0 lg:border-r border-outline-variant bg-surface-dim min-w-[200px] overflow-x-auto">
        <div className="p-3 border-b border-outline-variant flex items-center gap-2 lg:hidden min-w-[60px]">
          <div className="w-3 h-3 rounded-full bg-error"></div>
          <div className="w-3 h-3 rounded-full bg-secondary"></div>
          <div className="w-3 h-3 rounded-full bg-primary"></div>
        </div>
        
        {tabs.map((tab) => (
          <div
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-3 font-code-block text-xs flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap lg:whitespace-normal border-b-2 lg:border-b-0 lg:border-l-2 ${
              activeTab === tab.id 
                ? 'bg-[#111827] text-primary border-primary' 
                : 'text-outline hover:bg-[#111827] hover:text-on-surface border-transparent'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">data_object</span> {tab.label}
          </div>
        ))}
      </div>

      <div className="p-6 font-code-block text-[14px] flex-1 overflow-x-auto text-left">
        <pre className="text-on-surface-variant leading-relaxed">
          <span className="text-outline-variant italic mb-2 block">
            // System configuration map for {activeTab} stack
          </span>
          {renderJsonStructure(stackData[activeTab])}
        </pre>
      </div>

    </div>
  );
};

export default StackPanel;
