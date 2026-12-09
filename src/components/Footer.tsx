import { BrandMark } from "@/src/components/BrandMark";

type FooterLink = {
  label: string;
  href: string;
};

type FooterLinkGroup = {
  title: string;
  links: FooterLink[];
};

const footerLinkGroups: FooterLinkGroup[] = [
  {
    title: "Explore",
    links: [
      { label: "Shop collections", href: "#shop" },
      { label: "Shop everything", href: "#products" },
      { label: "The journal", href: "#journal" },
    ],
  },
  {
    title: "Our point of view",
    links: [
      { label: "Our story", href: "#story" },
      { label: "Why Ember & Leaf", href: "#value-proposition" },
      { label: "Back to top", href: "#top" },
    ],
  },
];

function FooterLinkGroup({ title, links }: FooterLinkGroup) {
  return (
    <div className="footer-link-group">
      <h2>{title}</h2>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>
              <span>{link.label}</span>
              <span className="footer-link-arrow" aria-hidden="true">
                &rarr;
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="site-footer" aria-labelledby="footer-title">
      <div className="site-footer-main">
        <div className="footer-brand-panel">
          <a className="footer-brand" href="#top" aria-label="Ember & Leaf home">
            <BrandMark />
            <span>
              EMBER <i>&amp;</i> LEAF
            </span>
          </a>
          <p className="footer-kicker">Specialty coffee &amp; tea for considered living.</p>
          <h2 id="footer-title">
            Make room
            <br />
            <em>for ritual.</em>
          </h2>
          <p className="footer-description">
            Thoughtfully sourced, small-batch favourites for the everyday moments
            worth lingering over.
          </p>
          <a className="footer-primary-link" href="#products">
            Find your next cup <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        <div className="footer-navigation" aria-label="Footer navigation">
          {footerLinkGroups.map((group) => (
            <FooterLinkGroup key={group.title} {...group} />
          ))}
        </div>

        <div className="footer-signature" aria-hidden="true">
          <span>01</span>
          <span className="footer-signature-line" />
          <span>EMBER &amp; LEAF</span>
        </div>
      </div>

      <div className="site-footer-bottom">
        <span>&copy; 2026 Ember &amp; Leaf</span>
        <div className="footer-values" aria-label="Ember & Leaf values">
          <span>Small batch</span>
          <i aria-hidden="true">&middot;</i>
          <span>Thoughtfully sourced</span>
          <i aria-hidden="true">&middot;</i>
          <span>Made for ritual</span>
        </div>
        <a href="#top">Back to top <span aria-hidden="true">&uarr;</span></a>
      </div>
    </footer>
  );
}
