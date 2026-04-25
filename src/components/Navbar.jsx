import heroData from '../content/hero.json';

const Navbar = () => {
  return (
    <header className="h-16 bg-gray-800 flex items-center justify-between px-6 border-b border-gray-700 flex-shrink-0">
      <div className="w-64">
        <input 
          type="text" 
          placeholder="Search..." 
          className="w-full bg-gray-900 border border-gray-600 rounded px-3 py-1.5 text-sm text-gray-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        />
      </div>
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-xs font-mono text-green-400">SYS ONLINE</span>
        </div>
        <div className="text-sm font-medium text-gray-200">
          {heroData.name}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
