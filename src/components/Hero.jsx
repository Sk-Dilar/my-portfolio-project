import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiDownload } from 'react-icons/fi';

/* ── Toast hint ─────────────────────────────────────────────── */
const SurpriseToast = ({ onClose }) => (
  <motion.div
    initial={{ opacity: 0, x: 80, y: 0 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: 80 }}
    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
    className="fixed bottom-24 right-5 z-[1500] flex items-center gap-3 bg-dark-800/95 border border-accent-cyan/30 backdrop-blur-md rounded-2xl px-5 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.5)] max-w-[280px]"
  >
    <span className="text-2xl mt-0.5">🎁</span>
    <p className="text-white text-sm font-medium leading-relaxed flex-1">
      Psst! Try clicking the moving glowing dot for a surprise!
    </p>
    <button
      onClick={onClose}
      className="text-slate-500 hover:text-white transition-colors shrink-0 ml-1"
      aria-label="Dismiss"
    >
      <FiX size={15} />
    </button>
    <motion.div
      className="absolute bottom-0 left-0 h-[2px] rounded-full bg-gradient-to-r from-accent-cyan to-accent-purple"
      initial={{ width: '100%' }}
      animate={{ width: '0%' }}
      transition={{ duration: 5, ease: 'linear' }}
    />
  </motion.div>
);

