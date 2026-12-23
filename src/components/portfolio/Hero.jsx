import { ArrowDown, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "./../../data/portfolio";
import { useTypewriter } from "./hooks";

export function Hero() {
  const typed = useTypewriter(profile.roles);

  return (
    <section id="top" className="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        <div className="hero__orb hero__orb--1" />
        <div className="hero__orb hero__orb--2" />
        <div className="hero__orb hero__orb--3" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <div className="hero__avatar hero-in" style={{ "--d": "0.05s" }}>
            {profile.photo ? <img src={profile.photo} alt="Rafik Ahmad Shaik" /> : <span>RS</span>}
          </div>
          <p className="hero__badge hero-in" style={{ "--d": "0.1s" }}>
            <span className="pulse-dot" /> Available · {profile.availability}
          </p>

          <p className="hero__hello hero-in" style={{ "--d": "0.2s" }}>
            Hi, I'm
          </p>
          <h1 className="hero__name hero-in" style={{ "--d": "0.3s" }}>
            Rafik Ahmad
            <br />
            <span className="hero__name-outline">Shaik</span>
          </h1>

          <p className="hero__role hero-in" style={{ "--d": "0.45s" }}>
            <span className="hero__role-prompt">&gt;</span> {typed}
            <span className="caret" />
          </p>

          <p className="hero__tagline hero-in" style={{ "--d": "0.55s" }}>
            {profile.tagline}
          </p>

          <div className="hero__actions hero-in" style={{ "--d": "0.65s" }}>
            <a href="#projects" className="btn btn--primary">
              View my work
            </a>
            <a
              href={profile.resumeUrl}
              download="Rafik_Full_Stackresume.pdf"
              className="btn btn--ghost"
            >
              <Download size={18} /> Download resume
            </a>

          </div>

          <div className="hero__meta hero-in" style={{ "--d": "0.75s" }}>
            <span className="hero__location">
              <MapPin size={16} /> {profile.location}
            </span>
            <div className="socials">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="hero__visual hero-in" style={{ "--d": "0.5s" }} aria-hidden="true">
          <div className="code-card">
            <div className="code-card__bar">
              <span />
              <span />
              <span />
              <em>rafik.js</em>
            </div>
            <pre className="code-card__body">
              <code>
                <span className="tk-k">const</span> <span className="tk-v">developer</span> = {"{"}
                {"\n  "}name: <span className="tk-s">"Rafik Ahmad Shaik"</span>,
                {"\n  "}role: <span className="tk-s">"Full-Stack Developer"</span>,
                {"\n  "}experience: <span className="tk-n">3</span>, <span className="tk-c">// years</span>
                {"\n  "}stack: [<span className="tk-s">"React"</span>, <span className="tk-s">"Redux"</span>,
                {"\n    "}<span className="tk-s">"Node"</span>, <span className="tk-s">"Express"</span>, <span className="tk-s">"MongoDB"</span>],
                {"\n  "}accessibility: <span className="tk-s">"WCAG 97%"</span>,
                {"\n  "}openToWork: <span className="tk-k">true</span>,
                {"\n"}{"}"};
              </code>
            </pre>
          </div>
          <div className="float-chip float-chip--1">⚛ React.js</div>
          <div className="float-chip float-chip--2">▲ Node.js</div>
          <div className="float-chip float-chip--3">🍃 MongoDB</div>
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to about">
        <ArrowDown size={18} />
      </a>
    </section>
  );
}
