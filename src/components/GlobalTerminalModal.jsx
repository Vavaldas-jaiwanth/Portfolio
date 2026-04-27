import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import heroData from '../content/hero.json';

const GlobalTerminalModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [history, setHistory] = useState([
    { type: 'output', typed: `JAIV_SYS Command Line Interface v1.0.4\nType 'help' for a list of available commands.` }
  ]);
  const [input, setInput] = useState('');
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  
  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setHistoryIndex(-1); // Reset history index on open
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleInputKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIndex = historyIndex + 1;
        if (nextIndex < commandHistory.length) {
          setHistoryIndex(nextIndex);
          setInput(commandHistory[commandHistory.length - 1 - nextIndex]);
        }
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInput(commandHistory[commandHistory.length - 1 - nextIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  };

  const handleCommand = (e) => {
    e.preventDefault();
    const cmd = input.trim();
    const lowerCmd = cmd.toLowerCase();
    
    if (!cmd) return;

    // Save to command history (only if different from last command)
    if (commandHistory.length === 0 || commandHistory[commandHistory.length - 1] !== cmd) {
      setCommandHistory(prev => [...prev, cmd]);
    }
    setHistoryIndex(-1); // reset index

    if (lowerCmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    if (lowerCmd === 'exit' || lowerCmd === 'quit') {
      onClose();
      setInput('');
      return;
    }

    const newEntry = { type: "cmd", typed: cmd };
    const newOutput = { type: "output", typed: "" };

    if (lowerCmd === 'whoami') {
      newOutput.typed = `> ${heroData.name}\n> Full-Stack Backend Engineer`;
    } else if (lowerCmd === 'skills') {
      newOutput.typed = `> Java, Spring Boot, React.js, Node.js, PostgreSQL`;
    } else if (lowerCmd === 'contact') {
      newOutput.typed = `> Email: jaiwnathvavaldas@gmail.com\n> Phone: +91-8309339109`;
    } else if (lowerCmd === 'ls') {
      newOutput.typed = `[Pages]
  profile/       projects_page/

[Sections]
  projects/      experience/    stack/    metrics/    education/    contact/

[Files]
  Jaiwanth__Resume.pdf`;
    } else if (lowerCmd.startsWith('goto ')) {
      const page = lowerCmd.split(' ')[1];
      if (page === 'projects_page' || page === 'projects') {
        newOutput.typed = `> Executing hyper-jump to /projects page...`;
        setTimeout(() => {
          onClose();
          navigate('/projects');
        }, 500);
      } else if (page === 'profile' || page === 'home' || page === '/') {
        newOutput.typed = `> Executing hyper-jump to root profile...`;
        setTimeout(() => {
          onClose();
          navigate('/');
        }, 500);
      } else {
        const validSections = ['projects', 'experience', 'stack', 'skills', 'metrics', 'education', 'contact'];
        if (validSections.includes(page)) {
          newOutput.typed = `> Error: '${page}' is a local section, not a page.\n> Use 'cd ${page}' to scroll to it.`;
        } else {
          newOutput.typed = `> Error: Page '/${page}' does not exist.\n> Available pages: profile, projects_page`;
        }
        newOutput.type = "error";
      }
    } else if (lowerCmd.startsWith('cd ')) {
      const sectionName = lowerCmd.split(' ')[1];
      
      const sectionMap = {
        'hero': 'hero',
        'strengths': 'strengths',
        'projects': 'projects',
        'experience': 'experience',
        'stack': 'stack',
        'skills': 'stack',
        'metrics': 'metrics',
        'education': 'education',
        'contact': 'contact'
      };

      if (sectionName === 'profile') {
        newOutput.typed = `> Error: '${sectionName}' is a separate page.\n> Use 'goto ${sectionName}' to navigate there.`;
        newOutput.type = "error";
      } else if (sectionName === 'projects_page') {
        newOutput.typed = `> Error: '${sectionName}' is a separate page.\n> Use 'goto ${sectionName}' to navigate there.`;
        newOutput.type = "error";
      } else {
        const targetId = sectionMap[sectionName];

        if (targetId) {
          newOutput.typed = `> Changing directory to /${sectionName}...`;
          setTimeout(() => {
            onClose();
            document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
          }, 500);
        } else if (sectionName === '..' || sectionName === '~') {
          newOutput.typed = `> Changing directory to top of page...`;
          setTimeout(() => {
            onClose();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }, 500);
        } else {
          newOutput.typed = `> cd: ${sectionName}: No such local directory.\n> Available: projects, experience, stack, metrics, education, contact`;
          newOutput.type = "error";
        }
      }
    } else if (lowerCmd === 'download resume' || lowerCmd === 'open jaiwanth__resume.pdf') {
      newOutput.typed = `> Initiating secure file transfer: Jaiwanth__Resume.pdf...`;
      setTimeout(() => {
        const link = document.createElement('a');
        link.href = '/Jaiwanth__Resume.pdf';
        link.download = 'Jaiwanth__Resume.pdf';
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }, 600);
    } else if (lowerCmd === 'sudo') {
      newOutput.typed = `> jaiwanth is not in the sudoers file. This incident will be reported.`;
      newOutput.type = "error";
    } else if (lowerCmd === 'help') {
      newOutput.typed = `> Available commands:
> whoami           - Display profile information
> ls               - List system files and directories
> cd <section>     - Scroll to a local section (e.g. cd experience)
> goto <page>      - Navigate to a different page (e.g. goto projects)
> skills           - List technical stack
> contact          - Show contact details
> download resume  - Download official PDF resume
> clear            - Clear terminal window
> exit             - Close terminal`;
    } else {
      newOutput.typed = `> command not found: ${cmd}. Type 'help' to see available commands.`;
      newOutput.type = "error";
    }

    setHistory(prev => [...prev, newEntry, newOutput]);
    setInput('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 bg-[#0a0e1a]/80 backdrop-blur-md transition-opacity" onClick={onClose}>
      <div 
        className="w-full max-w-2xl rounded-xl overflow-hidden flex flex-col shadow-[0_0_50px_rgba(93,202,165,0.15)] bg-[#0d1220] border border-[#1e2d40] border-t-primary/40 animate-[fade-in-up_0.2s_ease-out]"
        onClick={(e) => { e.stopPropagation(); inputRef.current?.focus(); }}
      >
        <div className="h-10 border-b border-[#1e2d40] bg-[#111827] flex items-center px-4 gap-2 shrink-0">
          <div className="w-3 h-3 rounded-full bg-error/90 cursor-pointer hover:bg-error transition-colors" onClick={onClose} title="Close Terminal"></div>
          <div className="w-3 h-3 rounded-full bg-secondary/90"></div>
          <div className="w-3 h-3 rounded-full bg-primary/90 shadow-[0_0_8px_rgba(93,202,165,0.4)]"></div>
          <div className="ml-auto flex items-center gap-2 px-2 py-0.5 rounded bg-black/20 border border-white/5">
            <span className="material-symbols-outlined text-[12px] text-outline">terminal</span>
            <span className="font-code-block text-[10px] text-outline tracking-wider">jaiwanth@jaiv_sys:~</span>
          </div>
        </div>
        
        <div 
          ref={scrollRef}
          className="p-6 font-code-block text-[14px] text-on-surface flex flex-col gap-1 text-left relative z-10 leading-relaxed overflow-y-auto max-h-[60vh] min-h-[350px] scroll-smooth"
        >
          {history.map((line, index) => (
            <div key={index} className={`whitespace-pre-wrap ${line.type === 'cmd' ? 'mt-2 text-on-surface-variant' : ''}`}>
              {line.type === 'cmd' && <span className="text-primary mr-2">$</span>}
              <span className={line.type === 'output' ? 'text-[#AFA9EC]' : line.type === 'error' ? 'text-error' : ''}>
                {line.typed}
              </span>
            </div>
          ))}
          
          <form onSubmit={handleCommand} className="flex gap-2 mt-2">
            <span className="text-primary">$</span>
            <input 
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleInputKeyDown}
              className="bg-transparent border-none outline-none text-on-surface flex-1 font-code-block p-0 focus:ring-0"
              spellCheck="false"
              autoComplete="off"
            />
          </form>
        </div>
      </div>
    </div>
  );
};

export default GlobalTerminalModal;
