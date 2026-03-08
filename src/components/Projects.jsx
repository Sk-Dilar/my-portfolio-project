import AnimatedSection from './AnimatedSection';
import { FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    num: '01',
    title: 'Healthcare Workforce System',
    role: 'Full Stack Lead',
    desc: 'A healthcare workforce and shift management system featuring NFC-based mobile check-in/out for attendance and visit tracking.',
    tags: ['React', 'Next.js', 'Node.js', 'MongoDB'],
  },
  {
    num: '02',
    title: 'AI Email Support System',
    role: 'Full Stack Developer',
    desc: 'AI-powered email support system integrating SMTP/IMAP, generating context-aware draft replies using LangChain and GPT-4o.',
    tags: ['MERN', 'LangChain', 'GPT-4o'],
  },
  {
    num: '03',
    title: 'Hotel Booking System',
    role: 'Full Stack Developer',
    desc: 'Scalable hotel booking system with admin and user modules, managing rooms, pricing, Razorpay payments, and SSR.',
    tags: ['MERN', 'Next.js', 'Razorpay'],
  },
  {
    num: '04',
    title: 'POS Application',
    role: 'Full Stack Developer',
    desc: 'Point of Sale application for retail operations with real-time data handling and efficient backend workflows.',
    tags: ['Meteor.js', 'MongoDB', 'Real-time'],
  },
  {
    num: '05',
    title: 'Pet Food E-commerce',
    role: 'Frontend Developer',
    desc: 'Responsive e-commerce platform with product management, cart, checkout, and order processing across devices.',
    tags: ['MERN', 'Next.js', 'E-commerce'],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 md:py-32 px-5 md:px-20 lg:px-28 relative">
      <div className="max-w-[1200px] mx-auto">
        <AnimatedSection>
          <span className="inline-flex items-center gap-3 text-xs font-black tracking-[3px] uppercase text-white mb-6">
            <span className="inline-block w-12 h-1 bg-white rounded-full" />
            Projects
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-7xl font-black leading-[0.9] tracking-tighter uppercase mb-6 text-black">
            Selected <span className="text-white">works</span>
          </h2>
          <p className="text-base md:text-lg text-white/90 font-medium leading-[1.8] max-w-xl">
            Production-grade applications spanning healthcare, AI, hospitality, retail, and e-commerce.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-16">
          {projects.map((project, i) => (
            <AnimatedSection
              key={project.num}
              delay={0.08 * i}
              className="relative p-8 md:p-10 bg-black rounded-[2rem] transition-all duration-500 hover:-translate-y-3 cursor-default hover:shadow-[0_30px_60px_rgba(0,0,0,0.5)] overflow-hidden group flex flex-col h-full"
            >
              {/* Accents */}
              <div className="absolute top-0 left-0 w-full h-2 bg-white transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              
              <span className="font-heading text-5xl font-black text-white/10 mb-6 block tracking-tighter">
                {project.num}
              </span>
              
              <h3 className="font-heading text-2xl md:text-3xl font-black uppercase text-white mb-2 leading-[1.1] tracking-tight">
                {project.title}
              </h3>
              <p className="text-xs font-bold uppercase tracking-[2px] text-white/50 mb-5">{project.role}</p>
              
              <p className="text-sm md:text-base font-medium text-white/80 leading-[1.7] mb-8 flex-1">
                {project.desc}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-4 py-1.5 bg-white/10 rounded-full text-[10px] font-bold text-white uppercase tracking-widest">
                    {tag}
                  </span>
                ))}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
