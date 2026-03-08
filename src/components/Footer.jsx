import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="px-5 md:px-20 py-10 border-t border-white/[0.06] flex justify-between items-center flex-wrap gap-4">
      <p className="text-xs text-slate-600">
        © {year} SK Dilar. Built with React & Tailwind CSS.
      </p>
      {/* <div className="flex gap-4">
        {[
          { icon: <FiLinkedin />, href: 'https://www.linkedin.com/in/sk-dilar-a3a9b928b' },
          { icon: <FiMail />, href: 'mailto:skdilar4@gmail.com' },
        ].map((s, i) => (
          <a
            key={i}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 flex items-center justify-center rounded-full border border-white/[0.06] text-slate-400
              transition-all duration-400 hover:border-accent-cyan hover:text-accent-cyan hover:bg-accent-cyan/[0.08] hover:-translate-y-0.5"
          >
            {s.icon}
          </a>
        ))}
      </div> */}
    </footer>
  );
};

export default Footer;
