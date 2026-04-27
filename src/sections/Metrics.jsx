import { useState, useEffect, useRef } from 'react';
import metricsData from '../content/metrics.json';

const CountUpNumber = ({ targetString, duration = 1200 }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  const match = targetString.match(/^(\d+)(.*)$/);
  const targetNumber = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : '';

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || targetNumber === null) return;
    
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * targetNumber));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    
    window.requestAnimationFrame(step);
  }, [isVisible, targetNumber, duration]);

  if (targetNumber === null) return <span ref={ref}>{targetString}</span>;
  return <span ref={ref}>{count}{suffix}</span>;
};

const FlashCard = ({ children, isSpecial }) => {
  const [flashPhase, setFlashPhase] = useState(0); // 0 = default, 1 = flashed, 2 = settled
  const ref = useRef(null);

  useEffect(() => {
    if (!isSpecial) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && flashPhase === 0) {
        setFlashPhase(1);
        setTimeout(() => setFlashPhase(2), 200);
        setTimeout(() => setFlashPhase(3), 400); // 3 = double flash
        setTimeout(() => setFlashPhase(4), 600); // settled
      }
    }, { threshold: 0.5 });
    
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [flashPhase, isSpecial]);

  const flashClasses = isSpecial && (flashPhase === 1 || flashPhase === 3) 
    ? "border-primary bg-primary/20 scale-105 shadow-[0_0_20px_rgba(122,230,192,0.4)]" 
    : "border-outline-variant bg-[#0d1117] hover:border-primary hover:-translate-y-1";

  return (
    <div ref={ref} className={`border p-6 flex flex-row items-center gap-4 transition-all duration-300 ease-out rounded-xl ${flashClasses}`}>
      {children}
    </div>
  );
};

const Metrics = () => {
  const icons = ['star', 'military_tech', 'emoji_events', 'rocket_launch'];
  const colors = ['text-secondary', 'text-[#AFA9EC]', 'text-error', 'text-primary'];

  return (
    <section id="metrics" className="flex flex-col gap-8 scroll-mt-24">
      <div className="flex items-center gap-4">
        <h2 className="font-h2 text-[24px] font-semibold text-on-surface border-l-[3px] border-primary pl-[10px]">Metrics &amp; Achievements.</h2>
        <div className="h-[1px] bg-outline-variant flex-1"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="border border-primary bg-[#0d1511] p-8 flex flex-col items-center justify-center gap-4 text-center col-span-1 md:col-span-3 lg:col-span-1 md:row-span-2 shadow-lg shadow-primary/10 rounded-xl transition-all duration-300 ease-out hover:-translate-y-1 group">
          <span className="material-symbols-outlined text-primary text-5xl mb-2 group-hover:scale-110 transition-transform">code</span>
          <h3 className="font-h1 text-4xl text-on-surface">
            <CountUpNumber targetString={metricsData.primary.value} duration={1200} />
          </h3>
          <p className="font-h2 text-lg text-primary">{metricsData.primary.label}</p>
        </div>
        
        {metricsData.secondary.map((metric, index) => {
          // Identify the "Top 2 / Runner-Up" card for the flash animation
          const isRunnerUp = metric.label.includes("SIH") || metric.value.includes("Runner-Up");
          
          return (
            <FlashCard key={index} isSpecial={isRunnerUp}>
              <span className={`material-symbols-outlined ${colors[index % colors.length]} text-3xl`}>{icons[index % icons.length]}</span>
              <h3 className="font-h2 text-lg text-on-surface">
                <span className="text-on-surface-variant font-code-block text-[12px] uppercase tracking-wider block mb-1 opacity-70">{metric.label}</span>
                {metric.value.match(/^\d+/) ? (
                  <CountUpNumber targetString={metric.value} duration={1200} />
                ) : (
                  metric.value
                )}
              </h3>
            </FlashCard>
          );
        })}
        
      </div>
    </section>
  );
};

export default Metrics;
