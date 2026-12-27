import { useEffect, useRef, useState } from "react";
import { navItems } from "../../data/navigation";

// Fixed, hand-placed arcs (viewBox -100..100, centred on the emblem) so every visit looks the same.
const stormArcs = [
  { main: "M54.0 -0.8 L60.8 -5.6 L68.0 -5.8 L74.9 -8.3 L80.9 -15.5 L87.9 -16.7", branch: "M68.0 -5.8 L72.6 -13.5 L79.8 -16.8" },
  { main: "M47.3 26.1 L51.1 33.8 L56.6 38.6 L63.4 41.5 L65.3 51.2 L75.3 49.7", branch: "M56.6 38.6 L59.6 47.1 L62.4 55.9" },
  { main: "M29.6 45.2 L37.6 49.2 L40.3 57.1 L44.1 64.1 L47.1 71.7 L51.5 78.3", branch: "M44.1 64.1 L41.7 73.1 L45.3 82.0" },
  { main: "M-9.3 53.2 L-10.5 60.1 L-9.8 67.2 L-10.1 74.2 L-12.7 80.9 L-7.0 88.5", branch: "M-10.1 74.2 L-3.5 81.3 L3.7 89.4" },
  { main: "M-40.4 35.8 L-44.9 42.6 L-52.4 46.3 L-59.2 50.6 L-66.0 54.8 L-71.7 60.4", branch: "M-52.4 46.3 L-61.4 48.8 L-70.3 46.0" },
  { main: "M-52.9 11.0 L-60.8 14.0 L-69.5 13.8 L-76.2 22.1 L-84.1 25.0 L-90.4 32.9", branch: "M-69.5 13.8 L-78.1 14.0 L-87.5 11.8" },
  { main: "M-50.4 -19.3 L-56.7 -22.3 L-61.4 -29.1 L-65.7 -36.0 L-69.1 -43.9 L-76.8 -44.6", branch: "M-65.7 -36.0 L-69.2 -44.0 L-75.1 -51.6" },
  { main: "M-31.2 -44.1 L-37.9 -47.5 L-44.2 -51.2 L-52.2 -53.1 L-56.6 -58.3 L-60.1 -64.4", branch: "M-52.2 -53.1 L-61.1 -54.7 L-69.8 -51.1" },
  { main: "M1.1 -54.0 L4.6 -62.2 L3.9 -70.6 L2.9 -79.0 L-3.0 -87.4 L-1.0 -95.8", branch: "M3.9 -70.6 L-1.8 -77.5 L-6.5 -83.7" },
  { main: "M12.7 -52.5 L12.9 -59.7 L8.6 -67.7 L14.5 -73.9 L17.6 -80.5 L13.5 -88.5", branch: "M14.5 -73.9 L21.1 -81.1 L27.8 -82.5" },
  { main: "M43.3 -32.2 L50.9 -34.4 L58.6 -36.1 L64.8 -40.2 L72.6 -41.7 L79.2 -45.1", branch: "M58.6 -36.1 L67.6 -38.0 L76.6 -31.4" },
];

export function FooterSection() {
  const emblemRef = useRef<HTMLDivElement | null>(null);
  const [striking, setStriking] = useState(false);

  // Play the effect once, the first time the emblem is actually on screen.
  useEffect(() => {
    const emblem = emblemRef.current;
    if (!emblem || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStriking(true);
          observer.disconnect();
        }
      },
      { threshold: 0.9 },
    );
    observer.observe(emblem);
    return () => observer.disconnect();
  }, []);


  return (
    <footer className="site-footer reveal-on-scroll" aria-label="Site footer">
      <div className="footer-shell">
        <div className="footer-top">
          <div className="footer-brand-cluster">
            <p className="footer-brand">Abhinav Kesarwani</p>
            <p className="footer-role">Generative AI&nbsp;| LLM Engineering&nbsp;| Machine Learning&nbsp;| Software Engineering</p>
          </div>

          <div className="footer-centerpiece">
            <div ref={emblemRef} className={striking ? "footer-emblem is-striking" : "footer-emblem"} aria-hidden="true">
              <img src="/brand/ak-monogram.svg" alt="" className="footer-emblem-mark" loading="lazy" />
              {striking ? (
                <>
                  <span className="footer-storm-glow" />
                  <svg className="footer-storm" viewBox="-100 -100 200 200" focusable="false">
                    {stormArcs.map((arc, index) => (
                      <g key={index} style={{ animationDelay: `${(index % 4) * 45}ms` }}>
                        <path d={arc.main} pathLength={1} />
                        <path d={arc.branch} pathLength={1} className="storm-branch" />
                      </g>
                    ))}
                  </svg>
                </>
              ) : null}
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
          <p className="footer-copy">© 2026 Abhinav Kesarwani. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
