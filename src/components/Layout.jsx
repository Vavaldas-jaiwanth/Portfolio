import Sidebar from './Sidebar';
import Navbar from './Navbar';
import MainContainer from './MainContainer';

const Layout = () => {
  return (
    <div className="flex h-screen w-full bg-[#0a0e1a] text-on-surface overflow-hidden font-body-main antialiased selection:bg-primary selection:text-black">
      <Sidebar />
      <div className="flex flex-col flex-1 relative overflow-hidden">
        <Navbar />
        <MainContainer />
      </div>
    </div>
  );
};

export default Layout;
