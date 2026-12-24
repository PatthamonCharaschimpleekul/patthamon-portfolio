import { profile, type SiteLinks } from "./site";

export function Nav({ links, backLink = false }: { links: SiteLinks; backLink?: boolean }) {
  const home = links.home;
  return (
    <header className="nav">
      <a href={backLink ? home : "#top"} className="logo">
        <span className="logo-mark" />
        Patthamon Charaschimpleekul
      </a>
      {backLink ? (
        <nav aria-label="Main" className="nav-links">
          <a href={`${home}#research`}>← All research</a>
        </nav>
      ) : (
        <nav aria-label="Main" className="nav-links">
          <a href="#experience">Experience</a>
          <a href="#research">Research</a>
          <a href="#projects">Projects</a>
          <a href="#about">Skills</a>
          <a href="#contact" className="btn btn-dark">Contact</a>
        </nav>
      )}
    </header>
  );
}

// `links` is kept so pages can pass it; the footer itself needs no assets.
export function Footer(_props: { links: SiteLinks }) {
  return (
    <footer className="footer">
      <div className="footer-row">
        <span>© 2026 {profile.name}. All rights reserved.</span>
        <span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </span>
      </div>
    </footer>
  );
}
