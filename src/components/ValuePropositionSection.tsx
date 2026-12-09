type ValuePoint = {
  number: string;
  marker: string;
  title: string;
  description: string;
};

const valuePoints: ValuePoint[] = [
  {
    number: "01",
    marker: "SOURCE",
    title: "Thoughtfully sourced",
    description: "Carefully selected coffee and tea chosen for quality, origin, and character.",
  },
  {
    number: "02",
    marker: "CRAFT",
    title: "Small-batch quality",
    description: "Considered selections made in limited quantities for a more personal experience.",
  },
  {
    number: "03",
    marker: "RITUAL",
    title: "Made for ritual",
    description: "Everyday cups chosen to make a quiet pause feel more intentional.",
  },
  {
    number: "04",
    marker: "GIVING",
    title: "Gifting, elevated",
    description: "Curated coffee, tea, and discovery sets designed for meaningful giving.",
  },
];

function ValuePointCard({ point }: { point: ValuePoint }) {
  return (
    <article className="value-point-card">
      <div className="value-point-topline">
        <span className="value-point-number">{point.number}</span>
        <span className="value-point-marker">{point.marker}</span>
      </div>
      <div className="value-point-body">
        <span className="value-point-glyph" aria-hidden="true">✦</span>
        <h3>{point.title}</h3>
        <p>{point.description}</p>
      </div>
      <span className="value-point-rule" aria-hidden="true" />
    </article>
  );
}

export function ValuePropositionSection() {
  return (
    <section className="value-proposition section" aria-labelledby="value-proposition-title">
      <div className="value-proposition-intro">
        <span className="value-proposition-stamp" aria-hidden="true">
          <i>EMBER</i>
          <b>&amp;</b>
          <i>LEAF</i>
          <small>EST. 2026</small>
        </span>
        <p className="eyebrow">The Ember &amp; Leaf standard</p>
        <h2 id="value-proposition-title">
          Good things,
          <br />
          <em>carefully chosen.</em>
        </h2>
        <p className="value-proposition-lead">
          From the first selection to the final pour, we keep the everyday
          considered, generous, and quietly beautiful.
        </p>
        <span className="value-proposition-signature" aria-hidden="true">
          A considered way to begin
        </span>
      </div>
      <div className="value-points-grid">
        {valuePoints.map((point) => (
          <ValuePointCard key={point.number} point={point} />
        ))}
      </div>
    </section>
  );
}
