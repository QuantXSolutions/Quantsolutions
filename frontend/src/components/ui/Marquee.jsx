function Marquee({ items, duration = 26, textClassName = 'text-white/40', className = '' }) {
  return (
    <div className={`w-full overflow-hidden ${className}`}>
      <div
        className="flex w-max animate-marquee"
        style={{ animationDuration: `${duration}s` }}
      >
        {[...items, ...items].map((item, i) => (
          <span
            key={`${item}-${i}`}
            className={`mx-8 shrink-0 whitespace-nowrap font-mono text-[13px] uppercase tracking-[0.1em] ${textClassName}`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Marquee;
