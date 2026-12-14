import Section from "./section";
import { education } from "../data";

export default function Education() {
  return (
    <Section
      id="education"
      title="Education"
      subtitle="My academic journey and educational background"
    >
      <div className="relative mx-auto flex max-w-3xl flex-col gap-7 pl-6 text-left before:absolute before:top-3 before:bottom-3 before:left-2 before:w-px before:bg-gradient-to-b before:from-gold/60 before:via-rose/40 before:to-transparent md:pl-8">
        {education.map((e) => (
          <div
            key={e.title}
            className="relative rounded-2xl border border-gold/20 bg-white/[0.03] p-6 shadow-xl backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-gold/40 hover:bg-white/[0.05] md:p-7"
          >
            <span
              aria-hidden="true"
              className="absolute top-8 -left-[1.4rem] size-3 rounded-full border-2 border-gold bg-navy shadow-[0_0_12px_rgba(214,175,109,0.7)] md:-left-[1.9rem]"
            />
            <span className="inline-block rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-medium tracking-wider text-gold">
              {e.year}
            </span>
            <h3 className="font-display mt-3 mb-1.5 text-2xl font-semibold text-cream">
              {e.title}
            </h3>
            <h4 className="mb-3 text-sm font-medium text-rose">{e.school}</h4>
            <p className="text-sm leading-7 text-cream/80 md:text-base">{e.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
