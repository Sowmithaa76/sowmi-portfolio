export default function Section({ id, title, subtitle, children }) {
  return (
    <section
      id={id}
      className="animate-fade-up mx-auto min-h-[calc(100vh-4.5rem)] max-w-6xl px-[8%] pt-28 pb-20 text-center md:px-[10%]"
    >
      <div className="mb-12">
        <div className="mx-auto mb-3 flex items-center justify-center gap-3 text-xs text-gold/75">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold/60" />
          <span aria-hidden="true">✦</span>
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold/60" />
        </div>
        <h2 className="font-display text-4xl font-semibold tracking-tight text-cream md:text-5xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-blush/80 md:text-base">
            {subtitle}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}
