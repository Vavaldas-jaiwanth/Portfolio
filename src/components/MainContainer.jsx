import Hero from '../sections/Hero';
import Metrics from '../sections/Metrics';
import CoreStrengths from '../sections/CoreStrengths';
import Projects from '../sections/Projects';
import Experience from '../sections/Experience';
import TechStack from '../sections/TechStack';
import Education from '../sections/Education';
import Contact from '../sections/Contact';
import FadeIn from './FadeIn';

const MainContainer = () => {
  return (
    <main className="flex-1 overflow-y-auto overflow-x-hidden p-6 lg:p-12 scroll-smooth bg-[#0a0e1a]">
      <div className="max-w-[1440px] mx-auto w-full flex flex-col gap-24">
        <FadeIn><Hero /></FadeIn>
        <FadeIn><CoreStrengths /></FadeIn>
        <FadeIn><Projects /></FadeIn>
        <FadeIn><Experience /></FadeIn>
        <FadeIn><TechStack /></FadeIn>
        <FadeIn><Metrics /></FadeIn>
        <FadeIn><Education /></FadeIn>
        <FadeIn><Contact /></FadeIn>
      </div>
    </main>
  );
};

export default MainContainer;
