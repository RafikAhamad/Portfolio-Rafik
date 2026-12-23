import { useState } from "react";
import { Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { profile } from "./../../data/portfolio";
import { SectionHeading } from "./SectionHeading";
export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };
  const channels = [
    {
      icon: <Mail size={18} />,
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      icon: <Phone size={18} />,
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
    },
    {
      icon: <Linkedin size={18} />,
      label: "LinkedIn",
      value: "shaik-rafik-ahmad",
      href: profile.linkedin,
    },
    { icon: <Github size={18} />, label: "GitHub", value: "RafikAhamad", href: profile.github },
    { icon: <MapPin size={18} />, label: "Location", value: profile.location },
  ];
  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <SectionHeading num="06" eyebrow="Contact" title="Let's build something together." />
        <div className="contact">
          <div className="contact__info reveal">
            <p className="contact__lead">
              I'm an immediate joiner and open to frontend and full-stack roles. Have a project or
              an opening? My inbox is always open.
            </p>
            <ul className="channels">
              {channels.map((c) => (
                <li key={c.label}>
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="channel"
                    >
                      <span className="channel__icon">{c.icon}</span>
                      <span>
                        <small>{c.label}</small>
                        {c.value}
                      </span>
                    </a>
                  ) : (
                    <div className="channel">
                      <span className="channel__icon">{c.icon}</span>
                      <span>
                        <small>{c.label}</small>
                        {c.value}
                      </span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <form className="contact__form reveal" style={{ ["--i"]: 1 }} onSubmit={onSubmit}>
            <label className="field">
              <input
                required
                placeholder=" "
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <span>Your name</span>
            </label>
            <label className="field">
              <input
                required
                type="email"
                placeholder=" "
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <span>Your email</span>
            </label>
            <label className="field">
              <textarea
                required
                rows={5}
                placeholder=" "
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              <span>Your message</span>
            </label>
            <button type="submit" className="btn btn--primary btn--block">
              Send message <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
