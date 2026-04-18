export function PageHero({ eyebrow, title, description }) {
  return (
    <section className="page-hero">
      <div className="container text-center reveal">
        <p className="section-eyebrow">{eyebrow}</p>
        <h1 className="mb-3">{title}</h1>
        <p className="section-text mx-auto mb-0">{description}</p>
      </div>
    </section>
  );
}