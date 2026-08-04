function PageHero({ eyebrow, heading, children }) {
  return (
    <section className="border-b border-black/[0.08] bg-app-bg px-6 pb-16 pt-16">
      <div className="mx-auto max-w-[88rem]">
        {eyebrow && (
          <p className="mb-3 font-mono text-[12px] uppercase tracking-[0.15em] text-gold">
            {eyebrow}
          </p>
        )}
        <h1
          className="max-w-3xl text-4xl font-medium leading-tight text-black sm:text-5xl"
          style={{ letterSpacing: '-0.03em' }}
        >
          {heading}
        </h1>
        {children && <div className="mt-6 max-w-2xl space-y-4 text-[15px] leading-relaxed text-black/70">{children}</div>}
      </div>
    </section>
  );
}

export default PageHero;
