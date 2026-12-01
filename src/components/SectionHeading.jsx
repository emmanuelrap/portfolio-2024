export default function SectionHeading({ kicker, title, description }) {
  return (
    <header className="section-heading reveal">
      {kicker && <span className="section-heading__kicker">{kicker}</span>}
      <h2 className="section-heading__title">{title}</h2>
      {description && (
        <p className="section-heading__text">{description}</p>
      )}
    </header>
  );
}
