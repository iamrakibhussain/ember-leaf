const values = ["Ethically sourced", "Small batch", "Made for ritual"];

function ValueTrack({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="marquee-track" aria-hidden={hidden}>
      {values.map((value) => (
        <span className="marquee-value" key={value}>
          <span>{value}</span>
          <b aria-hidden="true">✦</b>
        </span>
      ))}
    </div>
  );
}

export function BrandMarquee() {
  return (
    <section className="marquee" aria-label="Our sourcing values">
      <div className="marquee-heading">
        <span className="marquee-rule" aria-hidden="true" />
        <span>Our considered standard</span>
        <span className="marquee-rule" aria-hidden="true" />
      </div>
      <div className="marquee-window" tabIndex={0}>
        <div className="marquee-motion">
          <ValueTrack />
          <ValueTrack hidden />
        </div>
      </div>
    </section>
  );
}
