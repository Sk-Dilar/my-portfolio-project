import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiDownload, FiX } from 'react-icons/fi';

/* ── Toast hint ─────────────────────────────────────────────── */
const SurpriseToast = ({ onClose }) => (
  <motion.div
    initial={{ opacity: 0, x: 80, y: 0 }}
    animate={{ opacity: 1, x: 0  }}
    exit={{ opacity: 0, x: 80   }}
    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
    className="fixed bottom-24 right-5 z-[1500] flex items-center gap-3 bg-dark-800/95 border border-accent-cyan/30 backdrop-blur-md rounded-2xl px-5 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.5)] max-w-[280px]"
  >
    <span className="text-2xl mt-0.5">🎁</span>
    <p className="text-white text-sm font-medium leading-relaxed flex-1">
      Psst! Try clicking the moving glowing ring for a surprise!
    </p>
    <button
      onClick={onClose}
      className="text-slate-500 hover:text-white transition-colors shrink-0 ml-1"
      aria-label="Dismiss"
    >
      <FiX size={15} />
    </button>

    {/* Progress bar */}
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
    // Check if they already downloaded it in a past session
    const downloadedBefore = localStorage.getItem('hasDownloadedCV');
    
    if (downloadedBefore) {
      setHasDownloaded(true);
    } else {
      // First time: Auto-download and set the flag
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
        <div className="absolute -top-20 -left-20 w-60 h-60 rounded-full bg-accent-cyan/10 blur-[80px] pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-60 h-60 rounded-full bg-accent-purple/10 blur-[80px] pointer-events-none" />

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
  const [showModal, setShowModal]   = useState(false);
  const [showToast, setShowToast]   = useState(false);

  // Show toast 2 s after mount, auto-dismiss after 5 s
  useEffect(() => {
    const show    = setTimeout(() => setShowToast(true),  2000);
    const dismiss = setTimeout(() => setShowToast(false), 7000);
    return () => { clearTimeout(show); clearTimeout(dismiss); };
  }, []);

  return (
    <section id="hero" className="min-h-screen flex items-center px-5 md:px-20 lg:px-28 pt-24 pb-16 relative overflow-hidden">
      {/* Background glow blobs */}
      <div className="absolute top-20 -left-32 w-[500px] h-[500px] rounded-full bg-accent-cyan/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 -right-32 w-[400px] h-[400px] rounded-full bg-accent-purple/10 blur-[120px] pointer-events-none" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center w-full max-w-[1200px] mx-auto relative z-10">

        {/* ── Text ── */}
        <motion.div
          className="flex flex-col gap-5 text-center md:text-left items-center md:items-start"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="text-sm font-medium tracking-[3px] uppercase text-accent-cyan">Hello, I'm</span>
          <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] flex flex-wrap gap-x-4">
            <span className="hero-word">SK</span>
            <span className="relative">
              {/* Underlying outlined text that shows when top layer fades */}
              <span className="absolute inset-0 gradient-text z-0" style={{ WebkitTextStroke: '1.5px', WebkitTextFillColor: 'transparent', opacity: 0.8 }}>
                Dilar
              </span>
              {/* Top layer solid text that fades out on hover */}
              <span className="gradient-text hero-word-accent relative z-10">
                Dilar
              </span>
            </span>
          </h1>
          <p className="text-base lg:text-lg text-slate-400 leading-relaxed max-w-lg">
            <strong className="text-white font-semibold">Full Stack Developer</strong> with 2 years of hands-on experience in the{' '}
            <strong className="text-white font-semibold">MERN Stack</strong> &{' '}
            <strong className="text-white font-semibold">Next.js</strong>. Building scalable web apps with clean code and performance optimization.
          </p>
          <div className="flex gap-4 mt-3 flex-wrap justify-center md:justify-start">
            <a href="#projects"
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-accent-cyan to-accent-purple text-white text-sm font-semibold
                tracking-wide cursor-pointer transition-all duration-300 hover:-translate-y-0.5 inline-flex items-center gap-2
                hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]"
            >
              View Projects <FiArrowRight />
            </a>
            <a href="#contact"
              className="px-8 py-3.5 rounded-full border border-accent-cyan/30 text-white text-sm font-semibold
                tracking-wide cursor-pointer transition-all duration-300 hover:bg-accent-cyan/[0.08] hover:border-accent-cyan hover:-translate-y-0.5
                inline-flex items-center gap-2"
            >
              <FiDownload /> Get In Touch
            </a>
          </div>
        </motion.div>

        {/* ── Photo + Easter egg ── */}
        <motion.div
          className="flex justify-center items-center order-first md:order-last"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/*
            Outer wrapper = the ring's clickable region.
            Sized slightly larger than the photo ball to capture ring-area clicks.
            onClick lives HERE.
          */}
          <div
            className="relative cursor-pointer"
            style={{ width: 'fit-content' }}
            onClick={() => setShowModal(true)}
          >
            {/* Rotating ring — clickable (inherits parent onClick) */}
            <div
              className="ring-dot pointer-events-none absolute rounded-full border border-accent-cyan/30 animate-ring-rotate"
              style={{
                width: 'calc(100% + 80px)', height: 'calc(100% + 80px)',
                top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            />
            {/* Outer decorative ring */}
            <div
              className="pointer-events-none absolute rounded-full border border-accent-purple/10"
              style={{
                width: 'calc(100% + 120px)', height: 'calc(100% + 120px)',
                top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            />

            {/*
              Inner photo ball — clicks STOP HERE (stopPropagation).
              So clicking the photo does NOT open the modal.
              Only clicks on the ring area (outside this div) open it.
            */}
            <div
              className="relative w-[260px] h-[260px] md:w-[340px] md:h-[340px] rounded-full overflow-hidden border-[3px] border-transparent hero-image-border flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
              style={{ cursor: 'default' }}
            >
              <img
                src="/photo.jpg"
                alt="SK Dilar"
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.querySelector('.photo-fallback').style.display = 'flex';
                }}
              />
              <div className="photo-fallback hidden w-full h-full items-center justify-center bg-gradient-to-br from-dark-700 to-dark-900">
                <span className="font-heading text-6xl md:text-7xl font-bold gradient-text">SD</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Toast — slides in from bottom-right after 2 s */}
      <AnimatePresence>
        {showToast && <SurpriseToast onClose={() => setShowToast(false)} />}
      </AnimatePresence>

      {/* Easter egg modal */}
      <AnimatePresence>
        {showModal && <SurpriseModal onClose={() => setShowModal(false)} />}
      </AnimatePresence>
    </section>
  );
};

export default Hero;
