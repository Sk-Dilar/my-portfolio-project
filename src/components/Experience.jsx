import AnimatedSection from './AnimatedSection';

const experiences = [
  {
    company: 'Idiosys Tech Pvt. Ltd.',
    role: 'Associate Software Engineer — Full Stack Lead',
    project: 'Healthcare Workforce & Shift Management System',
    desc: 'Developed a healthcare workforce and shift management system with admin-controlled staff, client, and shift operations, featuring NFC-based mobile check-in/out for attendance and visit tracking, ensuring monitoring and efficient workforce management.',
    tech: ['React', 'Next.js', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    company: 'Idiosys Tech Pvt. Ltd.',
    role: 'Full Stack Developer',
    project: 'Automated Email Support System (AI)',
    desc: 'Built an AI-powered email support system integrating SMTP/IMAP, generating context-aware draft replies using LangChain and GPT-4o mini, calling backend APIs to improve response time, accuracy, consistency, and reliability.',
    tech: ['MERN Stack', 'LangChain', 'GPT-4o', 'SMTP/IMAP'],
  },
  {
    company: 'Idiosys Tech Pvt. Ltd.',
    role: 'Full Stack Developer',
    project: 'Hotel Booking Management System',
    desc: 'Built a scalable hotel booking system with admin and user modules, managing hotels, rooms, pricing, bookings, search, availability, Razorpay payments, optimized performance, SEO, SSR, and dynamic routing in Next.js.',
    tech: ['MERN Stack', 'Next.js', 'Razorpay', 'SSR/SEO'],
  },
  {
    company: 'Idiosys Tech Pvt. Ltd.',
    role: 'Full Stack Developer',
    project: 'POS Application',
    desc: 'Contributed to the development of a Point of Sale application for retail operations, focusing on real-time data handling, efficient backend workflows, and user-friendly interfaces in collaboration with cross-functional teams.',
    tech: ['Meteor.js', 'MongoDB', 'Real-time Data'],
  },
  {
    company: 'Idiosys Tech Pvt. Ltd.',
    role: 'Frontend Developer',
    project: 'Pet Food & Accessories E-commerce',
    desc: 'Developed a responsive and scalable e-commerce platform for pet food and accessories, implementing product management, cart, checkout, and order processing with a seamless user experience across devices.',
    tech: ['MERN Stack', 'Next.js', 'Responsive Design'],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 md:py-32 px-5 md:px-20 lg:px-28 relative">
      <div className="absolute top-0 -left-20 w-[350px] h-[350px] rounded-full bg-accent-cyan/[0.06] blur-[120px] pointer-events-none" />

      <div className="max-w-[900px] mx-auto">
        <AnimatedSection>
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[3px] uppercase text-accent-cyan mb-5">
            <span className="inline-block w-8 h-0.5 bg-gradient-to-r from-accent-cyan to-accent-purple rounded" />
            Experience
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-5">
            Where I've <span className="gradient-text">worked</span>
          </h2>
          <p className="text-base text-slate-400 max-w-[550px] leading-[1.8]">
            Building production-ready applications at Idiosys Tech, spanning healthcare, AI, hospitality, retail, and e-commerce domains.
          </p>
        </AnimatedSection>

        {/* Timeline */}
        <div className="relative mt-12 pl-10 timeline-line">
          {experiences.map((exp, i) => (
            <AnimatedSection
              key={i}
              delay={0.1 * i}
              className="timeline-dot relative mb-12 p-7 bg-white/[0.03] border border-white/[0.06] rounded-2xl transition-all duration-400 hover:border-accent-cyan/30 hover:bg-white/[0.05] hover:translate-x-1.5 cursor-default"
            >
              <span className="font-heading text-xs font-semibold text-accent-cyan uppercase tracking-[2px]">{exp.company}</span>
              <h3 className="font-heading text-lg font-semibold text-white mt-1 mb-1">{exp.project}</h3>
              <p className="text-xs font-medium text-accent-purple mb-3">{exp.role}</p>
              <p className="text-sm text-slate-400 leading-[1.8] mb-4">{exp.desc}</p>
              <div className="flex flex-wrap gap-2">
                {exp.tech.map((t) => (
                  <span key={t} className="px-3 py-1 bg-accent-cyan/[0.08] border border-accent-cyan/[0.15] rounded-full text-xs font-medium text-accent-cyan tracking-wide">
                    {t}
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

export default Experience;
