export function SectionHeading({ num, eyebrow, title }) {
  return (
    <div className="section-heading reveal">
      <span className="section-heading__eyebrow">
        <span className="section-heading__num">{num}</span> {eyebrow}
      </span>
      <h2 className="section-heading__title">{title}</h2>
    </div>
  );
}
