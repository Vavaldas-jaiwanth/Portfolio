import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/Layout';
import MainContainer from './components/MainContainer';
import ProjectsPage from './pages/ProjectsPage';
import BootScreen from './components/BootScreen';
import AmbientBackground from './components/AmbientBackground';
import PageTransition from './components/PageTransition';

// Inner component that can access useLocation (must be inside <Router>)
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={
          <PageTransition>
            <MainContainer />
          </PageTransition>
        } />
        <Route path="/projects" element={
          <PageTransition>
            <ProjectsPage />
          </PageTransition>
        } />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  const [isBooted, setIsBooted] = useState(
    sessionStorage.getItem('hasBooted') === 'true'
  );

  return (
    <Router>
      <AmbientBackground />

      <AnimatePresence mode="wait">
        {!isBooted && <BootScreen key="boot" onComplete={() => setIsBooted(true)} />}
      </AnimatePresence>

      <div className={!isBooted ? 'opacity-0 h-screen overflow-hidden' : 'opacity-100 transition-opacity duration-1000'}>
        <Layout>
          <AnimatedRoutes />
        </Layout>
      </div>
    </Router>
  );
}

export default App;
