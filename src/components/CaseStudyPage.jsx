export default function CaseStudyPage({ project }) {
  return (
    <main
      className={`case-study case-study-${project.slug}`}
      style={{
        '--project-accent': project.accent,
        '--project-accent-soft': project.accentSoft,
      }}
    >
      <section className="case-hero">
        <div className="section-shell case-hero-grid">
          <div className="case-hero-copy">
            <a className="case-back-link" href="#projects" aria-label="Back to selected work">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                style={{ marginRight: 8, verticalAlign: '-3px' }}
              >
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
              Selected work
            </a>
            <p className="case-kicker">UX/UI case study{project.status ? ` · ${project.status}` : ''}</p>
            <h1>{project.title}</h1>
            <p className="case-subtitle">{project.subtitle}</p>
          </div>
          <dl className="case-meta case-meta-condensed">
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt>Team</dt>
              <dd>{project.team}</dd>
            </div>
          </dl>
          <figure className="case-hero-media">
            <div className="case-hero-screen-crop">
              <img src={project.heroImage} alt={project.heroAlt} decoding="async" fetchPriority="high" />
            </div>
          </figure>
        </div>
      </section>

      <section className="case-intro section-shell" aria-labelledby="case-intro-heading" data-reveal>
        <div>
          <p className="case-section-label">Overview</p>
          <h2 id="case-intro-heading">{project.challenge.title}</h2>
        </div>
        <div className="case-intro-copy">
          <p className="case-lede">{project.introduction}</p>
          <p>{project.challenge.copy}</p>
        </div>
      </section>

      <section className="case-signals" aria-label={`${project.title} project priorities`} data-reveal>
        <div className="section-shell signal-grid">
          {project.signals.map((signal) => (
            <div key={signal.label}>
              <p>{signal.label}</p>
              <strong>{signal.value}</strong>
            </div>
          ))}
        </div>
      </section>

      <div className="case-chapters">
        {project.chapters.map((chapter) => (
          <section
            className="case-chapter"
            id={`${project.slug}-chapter-${chapter.number}`}
            key={chapter.number}
            data-reveal
          >
            <div className="section-shell case-chapter-stack">
              <div className="case-chapter-copy">
                <p className="case-section-label">{chapter.eyebrow}</p>
                <h2>{chapter.title}</h2>
                <p>{chapter.copy}</p>
              </div>
              <figure className="case-chapter-media">
                <img src={chapter.image} alt={chapter.imageAlt} loading="lazy" decoding="async" />
                <figcaption>{chapter.eyebrow}</figcaption>
              </figure>
              <ul className="case-chapter-bullets">
                {chapter.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      {project.prototype && (
        <section className="case-prototype">
          <div className="section-shell">
            <div className="case-prototype-heading">
              <div>
                <p className="case-section-label">Interactive prototype</p>
                <h2>Try the {project.title} flow.</h2>
              </div>
              <a
                className="case-text-link"
                href={project.prototype.url}
                target="_blank"
                rel="noreferrer"
              >
                View full prototype
              </a>
            </div>
            <div className="prototype-frame">
              <iframe
                src={project.prototype.embedUrl}
                title={project.prototype.title}
                loading="lazy"
                allow="fullscreen"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      )}

      <section className="case-close">
        <div className="section-shell case-close-grid">
          <div>
            <p className="case-section-label">Outcome</p>
            <h2>What the project resolved.</h2>
            <p>{project.outcome}</p>
          </div>
          <div>
            <p className="case-section-label">Reflection</p>
            <h2>What I carried forward.</h2>
            <p>{project.reflection}</p>
          </div>
        </div>
      </section>

      <nav className="case-next section-shell" aria-label="Project navigation">
        <a href="#projects">All projects</a>
        <a href={`#/projects/${project.next.slug}`}>
          Next: {project.next.title}
        </a>
      </nav>
    </main>
  );
}
