import { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import MainContainer from './MainContainer';
import GlobalTerminalModal from './GlobalTerminalModal';

const Layout = ({ children }) => {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Toggle on Cmd+K or Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsTerminalOpen(prev => !prev);
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="flex h-screen w-full bg-transparent text-on-surface overflow-hidden font-body-main antialiased selection:bg-primary selection:text-black">
      <Sidebar />
      <div className="flex flex-col flex-1 relative overflow-hidden">
        <Navbar onOpenTerminal={() => setIsTerminalOpen(true)} />
        {children}
      </div>
      <GlobalTerminalModal isOpen={isTerminalOpen} onClose={() => setIsTerminalOpen(false)} />
    </div>
  );
};

export default Layout;
