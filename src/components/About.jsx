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
    { icon: <FiBook />, title: 'Education', text: 'BSc (Honours) — Narasinha Dutt College, University of Calcutta' },
    { icon: <FiMapPin />, title: 'Location', text: 'Kolkata, India' },
    { icon: <FiAward />, title: 'Specialization', text: 'Scalable web applications, performance optimization' },
  ];

  return (
    <section id="about" className="py-20 md:py-32 px-5 md:px-20 lg:px-28 relative">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start">
        
        {/* Left */}
        <AnimatedSection>
          <span className="inline-flex items-center gap-3 text-xs font-black tracking-[3px] uppercase text-white mb-6">
            <span className="text-white inline-block w-12 h-1 bg-white rounded-full" />
            About Me
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black leading-[0.9] tracking-tighter uppercase mb-8 text-black">
            Passionate<br/>about <span className="text-white">building</span><br/>the web
          </h2>
          <p className="text-base md:text-lg text-white/90 font-medium leading-[1.8] mb-10 max-w-lg">
            Full Stack Developer with <strong className="text-black font-black">2 years of hands-on experience</strong> in the MERN stack and Next.js.
            Skilled in building scalable web applications, collaborating closely with teams,
            and quickly adapting to new tech.
          </p>
          <div className="grid grid-cols-3 gap-4 md:gap-6">
            {stats.map((stat) => (
              <AnimatedSection key={stat.label} delay={0.1} className="text-center p-5 md:p-6 bg-black rounded-2xl transition-all duration-400 hover:bg-black/70 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] cursor-default">
                <div className="font-heading text-4xl md:text-5xl font-black text-white">{stat.number}</div>
                <div className="text-[10px] text-white/60 mt-2 font-bold uppercase tracking-widest">{stat.label}</div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Right */}
        <AnimatedSection delay={0.2} direction="left" className="flex flex-col gap-5 mt-4 lg:mt-0">
          {infoCards.map((card, i) => (
            <AnimatedSection key={card.title} delay={0.1 * (i + 1)} className="p-6 md:p-8 bg-black border border-black rounded-2xl transition-all duration-400 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] cursor-default group hover:bg-black/70">
              <div className="flex items-center gap-4 mb-3">
                <span className="text-white text-xl group-hover:scale-110 transition-transform">{card.icon}</span>
                <span className="font-heading text-xs font-black text-white uppercase tracking-[2px]">{card.title}</span>
              </div>
              <p className="text-sm md:text-base font-medium text-white/80 leading-[1.6]">{card.text}</p>
            </AnimatedSection>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
};

export default About;
