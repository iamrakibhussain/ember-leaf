"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const heroSlides = [
  {
    src: "/images/hero-images/hero-image-1.jpg",
    alt: "Warm latte with heart-shaped foam art on a wooden table",
    label: "Morning, made gently",
    detail: "A softer start",
  },
  {
    src: "/images/hero-images/hero-image-2.jpg",
    alt: "Dark roasted coffee beans in soft natural light",
    label: "Roasted with intention",
    detail: "Depth in every pour",
  },
  {
    src: "/images/hero-images/hero-image-3.jpg",
    alt: "A considered cup of coffee surrounded by roasted beans",
    label: "Small rituals, well chosen",
    detail: "Made for the pause",
  },
] as const;

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      isPaused
    )
      return;
    const timer = window.setInterval(
      () => setActiveSlide((current) => (current + 1) % heroSlides.length),
      6500,
    );
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const slide = heroSlides[activeSlide];

  return (
    <section className="hero" id="top" aria-label="Ember & Leaf introduction">
      <div className="hero-copy">
        <div className="hero-copy-topline">
          <p className="eyebrow">A slower way to begin</p>
          <span className="hero-season">Est. for the everyday</span>
        </div>
        <h1>
          Good things
          <br />
          <em>take time.</em>
        </h1>
        <p className="hero-intro">
          Thoughtfully sourced coffee and tea for the rituals that make a day
          feel like yours.
        </p>
        <div className="hero-actions">
          <a className="button button-dark hero-primary-action" href="#shop">
            Explore the collection <span aria-hidden="true">↗</span>
          </a>
          <a className="hero-secondary-action" href="#story">
            Our point of view <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="hero-signature">
          <span className="hero-signature-mark" aria-hidden="true">
            ✦
          </span>
          <p>
            For slow mornings
            <br />
            and good company.
          </p>
        </div>
      </div>

      <div
        className="hero-art"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
      >
        <div className="hero-image-stack" aria-live="polite">
          {heroSlides.map((item, index) => (
            <Image
              className={`hero-image ${index === activeSlide ? "is-active" : ""}`}
              key={item.src}
              src={item.src}
              alt={index === activeSlide ? item.alt : ""}
              fill
              priority={index === 0}
              sizes="(max-width: 800px) 100vw, 50vw"
            />
          ))}
        </div>
        <div className="hero-image-overlay" />
        <div className="hero-art-topline">
          <span>EMBER / LEAF</span>
          <span>VOL. 01</span>
        </div>
        <div className="hero-art-content">
          <div>
            <span className="hero-art-index">0{activeSlide + 1} / 03</span>
            <p className="art-caption" key={slide.label}>
              {slide.label}
            </p>
          </div>
          <span className="hero-art-detail">{slide.detail}</span>
        </div>
        <div className="hero-slide-controls" aria-label="Hero image controls">
          {heroSlides.map((item, index) => (
            <button
              aria-label={`Show hero image ${index + 1}`}
              aria-pressed={index === activeSlide}
              className={index === activeSlide ? "is-active" : ""}
              key={item.src}
              onClick={() => setActiveSlide(index)}
              type="button"
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <i />
            </button>
          ))}
        </div>
      </div>

      <div className="hero-lower-rail">
        <div className="hero-rail-lead">
          <span className="hero-rail-dot" />
          <span>Considered from source to sip</span>
        </div>
        <div className="hero-rail-items">
          <span>
            <strong>01</strong> Small batch
          </span>
          <span>
            <strong>02</strong> Traceable origins
          </span>
          <span>
            <strong>03</strong> Made for ritual
          </span>
        </div>
        <a className="hero-scroll-cue" href="#shop">
          Begin exploring <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
