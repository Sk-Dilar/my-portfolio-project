import AnimatedSection from './AnimatedSection';
import { FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    num: '01',
    title: 'Healthcare Workforce & Shift Management',
    role: 'Full Stack Lead',
    desc: 'A healthcare workforce and shift management system with admin-controlled operations, featuring NFC-based mobile check-in/out for attendance and visit tracking.',
    tags: ['React', 'Next.js', 'Node.js', 'MongoDB', 'NFC'],
  },
  {
    num: '02',
    title: 'AI Email Support System',
    role: 'Full Stack Developer',
    desc: 'AI-powered email support system integrating SMTP/IMAP, generating context-aware draft replies using LangChain and GPT-4o mini for improved response time and accuracy.',
    tags: ['MERN', 'LangChain', 'GPT-4o', 'SMTP/IMAP'],
  },
  {
    num: '03',
    title: 'Hotel Booking Management System',
    role: 'Full Stack Developer',
    desc: 'Scalable hotel booking system with admin and user modules, managing hotels, rooms, pricing, bookings, Razorpay payments, SSR and dynamic routing in Next.js.',
    tags: ['MERN', 'Next.js', 'Razorpay', 'SSR'],
  },
  {
    num: '04',
    title: 'POS Application',
    role: 'Full Stack Developer',
    desc: 'Point of Sale application for retail operations with real-time data handling, efficient backend workflows, and user-friendly interfaces.',
    tags: ['Meteor.js', 'MongoDB', 'Real-time'],
  },
  {
    num: '05',
    title: 'Pet Food & Accessories E-commerce',
    role: 'Frontend Developer',
    desc: 'Responsive and scalable e-commerce platform with product management, cart, checkout, and order processing with seamless UX across devices.',
    tags: ['MERN', 'Next.js', 'E-commerce'],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 md:py-32 px-5 md:px-20 lg:px-28 relative">
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full bg-accent-purple/[0.06] blur-[130px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto">
        <AnimatedSection>
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[3px] uppercase text-accent-cyan mb-5">
            <span className="inline-block w-8 h-0.5 bg-gradient-to-r from-accent-cyan to-accent-purple rounded" />
            Projects
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-5">
            Selected <span className="gradient-text">works</span>
          </h2>
          <p className="text-base text-slate-400 max-w-[550px] leading-[1.8]">
            Production-grade applications spanning healthcare, AI, hospitality, retail, and e-commerce.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7 mt-12">
          {projects.map((project, i) => (
            <AnimatedSection
              key={project.num}
              delay={0.08 * i}
              className="project-top-bar relative p-8 bg-white/[0.03] border border-white/[0.06] rounded-2xl transition-all duration-400
                hover:border-accent-cyan/30 hover:bg-white/[0.05] hover:-translate-y-2 cursor-default
                hover:shadow-[0_20px_60px_rgba(6,182,212,0.08)] overflow-hidden"
            >
              <span className="font-heading text-xs font-semibold text-slate-600 mb-4 block">{project.num}</span>
              <h3 className="font-heading text-xl font-semibold text-white mb-3 leading-snug">{project.title}</h3>
              <p className="text-xs font-medium text-accent-cyan mb-3">{project.role}</p>
              <p className="text-sm text-slate-400 leading-[1.8] mb-5">{project.desc}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-accent-purple/[0.08] border border-accent-purple/[0.15] rounded-full text-xs font-medium text-accent-purple-light tracking-wide">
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
