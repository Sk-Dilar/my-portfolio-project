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
      { name: 'AI Assistants', icon: null },
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 md:py-32 px-5 md:px-20 lg:px-28 relative">
      <div className="absolute top-1/3 -left-10 w-[350px] h-[350px] rounded-full bg-accent-cyan/[0.05] blur-[120px] pointer-events-none" />

      <div className="max-w-[1000px] mx-auto">
        <AnimatedSection>
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[3px] uppercase text-accent-cyan mb-5">
            <span className="inline-block w-8 h-0.5 bg-gradient-to-r from-accent-cyan to-accent-purple rounded" />
            Skills
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-5">
            My <span className="gradient-text">tech stack</span>
          </h2>
          <p className="text-base text-slate-400 max-w-[550px] leading-[1.8]">
            Technologies and tools I use to bring ideas to life.
          </p>
        </AnimatedSection>

        <div className="flex flex-col gap-12 mt-12">
          {skillCategories.map((cat, ci) => (
            <AnimatedSection key={cat.title} delay={0.1 * ci}>
              <h3 className="font-heading text-xs font-semibold text-slate-500 uppercase tracking-[2px] mb-5">{cat.title}</h3>
              <div className="flex flex-wrap gap-3">
                {cat.skills.map((skill, si) => (
                  <AnimatedSection
                    key={skill.name}
                    delay={0.05 * si}
                    className="inline-flex items-center gap-2.5 px-6 py-3 bg-white/[0.03] border border-white/[0.06]
                      rounded-full text-sm font-medium text-white cursor-default transition-all duration-400
                      hover:border-accent-cyan/30 hover:bg-white/[0.05] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(6,182,212,0.1)]"
                  >
                    {skill.icon && <span className="text-lg text-accent-cyan flex items-center">{skill.icon}</span>}
                    {skill.name}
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
