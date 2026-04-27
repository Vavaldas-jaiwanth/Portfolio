import { useState, useEffect } from 'react';
import heroData from '../content/hero.json';

const TerminalBox = () => {
  const [typedLines, setTypedLines] = useState([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);

  const lines = [
    { text: "$ cat profile.json", type: "cmd" },
    { text: "{", type: "bracket" },
    { text: `  "name": "${heroData.name}",`, type: "kv" },
    { text: `  "role": "Backend Engineer",`, type: "kv" },
    { text: `  "location": "Hyderabad, IN",`, type: "kv" },
    { text: `  "status": "Ready to Collaborate",`, type: "kv" },
    { text: `  "skills": ["Java", "Spring Boot", "React", "Node.js"]`, type: "kv" },
    { text: "}", type: "bracket" }
  ];

  useEffect(() => {
    if (currentLineIndex >= lines.length) return;

    const currentLine = lines[currentLineIndex].text;

    if (currentCharIndex < currentLine.length) {
      let timeoutDelay = 60;
      if ([':', ',', '"'].includes(currentLine.charAt(currentCharIndex))) {
        timeoutDelay = 200;
      }

      const timeout = setTimeout(() => {
        setTypedLines((prev) => {
          const newLines = [...prev];
          if (!newLines[currentLineIndex]) {
            newLines[currentLineIndex] = { ...lines[currentLineIndex], typed: "" };
          } else {
            newLines[currentLineIndex] = { ...newLines[currentLineIndex] };
          }
          if (newLines[currentLineIndex].typed.length === currentCharIndex) {
            newLines[currentLineIndex].typed += currentLine.charAt(currentCharIndex);
          }
          return newLines;
        });
        setCurrentCharIndex((prev) => prev + 1);
      }, timeoutDelay);

      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setCurrentLineIndex((prev) => prev + 1);
        setCurrentCharIndex(0);
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [currentLineIndex, currentCharIndex]);

  const renderTypedContent = (type, typed) => {
    if (type === "cmd") {
      return (
        <>
          {typed.startsWith('$') && <span className="text-primary mr-2">$</span>}
          <span className="text-on-surface-variant">{typed.startsWith('$ ') ? typed.substring(2) : typed}</span>
        </>
      );
    }

    if (type === "bracket") {
      return <span className="text-[#6e7f96]">{typed}</span>;
    }

    if (type === "kv") {
      const colonIndex = typed.indexOf(':');
      if (colonIndex !== -1) {
        const key = typed.substring(0, colonIndex + 1);
        const value = typed.substring(colonIndex + 1);
        return (
          <>
            <span className="text-primary">{key}</span>
            <span className="text-[#AFA9EC]">{value}</span>
          </>
        );
      }
      return <span className="text-primary">{typed}</span>;
    }
    
    return <span>{typed}</span>;
  };

  return (
    <div className="w-full lg:w-[500px] rounded-xl overflow-hidden flex flex-col shrink-0 shadow-2xl transition-all duration-500 hover:shadow-primary/20 hover:-translate-y-1 relative group bg-[#0d1220] border border-[#1e2d40] hover:border-primary/40 backdrop-blur-sm">
      
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
      
      <div className="h-10 border-b border-[#1e2d40] bg-[#111827] flex items-center px-4 gap-2 backdrop-blur-md">
        <div className="w-3 h-3 rounded-full bg-error/90 shadow-[0_0_8px_rgba(255,180,171,0.4)]"></div>
        <div className="w-3 h-3 rounded-full bg-secondary/90 shadow-[0_0_8px_rgba(255,185,93,0.4)]"></div>
        <div className="w-3 h-3 rounded-full bg-primary/90 shadow-[0_0_8px_rgba(122,230,192,0.4)]"></div>
        <div className="ml-auto flex items-center gap-2 px-2 py-0.5 rounded bg-black/20 border border-white/5">
          <span className="material-symbols-outlined text-[12px] text-outline">terminal</span>
          <span className="font-code-block text-[10px] text-outline tracking-wider">jaiwanth@jaiv_sys:~</span>
        </div>
      </div>
      
      <div className="p-6 font-code-block text-[14px] text-on-surface flex flex-col gap-1 text-left relative z-10 leading-relaxed overflow-x-auto min-h-[300px]">
        {typedLines.map((lineData, index) => {
          const isCurrentLine = index === currentLineIndex;
          return (
            <div key={index} className={`whitespace-pre ${lineData.type === 'cmd' ? 'mb-2' : ''}`}>
              {renderTypedContent(lineData.type, lineData.typed)}
              {isCurrentLine && (
                <span className="inline-block w-2 h-3.5 bg-primary/80 animate-pulse ml-1 align-baseline relative top-[2px]"></span>
              )}
            </div>
          );
        })}
        {currentLineIndex >= lines.length && (
          <div className="mt-2 text-primary flex items-center gap-2">
            <span className="mr-1">$</span>
            <span className="w-2 h-4 bg-primary inline-block blink align-middle -mt-1"></span>
          </div>
        )}
      </div>

    </div>
  );
};

export default TerminalBox;
