import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const TopBanner = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  // Create enough items to fill the screen and animate smoothly
  const items = Array(15).fill('OPEN TO WORK');

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -50, opacity: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="fixed top-0 left-0 w-full h-10 bg-[#1d4ed8] z-[1001] flex items-center overflow-hidden"
      >
        <div className="flex whitespace-nowrap animate-marquee items-center h-full">
          {[...items, ...items].map((text, i) => (
            <div key={i} className="flex items-center">
              <span className="text-white font-black italic text-sm tracking-widest px-4">
                {text}
              </span>
              <div className="w-2.5 h-2.5 bg-white rounded-full mx-2 flex-shrink-0"></div>
            </div>
          ))}
        </div>
        
        {/* Close Button */}
        <button 
          onClick={() => setIsVisible(false)}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 flex justify-center items-center bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors z-[1002]"
          aria-label="Close banner"
        >
          &times;
        </button>
      </motion.div>
    </AnimatePresence>
  );
};

export default TopBanner;
