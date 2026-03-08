import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiDownload, FiX } from 'react-icons/fi';

/* ── Surprise Modal ─────────────────────────────────────────── */
const SurpriseModal = ({ onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      const link = document.createElement('a');
      link.href = '/SK_Dilar_Resume_Cv.pdf';
      link.download = 'SK_Dilar_Resume_Cv.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[2000] flex items-center justify-center px-5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        className="relative bg-dark-800 border border-white/[0.08] rounded-2xl p-8 max-w-md w-full text-center shadow-[0_30px_80px_rgba(0,0,0,0.6)] z-10 overflow-hidden"
        initial={{ scale: 0.7, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.7, opacity: 0, y: 40 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <div className="absolute -top-20 -left-20 w-60 h-60 rounded-full bg-accent-cyan/10 blur-[80px] pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-60 h-60 rounded-full bg-accent-purple/10 blur-[80px] pointer-events-none" />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
          aria-label="Close"
        >
          <FiX size={20} />
        </button>

        <motion.div
          className="text-6xl mb-4 inline-block"
          animate={{ rotate: [0, -12, 12, -8, 0] }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          😄
        </motion.div>

        <h2 className="font-heading text-2xl font-bold text-white mb-3">
          You clicked too hard!
        </h2>
        <p className="text-slate-400 leading-relaxed mb-2 text-base">
          Now you have to help me grow. 🚀
        </p>
        <p className="text-slate-400 leading-relaxed mb-6 text-base">
          I'm putting my CV on your device — go on, take a look! 📄
        </p>

        <motion.button
          onClick={onClose}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-accent-cyan to-accent-purple text-white text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)]"
          whileTap={{ scale: 0.95 }}
        >
          😊 Sounds good!
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

/* ── Hero ───────────────────────────────────────────────────── */
const Hero = () => {
  const [showModal, setShowModal] = useState(false);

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
          <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05]">
            SK <span className="gradient-text">Dilar</span>
          </h1>
          <p className="text-base lg:text-lg text-slate-400 leading-relaxed max-w-lg">
            <strong className="text-white font-semibold">Full Stack Developer</strong> with 2 years of hands-on experience in the{' '}
            <strong className="text-white font-semibold">MERN Stack</strong> &{' '}
            <strong className="text-white font-semibold">Next.js</strong>. Building scalable web apps with clean code and performance optimization.
          </p>
          <div className="flex gap-4 mt-3 flex-wrap justify-center md:justify-start">
            <a
              href="#projects"
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-accent-cyan to-accent-purple text-white text-sm font-semibold
                tracking-wide cursor-pointer transition-all duration-300 hover:-translate-y-0.5 inline-flex items-center gap-2
                hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]"
            >
              View Projects <FiArrowRight />
            </a>
            <a
              href="#contact"
              className="px-8 py-3.5 rounded-full border border-accent-cyan/30 text-white text-sm font-semibold
                tracking-wide cursor-pointer transition-all duration-300 hover:bg-accent-cyan/[0.08] hover:border-accent-cyan hover:-translate-y-0.5
                inline-flex items-center gap-2"
            >
              <FiDownload /> Get In Touch
            </a>
          </div>
        </motion.div>

        {/* ── Photo column ── */}
        <motion.div
          className="flex justify-center items-center order-first md:order-last"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/*
            Single reference div sized exactly to the ball.
            - Speech bubble uses `bottom-full` so it always sits directly above the ball.
            - Rings overflow outward but have pointer-events-none.
            - onClick lives on this div (largest clickable surface).
          */}
          <div
            className="relative w-[260px] h-[260px] md:w-[340px] md:h-[340px] cursor-pointer"
            onClick={() => setShowModal(true)}
          >
            {/* ── Speech bubble (anchored to top of this div) ── */}
            <motion.div
              className="absolute left-1/2 -translate-x-1/2 bottom-[calc(100%+12px)] z-30 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, y: [0, -7, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 1.2 },
                y: { duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 1.2 },
              }}
            >
              <div
                className="bg-dark-800/95 border border-accent-cyan/40 text-white px-4 py-2 rounded-2xl whitespace-nowrap shadow-[0_4px_20px_rgba(6,182,212,0.2)] relative"
                style={{ fontFamily: "'Caveat', cursive", fontSize: '15px', fontWeight: 700 }}
              >
                💙 I'm Dilar's dil, click me for a surprise!
                {/* Tail pointing down */}
                <span
                  className="absolute left-1/2 -translate-x-1/2 top-full"
                  style={{
                    width: 0, height: 0,
                    borderLeft: '9px solid transparent',
                    borderRight: '9px solid transparent',
                    borderTop: '9px solid rgba(17,24,39,0.95)',
                  }}
                />
              </div>
            </motion.div>

            {/* ── Decorating rings (pointer-events-none, overflow outward) ── */}
            <div
              className="ring-dot pointer-events-none absolute rounded-full border border-accent-cyan/30 animate-ring-rotate"
              style={{
                width: 'calc(100% + 80px)', height: 'calc(100% + 80px)',
                top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            />
            <div
              className="pointer-events-none absolute rounded-full border border-accent-purple/10"
              style={{
                width: 'calc(100% + 120px)', height: 'calc(100% + 120px)',
                top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            />

            {/* ── The actual ball ── */}
            <div className="w-full h-full rounded-full overflow-hidden border-[3px] border-transparent hero-image-border flex items-center justify-center transition-transform duration-300 hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(6,182,212,0.25)]">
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

      {/* Easter egg modal */}
      <AnimatePresence>
        {showModal && <SurpriseModal onClose={() => setShowModal(false)} />}
      </AnimatePresence>
    </section>
  );
};

export default Hero;
