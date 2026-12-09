import Image from "next/image";

type ShopCategory = {
  number: string;
  name: string;
  description: string;
  meta: string;
  marker: string;
  image: string;
  alt: string;
  className: string;
};

const categories: ShopCategory[] = [
  {
    number: "01",
    name: "Specialty coffee",
    description: "Slow-roasted, richly layered, and ready for your first quiet hour.",
    meta: "Small-batch origins",
    marker: "ROAST",
    image: "/images/shop-category/Rustic Coffee Still Life with Steam.png",
    alt: "Steaming coffee beside roasted beans and a wooden scoop",
    className: "shop-category-feature",
  },
  {
    number: "02",
    name: "Fine tea",
    description: "Botanical leaves and a softer pace for the middle of the day.",
    meta: "Hand-picked leaves",
    marker: "LEAF",
    image: "/images/shop-category/Serene Sage Tea Still Life.png",
    alt: "Sage tea in a ceramic cup beside a matching teapot and fresh leaves",
    className: "shop-category-standard",
  },
  {
    number: "03",
    name: "Gifts & discovery",
    description: "Considered collections made to mark a moment beautifully.",
    meta: "Curated for giving",
    marker: "GIFT",
    image: "/images/shop-category/Luxury Botanical Coffee & Tea Gift Box.png",
    alt: "Luxury coffee and tea gift box arranged with botanical details",
    className: "shop-category-standard",
  },
];

function CategoryCard({ category }: { category: ShopCategory }) {
  return (
    <a className={`shop-category-card ${category.className}`} href="#products">
      <Image
        className="shop-category-image"
        src={category.image}
        alt={category.alt}
        fill
        sizes={category.className === "shop-category-feature" ? "(max-width: 800px) 100vw, 62vw" : "(max-width: 800px) 100vw, 38vw"}
      />
      <span className="shop-category-wash" aria-hidden="true" />
      <div className="shop-category-topline">
        <span className="shop-category-marker">{category.marker}</span>
        <span>{category.meta}</span>
        <span>{category.number} / 03</span>
      </div>
      {category.className === "shop-category-feature" && (
        <span className="shop-category-rail" aria-hidden="true">
          Ember &amp; Leaf / Ritual collection
        </span>
      )}
      <div className="shop-category-copy">
        <span className="shop-category-number">{category.number}</span>
        <div>
          <h3>{category.name}</h3>
          <p>{category.description}</p>
          <span className="shop-category-cta">Explore collection <i aria-hidden="true">↗</i></span>
        </div>
        <span className="shop-category-arrow" aria-hidden="true">↗</span>
      </div>
    </a>
  );
}

export function ShopCategorySection() {
  return (
    <section className="section shop-category-section" id="shop">
      <div className="section-heading shop-category-heading">
        <div>
          <p className="eyebrow">The collections</p>
          <h2>
            Shop by <em>collection.</em>
          </h2>
          <p className="shop-category-lead">
            Three considered ways to make the everyday feel a little more
            beautiful.
          </p>
        </div>
        <a className="text-link" href="#products">
          View all collections <span>→</span>
        </a>
      </div>
      <div className="shop-category-grid">
        {categories.map((category) => (
          <CategoryCard category={category} key={category.number} />
        ))}
      </div>
    </section>
  );
}
