"use client";

import Image from "next/image";
import { useState } from "react";
import { AnnouncementBar } from "@/src/components/AnnouncementBar";
import { BrandMarquee } from "@/src/components/BrandMarquee";
import { BrandStorySection } from "@/src/components/BrandStorySection";
import { Footer } from "@/src/components/Footer";
import { HeroSection } from "@/src/components/HeroSection";

import { JournalSection } from "@/src/components/JournalSection";
import { ShopCategorySection } from "@/src/components/ShopCategorySection";
import { SiteHeader } from "@/src/components/SiteHeader";
import { ValuePropositionSection } from "@/src/components/ValuePropositionSection";

const products = [
  {
    name: "House No. 01",
    type: "Single origin coffee",
    price: "$24",
    tone: "clay",
    image: "/images/shop-images/Premium Colombia Specialty Coffee Trio.png",
    origin: "Colombia / Supremo",
    note: "Cocoa / Cherry / Molasses",
  },
  {
    name: "Quiet Hours",
    type: "Loose leaf tea",
    price: "$22",
    tone: "moss",
    image: "/images/shop-images/Premium Botanical Tea Collection.png",
    origin: "Hand-picked botanicals",
    note: "Jasmine / Pear / Soft spice",
  },
  {
    name: "The First Sip",
    type: "Discovery set",
    price: "$38",
    tone: "sand",
    image: "/images/shop-images/Premium Coffee and Tea Gift Set.png",
    origin: "Coffee / tea / tasting notes",
    note: "Three considered cups",
  },
];

export default function Home() {
  const [cartCount, setCartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = normalizedQuery
    ? products.filter((product) =>
        [product.name, product.type, product.note].some((value) =>
          value.toLowerCase().includes(normalizedQuery),
        ),
      )
    : products;

  const addToBag = () => setCartCount((currentCount) => currentCount + 1);

  return (
    <main>
      <AnnouncementBar
        message="Free shipping on orders over $60"
        href="#shop"
        actionLabel="Shop now"
      />
      <SiteHeader
        cartCount={cartCount}
        onBagClick={addToBag}
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
      />
      <HeroSection />
      <BrandMarquee />
      <ShopCategorySection />
      <ValuePropositionSection />
      <BrandStorySection />

      <section className="section shop-section" id="products">
        <div className="section-heading">
          <div>
            <p className="eyebrow">The good stuff</p>
            <h2>
              Pour something <em>beautiful.</em>
            </h2>
          </div>
          <a className="text-link" href="#shop">
            View all <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
        <div className="shop-section-intro">
          <span>THE EMBER &amp; LEAF EDIT</span>
          <p>
            Small-batch favourites, selected for the way they make a moment
            feel.
          </p>
        </div>
        <div className="product-grid">
          {filteredProducts.map((product, index) => (
            <article className="product-card" key={product.name}>
              <button
                className={`product-image ${product.tone}`}
                onClick={addToBag}
                aria-label={`Add ${product.name} to bag`}
                type="button"
              >
                <Image
                  className="product-photo"
                  src={product.image}
                  alt=""
                  fill
                  sizes="(max-width: 800px) 100vw, 33vw"
                />
                <span className="product-image-shade" />
                <span className="product-number">0{index + 1}</span>
                <span className="product-origin">{product.origin}</span>
                <span className="plus" aria-hidden="true">
                  +
                </span>
                <span className="product-image-cta">Add to bag</span>
              </button>
              <p className="product-type">{product.type}</p>
              <h3>{product.name}</h3>
              <p className="product-note">{product.note}</p>
              <div className="product-bottom">
                <span>{product.price}</span>
                <button onClick={addToBag} type="button">
                  Add to bag <b aria-hidden="true">+</b>
                </button>
              </div>
            </article>
          ))}
          {!filteredProducts.length && (
            <p className="search-empty" role="status">
              No cups found for &ldquo;{searchQuery}&rdquo;. Try coffee, tea, or
              discovery.
            </p>
          )}
        </div>
      </section>

      <JournalSection />
      <Footer />
    </main>
  );
}
