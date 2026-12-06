import Link from "next/link";
import { portfolio } from "@/content/portfolio";
import ArcadeGames from "../arcade-games";
import SiteNavigation from "../site-navigation";

export const metadata = {
  title: "Arcade — Milourence Galendez",
  description:
    "Six quick interactive mini-games built with React by Milourence C. Galendez.",
};

export default function ArcadePage() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteNavigation email={portfolio.email} />

      <main id="main-content">
        <section
          className="content-section arcade-section arcade-page-section"
          id="arcade-top"
          aria-labelledby="arcade-title"
        >
          <div className="arcade-page-nav">
            <Link className="arcade-back-link" href="/">
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                <path
                  d="M15.5 10h-11m0 0 4.5-4.5M4.5 10 9 14.5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Back to portfolio
            </Link>
          </div>

          <div className="section-topline">
            <p className="section-label">
              <span>PLAY</span>
              ARCADE
            </p>
            <span className="section-topline-note">Small games, made to play</span>
          </div>
          <h1 className="section-heading arcade-page-heading" id="arcade-title">
            Take a short
            <span> play break.</span>
          </h1>
          <p className="arcade-intro">
            Six quick interactive React games for a little fun between tasks.
          </p>
          <ArcadeGames />
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-meta">
          <span className="footer-copy">© 2026 Milourence Galendez. All rights reserved.</span>
          <p className="footer-note">
            Privacy: No tracking cookies. Messages sent via the contact form are used solely to reply to your inquiry.
          </p>
        </div>
        <Link className="footer-top-link" href="/">
          Back to portfolio
        </Link>
      </footer>
    </div>
  );
}
