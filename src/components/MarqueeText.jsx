const MarqueeText = () => {
  const items = [
    'Full Stack Developer', 'MERN Stack', 'Next.js', 'React',
    'Node.js', 'MongoDB', 'Clean Code', 'Performance',
    'Scalable Apps', 'UI/UX',
  ];

  return (
    <div className="overflow-hidden whitespace-nowrap py-7 border-t border-b border-white/[0.06] bg-white/[0.02]">
      <div className="inline-flex animate-marquee">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="inline-flex items-center gap-4 px-8 font-heading text-xl md:text-2xl font-semibold text-slate-600 uppercase tracking-[2px]">
            <span className="w-2 h-2 rounded-full bg-accent-cyan flex-shrink-0" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export default MarqueeText;
