import Image from "next/image";
import { portfolio } from "@/content/portfolio";
import BackToTop from "./back-to-top";
import ContactActions from "./contact-actions";
import ProfileImage from "./profile-image";
import SkillCloud from "./skill-cloud";
import SiteNavigation from "./site-navigation";

function ArrowIcon({ down = false }) {
  return down ? (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path
        d="M10 3.5v12m0 0 4.5-4.5M10 15.5 5.5 11"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path
        d="M4.5 15.5 15.25 4.75M6 4.75h9.25V14"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SectionLabel({
  number,
  children,
}) {
  return (
    <p className="section-label">
      <span>{number}</span>
      {children}
    </p>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M7.25 10v7M7.25 7.25v.1M10.5 17v-6.5M10.5 13a3 3 0 0 1 6 0v4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path
        d="M9 19c-4.3 1.3-4.3-2.2-6-2.8m12 5.3v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 3.3 5.4 3.6 5.4 3.6a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 10c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2v3.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AwardIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="9" r="5" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M8.5 13.2 7 20.5l5-2.5 5 2.5-1.5-7.3"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path
        d="m4.5 10.5 3.5 3.5 7.5-7.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneContact({ number }) {
  const digits = number.replace(/\D/g, "");
  const content = (
    <>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
        <path d="M7.1 3.75h2.25l1.3 4.1-1.6 1.6a14 14 0 0 0 5.5 5.5l1.6-1.6 4.1 1.3v2.25a2 2 0 0 1-2.2 2A16.3 16.3 0 0 1 5.1 5.95a2 2 0 0 1 2-2.2Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>{number}</span>
    </>
  );

  return digits.length >= 10 ? (
    <a className="hero-phone" href={"tel:" + number.replace(/[^\d+]/g, "")} aria-label={"Call " + number}>
      {content}
    </a>
  ) : (
    <span className="hero-phone" aria-label="Replace with your phone number">
      {content}
    </span>
  );
}

export default function Home() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteNavigation email={portfolio.email} />

      <main id="main-content">
        <section className="hero-section" id="home" aria-labelledby="hero-title">
          <div className="hero-ring hero-ring-one" aria-hidden="true" />
          <div className="hero-ring hero-ring-two" aria-hidden="true" />

          <div className="availability">
            <span className="availability-dot" />
            {portfolio.availability}
          </div>

          <div className="identity-row">
            <ProfileImage />
            <div>
              <p className="identity-name">{portfolio.name.toUpperCase()}</p>
              <p className="identity-detail">{portfolio.subtitle}</p>
            </div>
          </div>

          <h1 id="hero-title">
            AI Full Stack
            <br />
            <span>Developer</span>
          </h1>
          <p className="hero-intro">{portfolio.intro}</p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my projects <ArrowIcon down />
            </a>
            <a
              className="button button-outline"
              href={portfolio.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View resume <ArrowIcon />
            </a>
          </div>

          <div className="hero-bottom">
            {portfolio.github && (
              <a
                className="icon-link"
                href={portfolio.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
              >
                <GitHubIcon />
              </a>
            )}
            {portfolio.linkedin ? (
              <a
                className="icon-link"
                href={portfolio.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
              >
                <LinkedInIcon />
              </a>
            ) : null}
            <a className="icon-link" href={"mailto:" + portfolio.email} aria-label={"Email " + portfolio.name}>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                <rect x="3.5" y="5.5" width="17" height="13" rx="3" stroke="currentColor" strokeWidth="1.5" />
                <path d="m5 7 7 5.5L19 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <span className="hero-location">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                <circle cx="12" cy="10" r="2.25" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              <span>{portfolio.location}</span>
            </span>
            <PhoneContact number={portfolio.phone} />
            <span className="hero-bottom-divider" />
            <span className="hero-specialties">AI Workflows · Frontend · Backend · IT Support</span>
          </div>
        </section>

        <section className="highlight-strip" aria-label="Professional highlights">
          <div>
            <span className="highlight-value">BSIT</span>
            <span className="highlight-label">St. Rita’s College of Balingasag · 2025–2026</span>
          </div>
          <div>
            <span className="highlight-value">{String(portfolio.projects.length).padStart(2, "0")}</span>
            <span className="highlight-label">Personal &amp; Academic Web Projects</span>
          </div>
          <div>
            <span className="highlight-value">Full Stack</span>
            <span className="highlight-label">{portfolio.coreStack.join(" · ")}</span>
          </div>
        </section>

        <section className="content-section" id="about">
          <div className="section-topline">
            <SectionLabel number="01">ABOUT</SectionLabel>
            <span className="section-topline-note">Practical, maintainable web applications</span>
          </div>
          <div className="about-layout">
            <h2>
              Building practical web
              <span> applications &amp; systems.</span>
            </h2>
            <div className="about-copy">
              <p>{portfolio.about}</p>
              <p>{portfolio.aboutSecondary}</p>
            </div>
          </div>
          <div className="focus-grid">
            {portfolio.focusAreas.map((item) => (
              <article className="focus-card" key={item.number}>
                <div className="focus-card-top">
                  <span className="focus-number">{item.number}</span>
                  <span className="focus-symbol" aria-hidden="true">
                    <ArrowIcon />
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section experience-section" id="experience">
          <div className="section-topline">
            <SectionLabel number="02">EXPERIENCE</SectionLabel>
            <span className="section-topline-note">Learning by doing</span>
          </div>
          <h2 className="section-heading">
            Supporting web projects &amp;
            <span> everyday IT operations.</span>
          </h2>
          <div className="experience-list">
            {portfolio.experience.map((item) => (
              <article className="experience-card" key={item.number}>
                <div className="experience-index">{item.number}</div>
                <div className="experience-content">
                  <p className="experience-label">
                    {item.label}
                    {item.period ? ` · ${item.period}` : ""}
                  </p>
                  <h3>{item.organization}</h3>
                  <p className="experience-summary">{item.summary}</p>
                  <ul>
                    {item.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                  {item.outcome && (
                    <p className="experience-summary">{item.outcome}</p>
                  )}
                </div>
                <span className="experience-arrow" aria-hidden="true">
                  <ArrowIcon />
                </span>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section projects-section" id="projects" aria-labelledby="projects-title">
          <div className="section-topline">
            <SectionLabel number="03">PROJECTS</SectionLabel>
            <span className="section-topline-note">Personal &amp; academic project experience</span>
          </div>
          <h2 className="section-heading" id="projects-title">
            Selected full-stack
            <span> web applications.</span>
          </h2>
          <div className="projects-grid">
            {portfolio.projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-card-top">
                  <span className="project-index">{project.number}</span>
                  <span className="project-period">{project.period}</span>
                </div>
                <h3>{project.title}</h3>
                <div className="project-stack" aria-label="Technology stack">
                  {project.stack.map((tech) => (
                    <span className="project-tech" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
                <ul className="project-highlights">
                  {project.highlights.map((item) => (
                    <li key={item.label}>
                      <strong>{item.label}:</strong> {item.text}
                    </li>
                  ))}
                </ul>
                {(project.liveUrl || project.repoUrl) && (
                  <div className="project-links">
                    {project.liveUrl && (
                      <a
                        className="project-link project-link-primary"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo <ArrowIcon />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        className="project-link"
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Source Code <ArrowIcon />
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="content-section skills-section" id="skills">
          <div className="section-topline">
            <SectionLabel number="04">CAPABILITIES</SectionLabel>
            <span className="section-topline-note">Foundational dev &amp; practical IT skills</span>
          </div>
          <div className="skills-layout">
            <h2>
              Tools I use to
              <span> build &amp; support.</span>
            </h2>
            <SkillCloud
              skills={portfolio.skills}
              categories={portfolio.skillCategories}
            />
          </div>
        </section>

        <section className="content-section credentials-section" id="education">
          <div className="section-topline">
            <SectionLabel number="05">CREDENTIALS</SectionLabel>
            <span className="section-topline-note">Education, certifications &amp; recognition</span>
          </div>
          <div className="credentials-grid">
            <article className="credential-card education-card">
              <div>
                <span className="credential-type">EDUCATION</span>
                <p className="education-years">{portfolio.education.years}</p>
                <h2>{portfolio.education.degree}</h2>
                <p className="credential-school">{portfolio.education.school}</p>
              </div>
              {portfolio.licenses && portfolio.licenses.length > 0 && (
                <div className="training-note">
                  <span className="training-symbol" aria-hidden="true">
                    <CheckIcon />
                  </span>
                  <div className="credential-stack">
                    <span className="credential-type">LICENCES &amp; CERTIFICATIONS</span>
                    {portfolio.licenses.map((lic) => (
                      <div key={lic.title}>
                        <p>{lic.title}</p>
                        <span className="training-detail">{lic.detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </article>
            <article className="credential-card recognition-card">
              <div>
                <span className="credential-type">ACADEMIC RECOGNITION</span>
                <ul className="recognition-list">
                  {portfolio.recognition.map((item) => (
                    <li key={item}>
                      <span className="recognition-icon" aria-hidden="true">
                        <AwardIcon />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="training-note">
                <span className="training-symbol" aria-hidden="true">
                  <ArrowIcon />
                </span>
                <div>
                  <span className="credential-type">TECHNICAL TRAINING</span>
                  <p>{portfolio.training.title}</p>
                  <span className="training-detail">{portfolio.training.detail}</span>
                </div>
              </div>
              {portfolio.languages && portfolio.languages.length > 0 && (
                <div className="training-note">
                  <span className="training-symbol" aria-hidden="true">
                    <CheckIcon />
                  </span>
                  <div>
                    <span className="credential-type">LANGUAGES</span>
                    <div className="language-pills">
                      {portfolio.languages.map((lang) => (
                        <span className="language-pill" key={lang}>
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </article>
          </div>

          {portfolio.certifications && portfolio.certifications.length > 0 && (
            <div className="certifications-block">
              <div className="certifications-header">
                <span className="credential-type">CLAUDE ACADEMY · COURSE COMPLETION BADGES</span>
                <span className="certifications-count">
                  {String(portfolio.certifications.length).padStart(2, "0")} VERIFIED
                </span>
              </div>
              <div className="certifications-grid">
                {portfolio.certifications.map((cert) => (
                  <a
                    className="cert-card"
                    key={cert.verifyUrl}
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${cert.title} — Verify badge`}
                  >
                    <div className="cert-preview">
                      <Image
                        src={cert.image}
                        alt={`${cert.title} — Claude Academy Course Completion Badge`}
                        width={1100}
                        height={750}
                        sizes="(max-width: 760px) 100vw, (max-width: 980px) 50vw, 350px"
                      />
                    </div>
                    <div className="cert-body">
                      <div className="cert-meta-col">
                        <h3>{cert.title}</h3>
                        <p className="cert-sub">
                          {cert.issuer} · {cert.issued}
                        </p>
                      </div>
                      <span className="cert-verify-icon" aria-hidden="true">
                        <ArrowIcon />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-ring" aria-hidden="true" />
          <SectionLabel number="06">CONTACT</SectionLabel>
          <p className="contact-kicker">Hiring a junior developer?</p>
          <h2>
            Let’s build something
            <span> practical.</span>
          </h2>
          <p className="contact-copy">
            I’m eager to learn, collaborate with experienced developers, and
            contribute to maintainable web applications. Let’s talk.
          </p>
          <ContactActions
            email={portfolio.email}
            github={portfolio.github}
            linkedin={portfolio.linkedin}
          />
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-meta">
          <span className="footer-copy">© 2026 Milourence Galendez. All rights reserved.</span>
          <p className="footer-note">
            Privacy: No tracking cookies. Messages sent via the contact form are used solely to reply to your inquiry.
          </p>
        </div>
        <a className="footer-top-link" href="#home">
          Back to top
        </a>
      </footer>
      <BackToTop />
    </div>
  );
}
