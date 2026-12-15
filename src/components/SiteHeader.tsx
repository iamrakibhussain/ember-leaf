"use client";

import {
  FormEvent,
  MouseEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { BrandMark } from "@/src/components/BrandMark";

const navigationItems = [
  { label: "Shop", href: "#shop" },
  { label: "Our story", href: "#story" },
  { label: "Journal", href: "#journal" },
] as const;

export type SiteHeaderProps = {
  cartCount: number;
  onBagClick: () => void;
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
};

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="10.8" cy="10.8" r="6.4" />
      <path d="m16 16 4.4 4.4" />
    </svg>
  );
}

export function SiteHeader({
  cartCount,
  onBagClick,
  searchQuery,
  onSearchQueryChange,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("shop");
  const inputRef = useRef<HTMLInputElement>(null);

  const closeSearch = useCallback(() => {
    setSearchOpen(false);
    onSearchQueryChange("");
  }, [onSearchQueryChange]);

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navigationItems
      .map(({ href }) => document.querySelector(href))
      .filter((section): section is Element => Boolean(section));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleSection?.target.id) setActiveSection(visibleSection.target.id);
      },
      { rootMargin: "-18% 0px -68%", threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      if (searchOpen) closeSearch();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [closeSearch, searchOpen]);

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleNavigation = (
    event: MouseEvent<HTMLAnchorElement>,
    href: (typeof navigationItems)[number]["href"],
  ) => {
    event.preventDefault();
    setActiveSection(href.slice(1));
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <header className={`site-header site-header-luxe${isScrolled ? " is-scrolled" : ""}`}>
      <div className="header-inner">
        <a className="brand" href="#top" onClick={() => setMenuOpen(false)}>
          <BrandMark />
          <span className="brand-lockup">
            <span>EMBER <i>&amp;</i> LEAF</span>
            <small>House of considered rituals</small>
          </span>
        </a>
        <span className="luxe-header-note" aria-hidden="true">
          <i /> Curated in small batches
        </span>
        <nav
          className={`nav-links ${menuOpen ? "nav-open" : ""}`}
          aria-label="Main navigation"
          id="main-navigation"
        >
          {navigationItems.map((item) => {
            const sectionId = item.href.slice(1);

            return (
              <a
                key={item.href}
                href={item.href}
                className={activeSection === sectionId ? "is-active" : undefined}
                aria-current={activeSection === sectionId ? "location" : undefined}
                onClick={(event) => handleNavigation(event, item.href)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
        <div className="header-actions">
          {searchOpen ? (
            <form
              className="search-form"
              role="search"
              onSubmit={handleSearchSubmit}
            >
              <SearchIcon />
              <input
                ref={inputRef}
                type="search"
                value={searchQuery}
                onChange={(event) => onSearchQueryChange(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") closeSearch();
                }}
                placeholder="Search the collection"
                aria-label="Search the collection"
              />
              <button
                type="button"
                className="search-clear"
                onClick={closeSearch}
                aria-label="Close search"
              >
                X
              </button>
            </form>
          ) : (
            <button
              className="icon-button search-button"
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search the collection"
            >
              <SearchIcon />
            </button>
          )}
          <button className="cart-button" type="button" onClick={onBagClick}>
            Bag <span>{cartCount}</span>
          </button>
          <button
            className="menu-button"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
          >
            <span className="menu-button-label">{menuOpen ? "Close" : "Menu"}</span>
            <span className="menu-icon" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
