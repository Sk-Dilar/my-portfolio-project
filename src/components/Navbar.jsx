import { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
  ];

  const scrollTo = (href) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-10 left-0 w-full z-[1000] px-5 md:px-20 h-[70px] flex items-center justify-between transition-all duration-500
      ${scrolled ? 'bg-dark-900/85 backdrop-blur-xl border-b border-white/[0.06]' : ''}`}>

      <div
        className="font-heading text-xl font-bold gradient-text cursor-pointer tracking-tight"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        SK<span className="opacity-50">.</span>Dilar
      </div>

      {/* Desktop links */}
      <div className={`items-center gap-8
        ${open
          ? 'flex flex-col fixed inset-0 bg-dark-900/[0.97] backdrop-blur-[30px] justify-center items-center gap-6 z-[1000]'
          : 'hidden md:flex'
        }`}>
        {links.map((link) => (
          <span
            key={link.href}
            className={`nav-underline relative text-sm font-medium text-slate-400 tracking-wide cursor-pointer 
              transition-colors duration-200 hover:text-white
              ${open ? 'text-lg' : ''}`}
            onClick={() => scrollTo(link.href)}
          >
            {link.label}
          </span>
        ))}
        <button
          className="px-5 py-2 rounded-full bg-gradient-to-r from-accent-cyan to-accent-purple text-white text-sm font-semibold
            tracking-wide cursor-pointer transition-all duration-400 hover:shadow-[0_0_30px_rgba(6,182,212,0.3),0_0_60px_rgba(139,92,246,0.15)] hover:-translate-y-0.5"
          onClick={() => scrollTo('#contact')}
        >
          Contact
        </button>
      </div>

      {/* Hamburger */}
      <button
        className={`flex md:hidden flex-col gap-[5px] cursor-pointer bg-transparent border-none p-1 z-[1001]`}
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        <span className={`block w-6 h-0.5 bg-white rounded transition-all duration-400
          ${open ? 'rotate-45 translate-y-[7px]' : ''}`} />
        <span className={`block w-6 h-0.5 bg-white rounded transition-all duration-400
          ${open ? 'opacity-0' : ''}`} />
        <span className={`block w-6 h-0.5 bg-white rounded transition-all duration-400
          ${open ? '-rotate-45 -translate-y-[7px]' : ''}`} />
      </button>
    </nav>
  );
};

export default Navbar;
