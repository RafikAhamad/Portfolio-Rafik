import { profile, stats } from "./../../data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { useCountUp } from "./hooks";
function Stat({ value, suffix, prefix, label, i }) {
  const { ref, value: n } = useCountUp(value);
  return (
    <div className="stat reveal" style={{ ["--i"]: i }}>
      <span className="stat__value" ref={ref}>
        {prefix}
        {n}
        {suffix}
      </span>
      <span className="stat__label">{label}</span>
    </div>
  );
}
export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading
          num="01"
          eyebrow="About me"
          title="Crafting interfaces people enjoy using."
        />
        <div className="about">
          <div className="about__text">
            {profile.summary.map((p, i) => (
              <p key={i} className="reveal" style={{ ["--i"]: i }}>
                {p}
              </p>
            ))}
            <ul className="about__facts reveal">
              <li>
                <span>Based in</span> {profile.location}
              </li>
              <li>
                <span>Focus</span> React · Redux · MERN
              </li>
              <li>
                <span>Status</span> {profile.availability}
              </li>
            </ul>
          </div>
          <div className="stats">
            {stats.map((s, i) => (
              <Stat key={s.label} {...s} i={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
