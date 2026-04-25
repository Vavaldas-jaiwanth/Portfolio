const Sidebar = () => {
  return (
    <aside className="w-[220px] h-screen bg-gray-800 flex flex-col flex-shrink-0 border-r border-gray-700">
      <div className="p-6 font-bold text-xl tracking-wider border-b border-gray-700 text-white">
        DEV.OS
      </div>
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {['Home', 'Metrics', 'Strengths', 'Projects', 'Experience', 'Stack', 'Education'].map((item) => (
          <a 
            key={item} 
            href={`#${item.toLowerCase()}`} 
            className="block px-4 py-2 rounded hover:bg-gray-700 text-gray-300 hover:text-white transition-colors"
          >
            {item}
          </a>
        ))}
      </nav>
      <div className="p-4 border-t border-gray-700">
        <a 
          href="#contact" 
          className="block w-full py-2 text-center bg-blue-600 hover:bg-blue-500 rounded text-white font-medium transition-colors"
        >
          Contact
        </a>
      </div>
    </aside>
  );
};

export default Sidebar;
