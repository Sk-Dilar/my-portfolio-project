import AnimatedSection from './AnimatedSection';
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiExpress,
  SiMongodb, SiTailwindcss, SiAntdesign, SiMeteor,
  SiJavascript, SiGit, SiPostman
} from 'react-icons/si';
import { FiCommand } from 'react-icons/fi';

const skillCategories = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React', icon: <SiReact /> },
      { name: 'Next.js', icon: <SiNextdotjs /> },
      { name: 'JavaScript', icon: <SiJavascript /> },
      { name: 'Tailwind CSS', icon: <SiTailwindcss /> },
      { name: 'Ant Design', icon: <SiAntdesign /> },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', icon: <SiNodedotjs /> },
      { name: 'Express.js', icon: <SiExpress /> },
      { name: 'Meteor.js', icon: <SiMeteor /> },
      { name: 'MongoDB', icon: <SiMongodb /> },
      { name: 'LangChain', icon: <FiCommand /> },
    ],
  },
  {
    title: 'Tools & Workflow',
    skills: [
      { name: 'Git', icon: <SiGit /> },
      { name: 'Postman', icon: <SiPostman /> },
      { name: 'SSR / SEO', icon: null },
      { name: 'REST APIs', icon: null },
      { name: 'AI', icon: null },
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 md:py-32 px-5 md:px-20 lg:px-28 relative">
      <div className="max-w-[1200px] mx-auto">
        <AnimatedSection>
          <span className="inline-flex items-center gap-3 text-xs font-black tracking-[3px] uppercase text-white mb-6">
            <span className="inline-block w-12 h-1 bg-white rounded-full" />
            Skills
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-7xl font-black leading-[0.9] tracking-tighter uppercase mb-6 text-black">
            My <span className="text-white">tech stack</span>
          </h2>
          <p className="text-base md:text-lg text-white/90 font-medium leading-[1.8] max-w-xl">
            Technologies and tools I use to bring ideas to life.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mt-16">
          {skillCategories.map((cat, ci) => (
            <AnimatedSection key={cat.title} delay={0.1 * ci} className="flex flex-col">
              <h3 className="font-heading text-xl md:text-2xl font-black text-black uppercase tracking-tight mb-8 pb-4 border-b-4 border-black inline-block self-start">
                {cat.title}
              </h3>
              <div className="flex flex-col gap-3">
                {cat.skills.map((skill, si) => (
                  <AnimatedSection
                    key={skill.name}
                    delay={0.05 * si}
                    className="group flex items-center justify-between px-6 py-4 bg-black rounded-[1rem] transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(0,0,0,0.5)] cursor-default overflow-hidden relative"
                  >
                    <div className="absolute top-0 left-0 w-1.5 h-full bg-white transform origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-400" />
                    
                    <span className="font-heading text-base font-bold text-white uppercase tracking-wider pl-2">
                      {skill.name}
                    </span>
                    {skill.icon && <span className="text-2xl text-white/40 group-hover:text-white transition-colors">{skill.icon}</span>}
                  </AnimatedSection>
                ))}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
