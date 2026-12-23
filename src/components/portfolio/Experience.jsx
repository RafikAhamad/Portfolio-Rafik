import { Briefcase, Rocket } from "lucide-react";
import { experience } from "./../../data/portfolio";
import { SectionHeading } from "./SectionHeading";
export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading num="03" eyebrow="Experience" title="Where I've worked." />
        <ol className="timeline">
          {experience.map((job, i) => (
            <li key={job.role} className="timeline__item reveal" style={{ ["--i"]: i }}>
              <span className="timeline__dot">
                {i === 0 ? <Rocket size={16} /> : <Briefcase size={16} />}
              </span>
              <div className="timeline__card">
                <header className="timeline__head">
                  <div>
                    <h3 className="timeline__role">{job.role}</h3>
                    <p className="timeline__company">
                      {job.company}
                      {job.place ? ` · ${job.place}` : ""}
                    </p>
                  </div>
                  <span className="timeline__period">{job.period}</span>
                </header>
                {job.blocks.map((b, j) => (
                  <div key={j} className="timeline__block">
                    {b.name && <h4 className="timeline__project">Project · {b.name}</h4>}
                    <ul className="bullets">
                      {b.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
