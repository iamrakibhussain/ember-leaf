"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    image: "/images/hero-images/hero-image-1.jpg",
    alt: "Latte with heart-shaped foam art on a sunlit wooden table",
    label: "The morning pour",
    detail: "Espresso / milk / a little more time",
    objectPosition: "62% center",
  },
  {
    image: "/images/hero-images/hero-image-2.jpg",
    alt: "Freshly roasted coffee beans in warm copper light",
    label: "Roasted with intention",
    detail: "Small batch / slow roast / full character",
    objectPosition: "center center",
  },
  {
    image: "/images/hero-images/hero-image-3.jpg",
    alt: "A warm coffee ritual with a cup of beans and a gold spoon",
    label: "Make space for ritual",
    detail: "Good beans / quiet mornings / everyday pleasure",
    objectPosition: "58% center",
  },
] as const;

const rotationDuration = 5000;

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const rotation = window.setInterval(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % slides.length);
    }, rotationDuration);

    return () => window.clearInterval(rotation);
  }, []);

  return (
    <section className="hero-luxe" id="top" aria-labelledby="hero-title">
      <span className="hero-luxe-frame" aria-hidden="true" />
      <span className="hero-luxe-orbit hero-luxe-orbit-one" aria-hidden="true" />
      <span className="hero-luxe-orbit hero-luxe-orbit-two" aria-hidden="true" />
      <div className="hero-luxe-media">
        <div className="hero-luxe-image-stack">
          {slides.map((slide, index) => (
            <Image
              key={slide.image}
              className={`hero-luxe-image${activeSlide === index ? " is-active" : ""}`}
              src={slide.image}
              alt={activeSlide === index ? slide.alt : ""}
              fill
              loading="eager"
              sizes="100vw"
              style={{ objectPosition: slide.objectPosition }}
              aria-hidden={activeSlide !== index}
            />
          ))}
          <span className="hero-luxe-overlay" aria-hidden="true" />
        </div>

        <div className="hero-luxe-topline" aria-hidden="true">
          <span>EMBER &amp; LEAF / 01</span>
          <span>THE DAILY RITUAL, ELEVATED</span>
        </div>

        <span className="hero-luxe-side-label" aria-hidden="true">
          The atelier of slow mornings
        </span>

        <div className="hero-luxe-gallery-meta" aria-live="polite">
          <span className="hero-luxe-caption">{slides[activeSlide].label}</span>
          <span className="hero-luxe-counter">
            0{activeSlide + 1} <i aria-hidden="true">/</i> 0{slides.length}
          </span>
        </div>

        <div
          className="hero-luxe-controls"
          role="group"
          aria-label="Hero image selection"
        >
          {slides.map((slide, index) => (
            <button
              className={activeSlide === index ? "is-active" : ""}
              key={slide.image}
              type="button"
              aria-label={`Show ${slide.label}`}
              aria-pressed={activeSlide === index}
              onClick={() => setActiveSlide(index)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <i aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      <div className="hero-luxe-content">
        <p className="hero-luxe-eyebrow"><span /> Coffee / tea / ritual</p>
        <h1 id="hero-title">
          Make room
          <br />
          for <em>beautiful.</em>
        </h1>
        <p className="hero-luxe-description">
          Small-batch coffee and thoughtful tea for the moments that deserve a
          little more attention.
        </p>
        <div className="hero-luxe-actions">
          <a className="hero-luxe-primary" href="#products">
            <span>Enter the collection</span>
            <span className="hero-luxe-button-arrow" aria-hidden="true">&rarr;</span>
          </a>
          <a className="hero-luxe-secondary" href="#story">
            <span>Our point of view</span>
            <span className="hero-luxe-button-arrow" aria-hidden="true">&rarr;</span>
          </a>
        </div>
        <div className="hero-luxe-signature">
          <span aria-hidden="true">&amp;</span>
          <p>Small batch / considered origins / beautifully served</p>
        </div>
      </div>

      <div className="hero-luxe-rail" aria-hidden="true">
        <span className="hero-luxe-rail-label">Made for the pause</span>
        <span className="hero-luxe-rail-line" />
        <span>{slides[activeSlide].detail}</span>
        <span className="hero-luxe-scroll">Scroll to explore <b>&darr;</b></span>
      </div>
    </section>
  );
}
