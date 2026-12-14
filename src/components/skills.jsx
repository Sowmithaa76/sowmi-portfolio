import Section from "./section";
import { skills } from "../data";

export default function Skills() {
  return (
    <Section
      id="skills"
      title="My Skills"
      subtitle="Technologies and tools I use to turn ideas into practical digital experiences."
    >
      <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map(({ name, icon: Icon, desc }) => (
          <div
            key={name}
            className="group rounded-2xl border border-gold/20 bg-white/[0.03] px-6 py-8 backdrop-blur-sm transition duration-300 hover:-translate-y-1.5 hover:border-gold/45 hover:bg-white/[0.06] hover:shadow-2xl hover:shadow-gold/[0.06]"
          >
            <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl border border-gold/25 bg-gold/10 text-3xl text-gold transition duration-300 group-hover:scale-105 group-hover:bg-gold group-hover:text-navy">
              <Icon />
            </div>
            <h3 className="mb-2 text-lg font-semibold tracking-wide text-cream">
              {name}
            </h3>
            <p className="text-sm leading-relaxed text-blush/80">{desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
