import { Award, GraduationCap } from "lucide-react";
import { certifications, education } from "./../../data/portfolio";
import { SectionHeading } from "./SectionHeading";
export function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeading num="05" eyebrow="Education" title="Learning & credentials." />
        <div className="edu">
          <div className="edu__list">
            {education.map((e, i) => (
              <article key={e.degree} className="edu-card reveal" style={{ ["--i"]: i }}>
                <span className="edu-card__icon">
                  <GraduationCap size={20} />
                </span>
                <div className="edu-card__body">
                  <h3>{e.degree}</h3>
                  <p>{e.school}</p>
                </div>
                <div className="edu-card__meta">
                  <span className="edu-card__year">{e.year}</span>
                  <span className="edu-card__score">{e.score}</span>
                </div>
              </article>
            ))}
          </div>
          <aside className="cert reveal" style={{ ["--i"]: 2 }}>
            <span className="cert__icon">
              <Award size={28} />
            </span>
            <p className="cert__label">Certification</p>
            {certifications.map((c) => (
              <h3 key={c} className="cert__name">
                {c}
              </h3>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}
