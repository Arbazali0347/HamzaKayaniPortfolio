import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const WelcomePreloader = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1600);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[99999] bg-[#080808] flex flex-col items-center justify-center px-6"
        >
          <div className="absolute w-72 h-72 bg-[#0066FF]/10 blur-[120px] rounded-full pointer-events-none" />

          <div className="relative z-10 text-center space-y-4">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="text-[#0066FF] text-[10px] uppercase tracking-[0.7em] font-bold block"
            >
              Welcome To
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-6xl font-light text-white tracking-tight uppercase"
            >
              Hamza <span className="italic font-serif text-white/50">Kayani.</span>
            </motion.h1>

            <div className="w-40 sm:w-52 h-[1px] bg-white/10 mx-auto overflow-hidden mt-5">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full bg-[#0066FF]"
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.35 }}
              className="text-white/40 text-[9px] uppercase tracking-[0.45em] font-light pt-1"
            >
              Founder & CEO · Trade Alpha Zone
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WelcomePreloader;
