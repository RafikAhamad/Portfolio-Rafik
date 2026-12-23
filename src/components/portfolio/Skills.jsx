import { marqueeSkills, skillGroups } from "./../../data/portfolio";
import { SectionHeading } from "./SectionHeading";
export function Skills() {
  const loop = [...marqueeSkills, ...marqueeSkills];
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <SectionHeading num="02" eyebrow="Skills" title="My toolkit." />
        <div className="skills">
          {skillGroups.map((g, i) => (
            <article
              key={g.title}
              className="skill-card reveal"
              style={{ ["--i"]: i }}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
              }}
            >
              <span className="skill-card__icon">{g.icon}</span>
              <h3 className="skill-card__title">{g.title}</h3>
              <ul className="tags">
                {g.items.map((s) => (
                  <li key={s} className="tag">
                    {s}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {loop.map((s, i) => (
            <span key={i} className="marquee__item">
              {s} <span className="marquee__dot">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
