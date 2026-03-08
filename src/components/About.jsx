import AnimatedSection from './AnimatedSection';
import { FiBriefcase, FiMapPin, FiBook, FiAward } from 'react-icons/fi';

const About = () => {
  const stats = [
    { number: '2+', label: 'Years Exp' },
    { number: '5+', label: 'Projects' },
    { number: '6+', label: 'Tech Stack' },
  ];

  const infoCards = [
    { icon: <FiBriefcase />, title: 'Current Role', text: 'Associate Software Engineer at Idiosys Tech Pvt. Ltd.' },
    { icon: <FiBook />, title: 'Education', text: 'BSc (Honours) — Narasinha Dutt College, University of Calcutta • CGPA: 7.29/10' },
    { icon: <FiMapPin />, title: 'Location', text: 'Kolkata, India' },
    { icon: <FiAward />, title: 'Specialization', text: 'Scalable web applications, performance optimization, and modern software development' },
  ];

  return (
    <section id="about" className="py-20 md:py-32 px-5 md:px-20 lg:px-28 relative">
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-accent-purple/[0.07] blur-[120px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start">
        {/* Left */}
        <AnimatedSection>
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[3px] uppercase text-accent-cyan mb-5">
            <span className="inline-block w-8 h-0.5 bg-gradient-to-r from-accent-cyan to-accent-purple rounded" />
            About Me
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-5">
            Passionate about <span className="gradient-text">building</span> the web
          </h2>
          <p className="text-base text-slate-400 leading-[1.9] mb-8">
            Full Stack Developer with <strong className="text-white">2 years of hands-on experience</strong> in the MERN stack and Next.js.
            Skilled in building <strong className="text-white">scalable web applications</strong>, collaborating closely with cross-functional teams,
            and quickly adapting to new technologies. Passionate about clean code, performance optimization, and continuous learning in modern software development.
          </p>
          <div className="grid grid-cols-3 gap-4 md:gap-6">
            {stats.map((stat) => (
              <AnimatedSection key={stat.label} delay={0.1} className="text-center p-5 md:p-6 bg-white/[0.03] border border-white/[0.06] rounded-2xl transition-all duration-400 hover:border-accent-cyan/30 hover:bg-white/[0.05] hover:-translate-y-1 cursor-default">
                <div className="font-heading text-3xl md:text-4xl font-bold gradient-text">{stat.number}</div>
                <div className="text-xs text-slate-500 mt-1 uppercase tracking-wider">{stat.label}</div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Right */}
        <AnimatedSection delay={0.2} direction="left" className="flex flex-col gap-4">
          {infoCards.map((card, i) => (
            <AnimatedSection key={card.title} delay={0.1 * (i + 1)} className="p-6 bg-white/[0.03] border border-white/[0.06] rounded-2xl transition-all duration-400 hover:border-accent-cyan/30 hover:translate-x-1 cursor-default">
              <div className="flex items-center gap-3 mb-2.5">
                <span className="text-accent-cyan text-lg">{card.icon}</span>
                <span className="font-heading text-xs font-semibold text-accent-cyan uppercase tracking-[1.5px]">{card.title}</span>
              </div>
              <p className="text-sm text-slate-400 leading-[1.7]">{card.text}</p>
            </AnimatedSection>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
};

export default About;
