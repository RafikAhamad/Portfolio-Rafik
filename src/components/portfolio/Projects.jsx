import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "./../../data/portfolio";
import { SectionHeading } from "./SectionHeading";
export function Projects() {
  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <SectionHeading num="04" eyebrow="Projects" title="Things I've built." />
        <div className="projects">
          {projects.map((p, i) => (
            <article
              key={p.name}
              className={`project project--${p.accent} reveal`}
              style={{ ["--i"]: i }}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width - 0.5;
                const y = (e.clientY - r.top) / r.height - 0.5;
                e.currentTarget.style.setProperty("--rx", `${-y * 6}deg`);
                e.currentTarget.style.setProperty("--ry", `${x * 6}deg`);
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.setProperty("--rx", "0deg");
                e.currentTarget.style.setProperty("--ry", "0deg");
              }}
            >
              <a
                className="project__preview"
                href={p.live}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${p.name} live`}
              >
                <div className="browser">
                  <div className="browser__bar">
                    <span />
                    <span />
                    <span />
                    <em>{p.live.replace("https://", "").replace(/\/$/, "")}</em>
                  </div>
                  <div className="browser__screen">
                    <span className="browser__title">{p.name}</span>
                    <span className="browser__kind">{p.kind}</span>
                    <div className="browser__blocks">
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                </div>
              </a>
              <div className="project__body">
                <span className="project__num">0{i + 1}</span>
                <p className="project__kind">{p.kind}</p>
                <h3 className="project__name">{p.name}</h3>
                <p className="project__desc">{p.description}</p>
                <ul className="bullets bullets--compact">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <ul className="tags">
                  {p.stack.map((s) => (
                    <li key={s} className="tag tag--small">
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="project__links">
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--primary btn--sm"
                  >
                    Live demo <ArrowUpRight size={16} />
                  </a>
                  <a
                    href={p.code}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--ghost btn--sm"
                  >
                    <Github size={16} /> Source code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
