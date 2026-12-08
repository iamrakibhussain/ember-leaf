"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { BrandMark } from "@/src/components/BrandMark";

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
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  const closeSearch = () => {
    setSearchOpen(false);
    onSearchQueryChange("");
  };

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#top" onClick={() => setMenuOpen(false)}>
          <BrandMark />
          <span className="brand-lockup">
            <span>EMBER <i>&amp;</i> LEAF</span>
            <small>Specialty coffee + tea</small>
          </span>
        </a>
        <nav
          className={`nav-links ${menuOpen ? "nav-open" : ""}`}
          aria-label="Main navigation"
          id="main-navigation"
        >
          <a href="#shop" onClick={() => setMenuOpen(false)}>
            Shop
          </a>
          <a href="#story" onClick={() => setMenuOpen(false)}>
            Our story
          </a>
          <a href="#journal" onClick={() => setMenuOpen(false)}>
            Journal
          </a>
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
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}