/* ── Surprise Modal ─────────────────────────────────────────── */
const SurpriseModal = ({ onClose }) => {
  const [hasDownloaded, setHasDownloaded] = useState(false);

  useEffect(() => {
    const downloadedBefore = localStorage.getItem('hasDownloadedCV');
    if (downloadedBefore) {
      setHasDownloaded(true);
    } else {
      const timer = setTimeout(() => {
        triggerDownload();
        localStorage.setItem('hasDownloadedCV', 'true');
      }, 500);
      return () => clearTimeout(timer);
    }
  }, []);

  const triggerDownload = () => {
    const link = document.createElement('a');
    link.href = '/SK_Dilar_Resume_Cv.pdf';
    link.download = 'SK_Dilar_Resume_Cv.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleManualDownload = () => {
    triggerDownload();
    onClose();
  };

  return (
    <motion.div
      className="fixed inset-0 z-[2000] flex items-center justify-center px-5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        className="relative bg-dark-800 border border-white/[0.08] rounded-2xl p-8 max-w-md w-full text-center shadow-[0_30px_80px_rgba(0,0,0,0.6)] z-10 overflow-hidden"
        initial={{ scale: 0.7, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.7, opacity: 0, y: 40 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors" aria-label="Close">
          <FiX size={20} />
        </button>

        <motion.div
          className="text-6xl mb-4 inline-block"
          animate={{ rotate: [0, -12, 12, -8, 0] }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {hasDownloaded ? '🤔' : '😄'}
        </motion.div>

        {hasDownloaded ? (
          <>
            <h2 className="font-heading text-2xl font-bold text-white mb-3">Back for more?</h2>
            <p className="text-slate-400 leading-relaxed mb-6 text-base">
              Looks like you already have my CV! Do you want to download it again?
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full border border-white/10 text-white text-sm font-semibold hover:bg-white/5 transition-colors"
              >
                No, I'm good
              </button>
              <button
                onClick={handleManualDownload}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-accent-cyan to-accent-purple text-white text-sm font-semibold hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all"
              >
                <FiDownload /> Yes, download again
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 className="font-heading text-2xl font-bold text-white mb-3">You clicked too hard!</h2>
            <p className="text-slate-400 leading-relaxed mb-2 text-base">Now you have to help me grow. 🚀</p>
            <p className="text-slate-400 leading-relaxed mb-6 text-base">
              I'm putting my CV on your device — go on, take a look! 📄
            </p>

            <motion.button
              onClick={onClose}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-accent-cyan to-accent-purple text-white text-sm font-semibold tracking-wide hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all duration-300"
              whileTap={{ scale: 0.95 }}
            >
              😊 Sounds good!
            </motion.button>
          </>
        )}
      </motion.div>
    </motion.div>
  );
};

/* ── Hero ───────────────────────────────────────────────────── */
const Hero = () => {
  const [showModal, setShowModal] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const show = setTimeout(() => setShowToast(true), 2000);
    const dismiss = setTimeout(() => setShowToast(false), 7000);
    return () => { clearTimeout(show); clearTimeout(dismiss); };
  }, []);

  return (
    <section id="hero" className="min-h-[100svh] w-full relative overflow-hidden bg-transparent">
      
      {/* ── Left Metadata (Van Holtz style) ── */}
      <motion.div 
        className="absolute top-20 md:top-24 left-6 md:left-12 lg:left-20 z-20 flex flex-col pt-4"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <span className="text-[10px] md:text-xs tracking-[4px] font-bold text-white/60 mb-2">HELLO, I'M</span>
        <h1 className="font-heading text-4xl md:text-8xl font-black uppercase text-white leading-[0.85] tracking-tighter mb-4">
          SK <br className="hidden md:block"/> Dilar.
        </h1>
         <span className="text-sm md:text-base font-medium text-white/90 leading-relaxed mb-8 md:mb-12 max-w-sm">
           Full Stack Developer with 2 years of hands-on experience in the MERN stack and Next.js.
           Building scalable web apps with clean code and performance optimization.
         </span>
        <div className="flex flex-col md:flex-row gap-8 md:gap-16 text-white text-xs md:text-sm font-bold uppercase tracking-widest mt-auto">
          <div className="flex flex-col gap-1">
            <span className="opacity-60 mb-1 text-[10px]">Role</span>
            <span>Software Engineer</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="opacity-60 mb-1 text-[10px]">Contact</span>
            <a href="mailto:skdilar4@gmail.com" className=" transition-colors">skdilar4@gmail.com</a>
          </div>
        </div>
      </motion.div>

      {/* ── Massive Rotating Dynamic Text ── */}
      <div className="absolute inset-0 hidden md:flex items-center -mt-20 md:-mt-32 justify-end overflow-hidden z-10 pointer-events-none pr-4 md:pr-10 lg:pr-20">
        <motion.div 
          className="vh-heading-container"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="vh-text text-[15vw] leading-[0.85] font-black  uppercase m-0 max-w-[100vw] text-right whitespace-nowrap p-0">
            FULL STACK
          </span>
          <span className="vh-text-outline text-[16vw] leading-[0.85] font-black  uppercase m-0 max-w-[100vw] text-right whitespace-nowrap p-0 -mt-[1vw]">
            DEVELOPER
          </span>
          <span className="vh-text text-[13vw] leading-[0.85] font-black  uppercase m-0 max-w-[100vw] text-right whitespace-nowrap p-0 -mt-[0.5vw]">
            MERN STACK
          </span>
          <span className="vh-text-outline text-[14vw] leading-[0.85] font-black  uppercase m-0 max-w-[100vw] text-right whitespace-nowrap p-0 -mt-[1vw]">
            NEXT JS
          </span>
          <span className="vh-text text-[13vw] leading-[0.85] font-black  uppercase m-0 max-w-[100vw] text-right whitespace-nowrap p-0 -mt-[0.5vw]">
            INNOVATOR
          </span>
        </motion.div>
      </div>

      {/* ── Photo + Easter egg (Scaled and positioned bottom-right) ── */}
      <motion.div
        className="absolute bottom-10 right-10 md:bottom-20 md:right-32 z-30"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 0.8 }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div
          className="relative group/hero-ball"
          style={{ width: 'fit-content' }}
        >
          {/* Outer Ring (Purely visual) */}
          <div
            className="absolute rounded-full border border-white/10 pointer-events-none"
            style={{
              width: 'calc(100% + 120px)', height: 'calc(100% + 120px)',
              top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          />
          
          {/* Rotating Container (No pointer events) */}
          <div
            className="ring-dot absolute rounded-full border border-white/20 animate-ring-rotate pointer-events-none"
            style={{
              width: 'calc(100% + 80px)', height: 'calc(100% + 80px)',
              top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 10
            }}
          >
            {/* The Actual Clickable Dot */}
            <div 
              className="absolute w-5 h-5 bg-white rounded-full cursor-pointer pointer-events-auto hover:scale-125 transition-transform duration-200"
              style={{
                top: '-10px',
                left: '50%',
                transform: 'translateX(-50%)',
                boxShadow: '0 0 20px #fff, 0 0 40px rgba(255, 255, 255, 0.6)'
              }}
              onClick={(e) => {
                e.stopPropagation();
                setShowModal(true);
              }}
            />
          </div>

          {/* Photo Container */}
          <div
            className="relative w-[260px] h-[260px] md:w-[340px] md:h-[340px] rounded-full overflow-hidden border-[3px] border-black hero-image-border flex items-center justify-center transition-transform duration-300 shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
            style={{ zIndex: 5, pointerEvents: 'none' }} // Ensure photo doesn't intercept clicks meant for the orbital dot
          >
            <img
              src="/my_photo.png"
              alt="SK Dilar"
              className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-500 scale-[1.01]"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.querySelector('.photo-fallback').style.display = 'flex';
              }}
            />
            <div className="photo-fallback hidden w-full h-full items-center justify-center bg-black">
              <span className="font-heading text-6xl md:text-7xl font-bold text-white">SD</span>
            </div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {showToast && <SurpriseToast onClose={() => setShowToast(false)} />}
      </AnimatePresence>

      <AnimatePresence>
        {showModal && <SurpriseModal onClose={() => setShowModal(false)} />}
      </AnimatePresence>
    </section>
  );
};

export default Hero;
