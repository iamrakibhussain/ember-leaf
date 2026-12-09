import Image from "next/image";

const storyContent = {
  eyebrow: "Our point of view",
  title: "The everyday",
  titleEmphasis: "deserves more.",
  description:
    "We believe a good cup can change the pace of a day. From mountain-grown beans to carefully selected leaves, every Ember & Leaf choice is made for the quiet rituals that make life feel more like yours.",
  image: "/images/hero-images/hero-image-3.jpg",
  alt: "A warm coffee ritual with a steaming cup and soft natural light",
  caption: "A slower way to begin",
  badge: "ROASTED WITH INTENTION",
  href: "#journal",
};

export function BrandStorySection() {
  return (
    <section
      className="brand-story section"
      id="story"
      aria-labelledby="brand-story-title"
    >
      <div className="brand-story-media brand-story-reveal">
        <Image
          className="brand-story-image"
          src={storyContent.image}
          alt={storyContent.alt}
          fill
          sizes="(max-width: 900px) 100vw, 54vw"
        />
        <span className="brand-story-overlay" aria-hidden="true" />
        <span className="brand-story-badge" aria-hidden="true">
          {storyContent.badge}
        </span>
        <div className="brand-story-caption">
          <span>{storyContent.caption}</span>
          <span>EMBER &amp; LEAF / 01</span>
        </div>
      </div>
      <div className="brand-story-copy brand-story-reveal">
        <p className="eyebrow">{storyContent.eyebrow}</p>
        <h2 id="brand-story-title">
          {storyContent.title}
          <br />
          <em>{storyContent.titleEmphasis}</em>
        </h2>
        <p className="brand-story-description">{storyContent.description}</p>
        <a
          className="button button-outline brand-story-button"
          href={storyContent.href}
        >
          Read our story <span>→</span>
        </a>
        <span className="brand-story-signature">
          Selected slowly · Served beautifully
        </span>
      </div>
    </section>
  );
}
