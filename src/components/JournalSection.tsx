import Image from "next/image";

type JournalArticle = {
  number: string;
  category: string;
  title: string;
  description: string;
  readingTime: string;
  image: string;
  alt: string;
  featured?: boolean;
};

const articles: JournalArticle[] = [
  {
    number: "01",
    category: "Morning ritual",
    title: "How to build a morning ritual that actually lasts",
    description: "A slower, more generous way to begin the day—one considered cup at a time.",
    readingTime: "4 min read",
    image: "/images/journal/Cozy Morning Coffee Moment.png",
    alt: "Cozy morning coffee moment in warm natural light",
    featured: true,
  },
  {
    number: "02",
    category: "Tea notes",
    title: "The quiet art of brewing better tea",
    description: "Small details that let a beautiful leaf speak for itself.",
    readingTime: "3 min read",
    image: "/images/journal/Sunlit Green Tea Still Life.png",
    alt: "Sunlit green tea still life with a ceramic cup and botanical leaves",
  },
  {
    number: "03",
    category: "Origin notes",
    title: "Why origin changes the way coffee tastes",
    description: "A gentle introduction to the places and people behind every bean.",
    readingTime: "5 min read",
    image: "/images/journal/Rustic Coffee Beans and Harvest Leaves.png",
    alt: "Rustic coffee beans and harvest leaves arranged on a warm surface",
  },
];

function JournalCard({ article }: { article: JournalArticle }) {
  return (
    <article className={`journal-card ${article.featured ? "journal-card-featured" : ""}`}>
      <div className="journal-card-image">
        <Image
          src={article.image}
          alt={article.alt}
          fill
          sizes={article.featured ? "(max-width: 800px) 100vw, 55vw" : "(max-width: 560px) 100vw, (max-width: 800px) 50vw, 28vw"}
        />
        <span className="journal-card-shade" aria-hidden="true" />
        <span className="journal-card-number">{article.number} / 03</span>
        <span className="journal-card-time">{article.readingTime}</span>
      </div>
      <div className="journal-card-content">
        <p className="journal-card-category">{article.category}</p>
        <h3>{article.title}</h3>
        <p className="journal-card-description">{article.description}</p>
        <a href="#story">Read the note <span aria-hidden="true">→</span></a>
      </div>
    </article>
  );
}

export function JournalSection() {
  return (
    <section className="journal-section" id="journal" aria-labelledby="journal-title">
      <div className="journal-intro">
        <div>
          <p className="eyebrow">The Ember &amp; Leaf journal</p>
          <h2 id="journal-title">
            Notes for a<br />
            <em>slower day.</em>
          </h2>
        </div>
        <p className="journal-lead">Ideas, rituals, and considered ways to enjoy the everyday.</p>
      </div>
      <div className="journal-grid">
        {articles.map((article) => (
          <JournalCard article={article} key={article.number} />
        ))}
      </div>
    </section>
  );
}
