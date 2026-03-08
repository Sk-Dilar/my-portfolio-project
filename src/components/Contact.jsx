import AnimatedSection from './AnimatedSection';
import { FiMail, FiPhone, FiLinkedin, FiSend } from 'react-icons/fi';

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-32 px-5 md:px-20 lg:px-28 relative">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-accent-cyan/[0.06] blur-[140px] pointer-events-none" />

      <div className="max-w-[800px] mx-auto text-center relative z-10">
        <AnimatedSection>
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[3px] uppercase text-accent-cyan mb-5 justify-center">
            <span className="inline-block w-8 h-0.5 bg-gradient-to-r from-accent-cyan to-accent-purple rounded" />
            Contact
          </span>
          <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
            Let's <span className="gradient-text">work together</span>
          </h2>
          <p className="text-base text-slate-400 max-w-[500px] mx-auto leading-[1.8] mb-12">
            Have a project in mind or want to collaborate? Feel free to reach out — I'm always open to new opportunities.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.15} className="flex flex-wrap justify-center gap-5 mb-10">
          <a
            href="mailto:skdilar4@gmail.com"
            className="flex items-center gap-3 px-7 py-4 bg-white/[0.03] border border-white/[0.06] rounded-2xl
              text-sm font-medium text-white cursor-pointer transition-all duration-400
              hover:border-accent-cyan/30 hover:bg-white/[0.05] hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(6,182,212,0.1)]"
          >
            <FiMail className="text-xl text-accent-cyan" />
            skdilar4@gmail.com
          </a>
          <a
            href="tel:+918585875551"
            className="flex items-center gap-3 px-7 py-4 bg-white/[0.03] border border-white/[0.06] rounded-2xl
              text-sm font-medium text-white cursor-pointer transition-all duration-400
              hover:border-accent-cyan/30 hover:bg-white/[0.05] hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(6,182,212,0.1)]"
          >
            <FiPhone className="text-xl text-accent-cyan" />
            +91 8585875551
          </a>
          <a
            href="https://www.linkedin.com/in/sk-dilar-a3a9b928b"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-7 py-4 bg-white/[0.03] border border-white/[0.06] rounded-2xl
              text-sm font-medium text-white cursor-pointer transition-all duration-400
              hover:border-accent-cyan/30 hover:bg-white/[0.05] hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(6,182,212,0.1)]"
          >
            <FiLinkedin className="text-xl text-accent-cyan" />
            LinkedIn
          </a>
        </AnimatedSection>

        <AnimatedSection delay={0.25}>
          <a
            href="mailto:skdilar4@gmail.com?subject=Let's%20Collaborate"
            className="inline-flex items-center gap-2.5 px-10 py-4 bg-gradient-to-r from-accent-cyan to-accent-purple text-white
              rounded-full text-base font-semibold cursor-pointer transition-all duration-400
              hover:shadow-[0_0_30px_rgba(6,182,212,0.3),0_0_60px_rgba(139,92,246,0.15)] hover:-translate-y-1"
          >
            <FiSend className="text-lg" />
            Send me a message
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Contact;
