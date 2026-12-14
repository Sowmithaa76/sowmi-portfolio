import { FaFilePdf } from "react-icons/fa";
import Section from "./section";
import { profile } from "../data";

export default function About() {
  return (
    <Section id="about" title="About Me">
      <div className="mx-auto max-w-3xl text-center">
        <h3 className="font-display mb-6 text-2xl font-medium tracking-wide text-gold-light md:text-3xl">
          Turning Ideas Into Digital Experiences <span className="text-rose">✦</span>
        </h3>

        <p className="mb-6 text-base leading-8 text-cream/80 md:text-lg">
          I enjoy transforming{" "}
          <strong className="font-semibold text-cream">
            ideas into interactive web experiences
          </strong>{" "}
          — from clean and responsive interfaces to functional applications. My journey has led me
          towards{" "}
          <strong className="font-semibold text-cream">Full Stack Development</strong> and{" "}
          <strong className="font-semibold text-cream">Generative AI</strong>, where creativity
          meets problem-solving.
        </p>

        <div className="mt-8 rounded-2xl border border-gold/20 border-l-4 border-l-gold bg-white/[0.03] p-7 text-left shadow-xl backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-gold/35 hover:bg-white/[0.05]">
          <p className="mb-1 text-xs font-medium tracking-[0.18em] text-rose uppercase">
            Looking Ahead
          </p>
          <h3 className="font-display mb-3 text-2xl font-semibold text-gold-light">
            My Vision
          </h3>
          <p className="leading-7 text-cream/80">
            My goal is to grow into a{" "}
            <strong className="font-semibold text-cream">
              Full Stack Generative AI Developer
            </strong>{" "}
            and build intelligent, meaningful, and user-friendly digital solutions.
          </p>
        </div>

        <a
          href={profile.resume}
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-flex items-center gap-2.5 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold tracking-wide text-navy shadow-lg shadow-gold/15 transition duration-200 hover:-translate-y-0.5 hover:bg-gold-light"
        >
          <FaFilePdf className="text-base" /> View Resume
        </a>
      </div>
    </Section>
  );
}
