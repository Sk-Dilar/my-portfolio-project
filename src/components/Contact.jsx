import AnimatedSection from './AnimatedSection';
import { FiMail, FiPhone, FiLinkedin, FiSend } from 'react-icons/fi';

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-32 px-5 md:px-20 lg:px-28 relative">
      <div className="max-w-[1000px] mx-auto text-center relative z-10">
        <AnimatedSection>
          <span className="inline-flex items-center gap-3 text-xs font-black tracking-[3px] uppercase text-white mb-6 justify-center">
            <span className="inline-block w-8 h-1 bg-white rounded-full" />
            Contact
            <span className="inline-block w-8 h-1 bg-white rounded-full" />
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-7xl font-black leading-[0.9] tracking-tighter uppercase mb-6 text-black">
            Let's <span className="text-white">work together</span>
          </h2>
          <p className="text-base md:text-lg text-white/90 font-medium leading-[1.8] max-w-[600px] mx-auto mb-16">
            Feel free to reach out <br></br> I'm always open to new opportunities.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.15} className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8 mb-16 w-full max-w-[900px] mx-auto">
          <a
            href="mailto:skdilar4@gmail.com"
            className="flex flex-col items-center justify-center gap-4 p-8 md:p-10 bg-black rounded-[2rem] text-white cursor-pointer transition-all duration-400 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] group h-full"
          >
            <span className="p-4 bg-white/10 rounded-full group-hover:bg-white group-hover:text-black transition-colors duration-400">
              <FiMail className="text-3xl" />
            </span>
            <span className="font-heading text-lg font-black uppercase tracking-tight">skdilar4@gmail.com</span>
          </a>
          <a
            href="tel:+918585875551"
            className="flex flex-col items-center justify-center gap-4 p-8 md:p-10 bg-black rounded-[2rem] text-white cursor-pointer transition-all duration-400 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] group h-full"
          >
            <span className="p-4 bg-white/10 rounded-full group-hover:bg-white group-hover:text-black transition-colors duration-400">
              <FiPhone className="text-3xl" />
            </span>
            <span className="font-heading text-lg font-black uppercase tracking-tight">+91 8585875551</span>
          </a>
          <a
            href="https://www.linkedin.com/in/sk-dilar-a3a9b928b"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-4 p-8 md:p-10 bg-black rounded-[2rem] text-white cursor-pointer transition-all duration-400 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] group h-full"
          >
            <span className="p-4 bg-white/10 rounded-full group-hover:bg-white group-hover:text-black transition-colors duration-400">
              <FiLinkedin className="text-3xl" />
            </span>
            <span className="font-heading text-lg font-black uppercase tracking-tight">LinkedIn</span>
          </a>
        </AnimatedSection>

        <AnimatedSection delay={0.25}>
          <a
            href="mailto:skdilar4@gmail.com?subject=Let's%20Collaborate"
            className="inline-flex items-center justify-center gap-4 px-12 py-6 bg-black text-white rounded-full font-heading text-xl font-black uppercase tracking-widest cursor-pointer transition-all duration-400 hover:bg-black/80 hover:-translate-y-1 overflow-hidden relative group"
          >
            <div className="absolute inset-0 w-full h-full bg-white transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 z-0" />
            <span className="relative z-10 flex items-center gap-4 group-hover:text-black transition-colors duration-300">
              <FiSend className="text-2xl" />
              Send me a message
            </span>
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Contact;
