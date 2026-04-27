import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const bootLines = [
  "BIOS Date 10/24/25 14:32:00 Ver 09.00.06",
  "CPU: JAIV_SYS Quantum Processor @ 4.2GHz",
  "Memory: 64TB Ram OK",
  "Mounting secure filesystem... [OK]",
  "Loading UI modules... [OK]",
  "Establishing remote uplink... [OK]",
  "Decrypting portfolio assets... [OK]",
  "Bypassing security protocols... [OK]",
  "Welcome, Guest. Access Granted."
];

const BootScreen = ({ onComplete }) => {
  const [lines, setLines] = useState([]);

  useEffect(() => {
    let delay = 0;
    bootLines.forEach((line, index) => {
      // Make the final line pause for dramatic effect
      const timeOffset = index === bootLines.length - 1 ? 800 : Math.random() * 100 + 50;
      delay += timeOffset;
      
      setTimeout(() => {
        setLines(prev => [...prev, line]);
      }, delay);
    });

    // Unmount and fade out after printing
    setTimeout(() => {
      sessionStorage.setItem('hasBooted', 'true');
      onComplete();
    }, delay + 1200);

  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[99999] bg-[#0a0e1a] flex flex-col justify-end p-8 font-code-block text-[13px] text-primary"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      <div className="max-w-3xl w-full mx-auto flex flex-col gap-1 pb-10">
        {lines.map((line, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, x: -10 }} 
            animate={{ opacity: 1, x: 0 }}
            className={`${i === bootLines.length - 1 ? 'text-[#8af7cf] font-bold mt-4 animate-pulse text-[15px]' : 'opacity-80'}`}
          >
            {line}
          </motion.div>
        ))}
        {/* Blinking cursor */}
        <div className="w-2.5 h-4 bg-primary animate-pulse mt-1"></div>
      </div>
    </motion.div>
  );
};

export default BootScreen;
