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
    origin: "Colombia · Supremo",
    note: "Cocoa Â· Cherry Â· Molasses",
  },
  {
    name: "Quiet Hours",
    type: "Loose leaf tea",
    price: "$22",
    tone: "moss",
    image: "/images/shop-images/Premium Botanical Tea Collection.png",
    origin: "Hand-picked botanicals",
    note: "Jasmine Â· Pear Â· Soft spice",
  },
  {
    name: "The First Sip",
    type: "Discovery set",
    price: "$38",
    tone: "sand",
    image: "/images/shop-images/Premium Coffee and Tea Gift Set.png",
    origin: "Coffee · tea · tasting notes",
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
  return (
    <main>
      <AnnouncementBar
        message="Free shipping on orders over $60"
        href="#shop"
        actionLabel="Shop now"
      />
      {/*
        Free shipping on orders over $60 <span>â†—</span>
      */}
      <SiteHeader
        cartCount={cartCount}
        onBagClick={() => setCartCount(cartCount + 1)}
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
      />
      <HeroSection />{/*
            Explore the collection <span>â†—</span>
          </a>
        </div>
        <div className="hero-art">
          <Image
            className="hero-image"
            src="/images/hero-images/hero-image-1.jpg"
            alt="Warm latte with heart-shaped foam art on a wooden table"
            fill
            priority
            sizes="(max-width: 800px) 100vw, 50vw"
          />
          <div className="hero-image-overlay" />
          <div className="hero-art-content">
            <span className="hero-art-index">01 / 03</span>
            <p className="art-caption">Morning, made gently</p>
          </div>
        </div>
      </section>*/}
      <BrandMarquee />{/*
        <span>ETHICALLY SOURCED</span>
        <b>âœ³</b>
        <span>SMALL BATCH</span>
        <b>âœ³</b>
        <span>MADE FOR RITUAL</span>
        <b>âœ³</b>
        <span>ETHICALLY SOURCED</span>
      </section>*/}
      <ShopCategorySection />
      <ValuePropositionSection />
      {/*
      <section className="section" id="shop">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Find your ritual</p>
            <h2>
              Made to be <em>noticed.</em>
            </h2>
          </div>
          <a className="text-link" href="#products">
            Shop everything <span>â†—</span>
          </a>
        </div>
        <div className="category-grid">
          <a className="category-card category-coffee" href="#products">
            <div className="category-shape">
              <div className="coffee-beans" />
            </div>
            <div className="category-label">
              <span>01</span>
              <strong>Specialty coffee</strong>
              <i>â†—</i>
            </div>
          </a>
          <a className="category-card category-tea" href="#products">
            <div className="category-shape">
              <div className="tea-cup" />
            </div>
            <div className="category-label">
              <span>02</span>
              <strong>Fine tea</strong>
              <i>â†—</i>
            </div>
          </a>
          <a className="category-card category-gifts" href="#products">
            <div className="category-shape">
              <div className="gift-box" />
            </div>
            <div className="category-label">
              <span>03</span>
              <strong>Gifts &amp; sets</strong>
              <i>â†—</i>
            </div>
          </a>
        </div>
      </section>*/}
      <BrandStorySection />{/*
        <div className="feature-visual">
          <div className="feature-circle">
            <span>âœ¦</span>
            <p>
              ROASTED WITH
              <br />
              INTENTION
            </p>
          </div>
          <div className="feature-stem" />
          <div className="feature-leaf" />
        </div>
        <div className="feature-copy">
          <p className="eyebrow">Our point of view</p>
          <h2>
            Keep the good
            <br />
            <em>close.</em>
          </h2>
          <p>
            We believe the everyday deserves a little more attention. From a
            mountain-grown bean to a hand-picked leaf, each Ember &amp; Leaf
            blend is chosen for the moment it creates.
          </p>
          <a className="button button-outline" href="#journal">
            Read our story <span>â†—</span>
          </a>
        </div>
      </section>*/}
      <section className="section shop-section" id="products">
        <div className="section-heading">
          <div>
            <p className="eyebrow">The good stuff</p>
            <h2>
              Pour something <em>beautiful.</em>
            </h2>
          </div>
          <a className="text-link" href="#shop">
            View all <span>â†—</span>
          </a>
        </div>
        <div className="shop-section-intro">
          <span>THE EMBER &amp; LEAF EDIT</span>
          <p>Small-batch favourites, selected for the way they make a moment feel.</p>
        </div>
        <div className="product-grid">
          {filteredProducts.map((p, i) => (
            <article className="product-card" key={p.name}>
              <button
                className={`product-image ${p.tone}`}
                onClick={() => setCartCount(cartCount + 1)}
                aria-label={`Add ${p.name} to bag`}
              >
                <Image className="product-photo" src={p.image} alt="" fill sizes="(max-width: 800px) 100vw, 33vw" />
                <span className="product-image-shade" />
                <span className="product-number">0{i + 1}</span>
                <span className="product-origin">{p.origin}</span>
                <span className="plus" aria-hidden="true">+</span>
                <span className="product-image-cta">Add to bag</span>
              </button>
              <p className="product-type">{p.type}</p>
              <h3>{p.name}</h3>
              <p className="product-note">{p.note}</p>
              <div className="product-bottom">
                <span>{p.price}</span>
                <button onClick={() => setCartCount(cartCount + 1)}>
                  Add to bag <b>+</b>
                </button>
              </div>
            </article>
          ))}
          {!filteredProducts.length && (
            <p className="search-empty" role="status">
              No cups found for â€œ{searchQuery}â€. Try coffee, tea, or discovery.
            </p>
          )}
        </div>
      </section>
      <JournalSection />{/*
        <div>
          <p className="eyebrow">From the journal</p>
          <h2>
            Notes for a<br />
            <em>slower day.</em>
          </h2>
        </div>
        <div className="journal-card">
          <span>01 / 03</span>
          <p>How to build a morning ritual that actually lasts</p>
          <a href="#story">Read more â†—</a>
        </div>
      </section>*/}
      <Footer />
      {/* Legacy footer markup retained for reference.
      <footer>
        <a className="brand" href="#top">
          <BrandMark />
          <span>
            EMBER <i>&amp;</i> LEAF
          </span>
        </a>
        <p>
          Specialty coffee &amp; tea
          <br />
          for considered living.
        </p>
        <div className="footer-links">
          <a href="#shop">Shop</a>
          <a href="#story">About</a>
          <a href="#journal">Journal</a>
          <a href="#top">Instagram</a>
        </div>
        <small>Â© 2026 Ember &amp; Leaf</small>
      </footer> */}
    </main>
  );
}


