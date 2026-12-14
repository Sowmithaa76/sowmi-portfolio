import { Link } from "react-router";
import { FaArrowRight } from "react-icons/fa";
import photo from "../assets/profile.jpeg";
import { profile } from "../data";

export default function Hero() {
  return (
    <section
      id="home"
      className="animate-fade-up mx-auto flex min-h-[calc(100vh-4.5rem)] max-w-6xl flex-col items-center justify-center gap-12 px-[8%] pt-28 pb-16 text-center md:flex-row md:gap-16 md:px-[10%] md:text-left"
    >
      <div className="relative shrink-0">
        <div
          aria-hidden="true"
          className="absolute -inset-3 rounded-full bg-gradient-to-tr from-gold/25 via-rose/15 to-transparent blur-xl"
        />
        <img
          src={photo}
          alt={profile.name}
          className="relative size-56 rounded-full border-2 border-gold/70 object-cover shadow-2xl ring-1 ring-gold/30 ring-offset-4 ring-offset-navy md:size-72"
        />
      </div>

      <div className="max-w-xl">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/[0.08] px-4 py-1 text-xs font-medium tracking-[0.2em] text-gold uppercase">
          Hello, I&apos;m
        </p>
        <h1 className="font-display bg-gradient-to-r from-cream via-gold-light to-gold bg-clip-text text-5xl font-semibold tracking-tight text-transparent md:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-blush/90 md:text-lg">
          {profile.title}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold tracking-wide text-navy shadow-lg shadow-gold/15 transition duration-200 hover:-translate-y-0.5 hover:bg-gold-light"
          >
            Get in Touch <FaArrowRight className="text-xs" />
          </Link>
          <Link
            to="/about"
            className="inline-flex items-center rounded-full border border-gold/35 bg-white/[0.03] px-6 py-3 text-sm font-medium tracking-wide text-cream transition duration-200 hover:-translate-y-0.5 hover:border-gold hover:bg-gold/10"
          >
            About Me
          </Link>
        </div>
      </div>
    </section>
  );
}
