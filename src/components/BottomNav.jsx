import { useState, useEffect } from 'react';
import { FiHome, FiUser, FiBriefcase, FiLayers, FiMail } from 'react-icons/fi';
import { motion } from 'framer-motion';

const navItems = [
  { icon: <FiHome />, label: 'Home', href: '#hero' },
  { icon: <FiUser />, label: 'About', href: '#about' },
  { icon: <FiBriefcase />, label: 'Experience', href: '#experience' },
  { icon: <FiLayers />, label: 'Projects', href: '#projects' },
  { icon: <FiMail />, label: 'Contact', href: '#contact' }
];

const BottomNav = () => {
  const [active, setActive] = useState('#hero');

  // Simple scroll spy to highlight active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.querySelector(item.href));
      const scrollPos = window.scrollY + window.innerHeight / 2;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPos) {
          setActive(navItems[i].href);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    /* Full-width wrapper — this is what gets fixed, inner div is centered */
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="fixed bottom-6 inset-x-0 z-[1001] flex justify-center pointer-events-none"
    >
      <div className="pointer-events-auto bg-dark-900/80 backdrop-blur-xl border border-white/[0.08] rounded-full px-3 py-3 shadow-[0_10px_40px_rgba(0,0,0,0.5)] flex items-center justify-center gap-1 sm:gap-2">
        {navItems.map((item) => (
          <button
            key={item.href}
            onClick={() => scrollTo(item.href)}
            className={`relative group p-3 rounded-full flex items-center justify-center text-xl transition-all duration-300
              ${active === item.href ? 'text-white' : 'text-slate-500 hover:text-slate-300 hover:bg-white/[0.04]'}`}
            aria-label={item.label}
          >
            {active === item.href && (
              <motion.span
                layoutId="nav-pill"
                className="absolute inset-0 bg-white/[0.1] rounded-full border border-white/[0.1]"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
            <span className="relative z-10">{item.icon}</span>
            
            {/* Tooltip */}
            <span className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-dark-800 text-xs font-medium text-white rounded border border-white/[0.08] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-xl">
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </motion.div>
  );
};

export default BottomNav;
