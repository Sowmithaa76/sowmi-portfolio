import { useState } from "react";
import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaGithub,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaCheckCircle,
} from "react-icons/fa";
import Section from "./section";

const contactInfo = [
  {
    icon: FaEnvelope,
    label: "Email",
    text: "sowmithaasowmi8@gmail.com",
    href: "mailto:sowmithaasowmi8@gmail.com",
  },
  {
    icon: FaPhone,
    label: "Phone",
    text: "+91 89039 76389",
    href: "tel:+918903976389",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    text: "linkedin.com/in/sowmithaa-pasupathi",
    href: "https://www.linkedin.com/in/sowmithaa-pasupathi-90aa312a4",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    text: "github.com/Sowmithaa76",
    href: "https://github.com/Sowmithaa76",
  },
  {
    icon: FaMapMarkerAlt,
    label: "Location",
    text: "Coimbatore, Tamil Nadu, India",
  },
];

const INITIAL_FORM = { name: "", email: "", subject: "", message: "" };

const inputClass =
  "w-full rounded-xl border border-gold/20 bg-navy/60 px-4 py-3 text-sm text-cream placeholder:text-blush/45 transition duration-200 focus:border-gold focus:bg-navy/80 focus:ring-2 focus:ring-gold/20 focus:outline-none";

const labelClass = "mb-1.5 block text-xs font-medium tracking-wider text-blush/80 uppercase";

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [sent, setSent] = useState(false);

  const handleChange = ({ target: { name, value } }) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (sent) setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form); // replace with EmailJS (see Step 7)
    setSent(true);
    setForm(INITIAL_FORM);
  };

  return (
    <Section
      id="contact"
      title="Contact Me"
      subtitle="I'd love to hear from you — for opportunities, projects or collaborations."
    >
      <div className="mx-auto grid max-w-5xl items-start gap-10 text-left md:grid-cols-12">
        <div className="space-y-4 md:col-span-5">
          {contactInfo.map(({ icon: Icon, label, text, href }) => (
            <div
              key={label}
              className="group flex items-center gap-4 rounded-2xl border border-gold/15 bg-white/[0.03] p-4 backdrop-blur-sm transition duration-200 hover:border-gold/35 hover:bg-white/[0.05]"
            >
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-gold/10 text-lg text-gold transition duration-200 group-hover:bg-gold group-hover:text-navy">
                <Icon />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium tracking-wider text-blush/70 uppercase">
                  {label}
                </p>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-0.5 block truncate text-sm font-medium text-cream transition hover:text-gold"
                  >
                    {text}
                  </a>
                ) : (
                  <p className="mt-0.5 text-sm font-medium text-cream">{text}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-gold/20 bg-white/[0.03] p-6 shadow-2xl backdrop-blur-sm sm:p-8 md:col-span-7"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className={labelClass}>
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="contact-email" className={labelClass}>
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className={labelClass}>
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              placeholder="Project, opportunity or hello"
              value={form.subject}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="contact-message" className={labelClass}>
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Write your message here..."
              value={form.message}
              onChange={handleChange}
              required
              className={`${inputClass} min-h-36 resize-y`}
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-semibold tracking-wide text-navy shadow-lg shadow-gold/15 transition duration-200 hover:-translate-y-0.5 hover:bg-gold-light"
          >
            <FaPaperPlane className="text-xs" />
            Send Message
          </button>

          {sent && (
            <p className="flex items-center gap-2 rounded-xl border border-gold/30 bg-gold/10 px-4 py-3 text-sm text-gold-light">
              <FaCheckCircle className="shrink-0 text-gold" />
              Thank you! Your message has been sent.
            </p>
          )}
        </form>
      </div>
    </Section>
  );
}
