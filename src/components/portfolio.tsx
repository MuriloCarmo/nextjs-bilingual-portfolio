import Link from "next/link";
import profile from "@/profile.json";

const copy = {
  pt: {
    skip: "Pular para o conteúdo", contact: "Entrar em contato", projects: "Projetos",
    switch: "View in English", problem: "Problema", role: "Meu papel",
    solution: "Solução", impact: "Resultado", top: "Voltar ao topo",
  },
  en: {
    skip: "Skip to content", contact: "Get in touch", projects: "Selected work",
    switch: "Ver em português", problem: "Problem", role: "My role",
    solution: "Solution", impact: "Outcome", top: "Back to top",
  },
};

export function Portfolio({ en }: { en: boolean }) {
  const labels = en ? copy.en : copy.pt;
  const content = en ? profile.en : profile.pt;
  const initials = profile.name.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join("");
  const mail = "mailto:" + profile.email;

  return (
    <div className="site-shell" id="top">
      <a className="skip-link" href="#content">{labels.skip}</a>
      <header className="site-header">
        <div className="container header-inner" style={{ display: "flex", justifyContent: "space-between" }}>
          <a className="brand" href="#top" aria-label={profile.name}>
            <span className="brand-mark" aria-hidden="true">{initials}</span>
            <span>{profile.name}<small>{content.role}</small></span>
          </a>
          <div className="header-actions">
            <Link className="language-link" href="/" locale={en ? "pt" : "en"} aria-label={labels.switch}>
              {en ? "PT" : "EN"}
            </Link>
            <a className="button button--small button--outline header-contact" href={mail}>{labels.contact} ↗</a>
          </div>
        </div>
      </header>
      <main id="content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-grid" aria-hidden="true" />
          <div className="container hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">{content.role}</p>
              <h1 id="hero-title">{content.headline}</h1>
              <p className="hero-intro">{content.intro}</p>
              <div className="hero-actions">
                <a className="button button--primary" href={mail}>{labels.contact} ↗</a>
                <a className="button button--ghost" href="#projects">{labels.projects} ↓</a>
              </div>
            </div>
            <div className="portrait-wrap" aria-hidden="true">
              <div className="portrait-frame case-system" style={{display:"grid", placeItems:"center"}}>
                <div className="system-core"><span /><span /><strong>{initials}</strong></div>
              </div>
              <p>{profile.skills.join(" · ")}</p>
            </div>
          </div>
        </section>
        <section className="section cases-section" id="projects" aria-labelledby="projects-title">
          <div className="container">
            <div className="section-heading"><h2 id="projects-title">{labels.projects}</h2></div>
            <div className="case-list">
              {content.projects.map((project, index) => (
                <article key={project.title} className="case-study">
                  <div className="case-lead">
                    <p className="case-client">{String(index + 1).padStart(2, "0")}</p>
                    <h3>{project.title}</h3>
                    <p className="case-summary">{project.summary}</p>
                  </div>
                  <div className={"case-visual case-system case-system--" + (index % 2 ? "vote" : "health")} aria-hidden="true">
                    <div className="system-core"><span /><span /><strong>{String(index + 1).padStart(2, "0")}</strong></div>
                  </div>
                  <div className="case-story">
                    <div className="story-block">
                      <span>{labels.problem}</span>
                      <p>{project.problem}</p>
                    </div>
                    <div className="story-block">
                      <span>{labels.role}</span>
                      <p>{project.role}</p>
                    </div>
                    <div className="story-block">
                      <span>{labels.solution}</span>
                      <p>{project.solution}</p>
                    </div>
                    <div className="story-block story-block--impact">
                      <span>{labels.impact}</span>
                      <p>{project.impact}</p>
                    </div>
                  </div>
                  <div className="case-footer">
                    <div>
                      <span className="case-footer-label">Stack</span>
                      <ul className="tag-list">
                        {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-grid">
          <strong>{profile.name}</strong>
          <a href={mail}>{profile.email}</a>
          <a className="back-top" href="#top">{labels.top} ↑</a>
        </div>
      </footer>
    </div>
  );
}
