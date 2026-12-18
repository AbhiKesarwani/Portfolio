import { navItems } from "../../data/navigation";

export function FooterSection() {
  return (
    <footer className="site-footer reveal-on-scroll" aria-label="Site footer">
      <div className="footer-shell">
        <div className="footer-top">
          <div className="footer-brand-cluster">
            <p className="footer-brand">Abhinav Kesarwani</p>
            <p className="footer-role">Generative AI • LLM Engineering • Machine Learning • Software Engineering</p>
          </div>

          <div className="footer-centerpiece">
            <div className="footer-emblem" aria-hidden="true">
              <img src="/brand/ak-monogram.svg" alt="" className="footer-emblem-mark" width={128} height={128} loading="lazy" decoding="async" />
            </div>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer-meta">
          <p className="footer-status">Available for opportunities</p>
          <p className="footer-copy">© 2026 Abhinav Kesarwani. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
