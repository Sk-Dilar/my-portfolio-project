import AnimatedSection from './AnimatedSection';



const experiences = [
  {
    company: 'Idiosys Tech',
    role: 'Associate Software Engineer',
    period: 'Nov 2023 – Present',
    desc: 'My journey here has been instrumental in mastering Project & Task Management, Team Collaboration, and taking full Technical Ownership. I specialize in Time Management and Prioritization to meet critical deadlines.',
    achievement: 'Awarded “Rising Star” for dedication, collaboration, and impactful contributions to project delivery.',
    skills: ['Management', 'Collaboration', 'Ownership', 'Prioritization'],
  },
];
const Experience = () => {
  return (
    <section id="experience" className="py-20 md:py-32 px-5 md:px-20 lg:px-28 relative">
      <div className="max-w-[1000px] mx-auto">
        <AnimatedSection>
          <span className="inline-flex items-center gap-3 text-xs font-black tracking-[3px] uppercase text-white mb-6">
            <span className="inline-block w-12 h-1 bg-white rounded-full" />
            Experience
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-7xl font-black leading-[0.9] tracking-tighter uppercase mb-6 text-black">
            Where I've <span className="text-white">worked</span>
          </h2>
          <p className="text-base md:text-lg text-white/90 font-medium leading-[1.8] max-w-xl">
            Building production-ready applications spanning healthcare, AI, hospitality, retail, and e-commerce domains.
          </p>
        </AnimatedSection>

        {/* Timeline */}
        <div className="mt-20 flex flex-col gap-8 md:gap-12">
          {experiences.map((exp, i) => (
            <AnimatedSection
              key={i}
              delay={0.1 * i}
              className="group relative flex flex-col md:flex-row gap-6 md:gap-12 p-8 md:p-10 bg-black rounded-[2rem] transition-all duration-500 hover:-translate-y-2 cursor-default hover:shadow-[0_30px_60px_rgba(0,0,0,0.5)] overflow-hidden"
            >
              {/* Accents */}
              <div className="absolute top-0 left-0 w-2 h-full bg-white transform origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-500" />

              <div className="md:w-1/3 flex flex-col">
                <span className="font-heading text-4xl md:text-5xl font-black text-white/10 tracking-tighter mb-2">0{i+1}</span>
                <span className="font-heading text-xl font-black text-white uppercase tracking-tight">{exp.company}</span>
                <p className="text-xs font-bold uppercase tracking-[2px] text-white/50 mt-2">{exp.role}</p>
               

              </div>

              <div className="md:w-2/3 flex flex-col">
                <h3 className="font-heading text-2xl font-black text-white uppercase mb-4 leading-[1.1]">{exp.period}</h3>
                <p className="text-sm   text-white/80 leading-[1.7] mb-6">
                  {exp.desc}
                </p>
                 <div className="bg-white/5 border-l-4 border-white p-4 mb-0 rounded-r-xl">
                  <p className="text-sm font-bold text-white italic">
                     {exp.achievement}
                  </p>
                </div>
               
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
