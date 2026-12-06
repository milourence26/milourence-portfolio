"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/#about", sectionId: "about", label: "About", number: "01" },
  { href: "/#experience", sectionId: "experience", label: "Experience", number: "02" },
  { href: "/#projects", sectionId: "projects", label: "Projects", number: "03" },
  { href: "/#skills", sectionId: "skills", label: "Skills", number: "04" },
  { href: "/#education", sectionId: "education", label: "Credentials", number: "05" },
  { href: "/#contact", sectionId: "contact", label: "Contact", number: "06" },
  { href: "/arcade", sectionId: null, label: "Arcade", number: "Play" },
];

function SunIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.64 5.64l1.55 1.55M16.81 16.81l1.55 1.55M18.36 5.64l-1.55 1.55M7.19 16.81l-1.55 1.55"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path
        d="M20.2 14.8A8.5 8.5 0 0 1 9.2 3.8a8.5 8.5 0 1 0 11 11Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function SiteNavigation() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [pageProgress, setPageProgress] = useState(0);
  const [theme, setTheme] = useState("dark");
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const initial =
      document.documentElement.dataset.theme === "light" ? "light" : "dark";
    setTheme(initial);

    let frameId = 0;
    const updateScrollState = () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        setPageProgress(
          scrollableHeight > 0 ? Math.min(1, window.scrollY / scrollableHeight) : 0,
        );

        if (!isHome) {
          setActiveSection(pathname);
          frameId = 0;
          return;
        }

        const sectionLinks = links.filter((item) => item.sectionId);
        const nearBottom =
          scrollableHeight > 0 && window.scrollY >= scrollableHeight - 40;
        let current = "";
        if (nearBottom) {
          current = sectionLinks[sectionLinks.length - 1].href;
        } else {
          for (const link of sectionLinks) {
            const target = document.getElementById(link.sectionId);
            if (target && target.getBoundingClientRect().top <= 160) {
              current = link.href;
            }
          }
        }
        setActiveSection(current);
        frameId = 0;
      });
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [isHome, pathname]);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }

  return (
    <>
      <div
        className="page-progress"
        role="progressbar"
        aria-label="Page reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pageProgress * 100)}
      >
        <span style={{ transform: `scaleX(${pageProgress})` }} />
      </div>
      <header className="site-header">
        {isHome ? (
          <a
            className="brand"
            href="#home"
            aria-label="Milourence Galendez, home"
            onClick={() => {
              setActiveSection("");
              setOpen(false);
            }}
          >
            <span className="brand-mark">MG</span>
            <span className="brand-name">Milourence Galendez</span>
          </a>
        ) : (
          <Link
            className="brand"
            href="/"
            aria-label="Milourence Galendez, home"
            onClick={() => setOpen(false)}
          >
            <span className="brand-mark">MG</span>
            <span className="brand-name">Milourence Galendez</span>
          </Link>
        )}

        <nav
          className={open ? "main-nav is-open" : "main-nav"}
          id="portfolio-navigation"
          aria-label="Main navigation"
        >
          {links.map((link) => {
            const isActive = link.sectionId
              ? isHome && activeSection === link.href
              : pathname === link.href;

            if (link.sectionId && isHome) {
              return (
                <a
                  href={`#${link.sectionId}`}
                  key={link.href}
                  className={isActive ? "is-active" : undefined}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => {
                    setActiveSection(link.href);
                    setOpen(false);
                  }}
                >
                  <span>{link.label}</span>
                  <span className="nav-num" aria-hidden="true">
                    {link.number}
                  </span>
                </a>
              );
            }

            return (
              <Link
                href={link.href}
                key={link.href}
                className={isActive ? "is-active" : undefined}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                <span>{link.label}</span>
                <span className="nav-num" aria-hidden="true">
                  {link.number}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
            title={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>

          {isHome ? (
            <a className="header-talk" href="#contact" onClick={() => setOpen(false)}>
              Let’s talk
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                <path
                  d="M4.5 15.5 15.25 4.75M6 4.75h9.25V14"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          ) : (
            <Link className="header-talk" href="/#contact" onClick={() => setOpen(false)}>
              Let’s talk
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                <path
                  d="M4.5 15.5 15.25 4.75M6 4.75h9.25V14"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          )}

          <button
            className={open ? "menu-toggle is-open" : "menu-toggle"}
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="portfolio-navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>
    </>
  );
}
