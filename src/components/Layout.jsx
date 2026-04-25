import Sidebar from './Sidebar';
import Navbar from './Navbar';
import MainContainer from './MainContainer';

const Layout = () => {
  return (
    <div className="flex h-screen w-full bg-gray-900 text-white overflow-hidden">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Navbar />
        <MainContainer />
      </div>
    </div>
  );
};

export default Layout;
