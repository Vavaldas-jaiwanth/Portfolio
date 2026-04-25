import Hero from '../sections/Hero';
import Metrics from '../sections/Metrics';
import CoreStrengths from '../sections/CoreStrengths';
import Projects from '../sections/Projects';
import Experience from '../sections/Experience';
import TechStack from '../sections/TechStack';
import Education from '../sections/Education';
import Contact from '../sections/Contact';

const MainContainer = () => {
  return (
    <main className="flex-1 overflow-y-auto bg-gray-900">
      <div className="max-w-6xl mx-auto px-8">
        
        <Hero />
        <Metrics />
        <CoreStrengths />
        <Projects />
        <Experience />
        <TechStack />
        <Education />
        <Contact />

      </div>
    </main>
  );
};

export default MainContainer;
