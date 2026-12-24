import { Footer, Nav } from "./Chrome";
import { getProject, researchProjects, type Project } from "./projects";
import { defaultLinks, profile, type SiteLinks } from "./site";

type Highlight = { label: string; title: string; text: string; href: string; image?: { file: string; alt: string } };

const highlights = (links: SiteLinks): Highlight[] => [
  {
    label: "Industry · SCG Chemicals",
    title: "AI assistants built for real work",
    text: "A desktop AI agent that can have several models debate a question and export the result as an Office document, and a search assistant that answers questions about company videos by pointing to the exact clip.",
    href: "#experience",
  },
  {
    label: "Astrophysics · ICAIIC 2027",
    title: "Catching echoes from deep space",
    text: "A neural network that recognises when the same radio flash from a distant galaxy reaches Earth twice, bent by the gravity of another galaxy on the way.",
    href: links.project("frb-lensing"),
    image: { file: "frb-card.png", alt: "Radio bursts and their lensed copies" },
  },
  {
    label: "Scientific ML · IEEE OCEANS 2027",
    title: "Testing whether physics really helps AI",
    text: "Showed that a common shortcut in testing physics-informed AI makes the physics look about twice as useful as it is, using wave data from Hurricane Ian, and proposed a checklist to avoid it.",
    href: links.project("ampai"),
    image: { file: "ampai-card.png", alt: "Heat map of wave-breaking energy loss" },
  },
  {
    label: "Materials · petty patent pending",
    title: "Air filters from pineapple leaves",
    text: "An air-conditioner filter made from pineapple-leaf fibre that traps 98% of fine dust (PM2.5) with almost no extra air resistance; used filters are pressed into bricks.",
    href: links.project("biolock-pm"),
    image: { file: "palf-card.png", alt: "3D model of the pleated filter" },
  },
];

const skills = [
  { label: "Programming", items: "Python, TypeScript, JavaScript, C, C++, HTML/CSS, SQL" },
  {
    label: "AI and LLM systems",
    items:
      "LLM orchestration, agentic tool calling, retrieval-augmented generation, LLM-as-a-judge evaluation, knowledge-graph extraction, prompt engineering, LiteLLM, MCP",
  },
  {
    label: "Machine learning",
    items: "PyTorch, PyTorch Geometric, scikit-learn, physics-informed neural networks, Siamese networks, graph neural networks",
  },
  {
    label: "Libraries and frameworks",
    items: "Pandas, NumPy, OpenCV, Matplotlib, FastAPI, Flask, Streamlit, React, Tailwind CSS, Tauri, ECharts, Vite",
  },
  { label: "Testing and tools", items: "Pytest, Vitest, Playwright, Linux (Ubuntu), Git" },
];

function Pill({ text, accent }: { text: string; accent?: boolean }) {
  return <span className={`pill ${accent ? "pill-accent" : "pill-muted"}`}>{text}</span>;
}

function ProjectCard({ p, links }: { p: Project; links: SiteLinks }) {
  return (
    <a href={links.project(p.slug)} className="card card-link">
      <div className={`card-figure${p.card.fit === "contain" ? " contain" : ""}`}>
        <img src={links.figure(p.card.file)} alt={p.card.alt} loading="lazy" />
      </div>
      <div className="card-body">
        <div className="meta-row">
          <span className="mono-label">{p.meta}</span>
          <Pill text={p.status} accent={p.statusAccent} />
        </div>
        <h3 className="h3">{p.title}</h3>
        <p className="body">{p.cardText}</p>
        <p className="metric">
          {p.metric}
          <span>{p.metricNote}</span>
        </p>
        <span className="card-cta">View case study →</span>
      </div>
    </a>
  );
}

export default function Home({ links = defaultLinks }: { links?: SiteLinks }) {
  const pcTown = getProject("pc-town")!;
  return (
    <div id="top" className="container">
      <Nav links={links} />

      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">AI Engineering · Scientific Machine Learning · LLM Systems</p>
          <h1 className="h1">Patthamon Charaschimpleekul</h1>
          <p className="lead">
            I am an undergraduate pursuing two degrees in parallel, Artificial Intelligence at Harbin Engineering
            University and Industrial Technology at Sukhothai Thammathirat Open University. My work applies machine
            learning to scientific data, including ocean forecasting, radio astronomy and health informatics, and to
            production LLM systems, which I developed as a Data &amp; AI intern at SCG Chemicals.
          </p>
          <div className="btn-row">
            <a href="#research" className="btn btn-primary">View research</a>
            <a href="#contact" className="btn btn-outline">Contact</a>
          </div>
        </div>

        <figure className="portrait">
          <img src={links.figure("portrait.jpg")} alt="Portrait of Patthamon Charaschimpleekul" />
          <img src={links.asset("happy.png")} alt="" className="portrait-mascot" />
        </figure>
      </section>

      <aside aria-label="Profile summary" className="profile-card profile-strip">
        <div className="profile-row">
          <span className="mono-label">Education</span>
          <p><strong>Bachelor of Intelligent Systems Science and Engineering</strong> (Artificial Intelligence)<br />Harbin Engineering University, 2024 – present</p>
          <p><strong>B.Sc. Industrial Technology</strong> (Production Engineering Technology and Management)<br />Sukhothai Thammathirat Open University, 2024 – present</p>
        </div>
        <div className="profile-row">
          <span className="mono-label">Recent experience</span>
          <p>Data &amp; AI Intern, SCG Chemicals (July – August 2026)</p>
        </div>
        <div className="profile-row">
          <span className="mono-label">Status</span>
          <p>Seeking internships in software, data, machine learning or LLM engineering</p>
        </div>
        <div className="profile-row">
          <span className="mono-label">Languages</span>
          <p>Thai (native), English (intermediate), Chinese (HSK 4)</p>
        </div>
      </aside>

      <section aria-label="Highlights" className="highlights">
        {highlights(links).map((h) => (
          <a key={h.title} href={h.href} className="highlight">
            <div className="highlight-art">
              {h.image ? (
                <img src={links.figure(h.image.file)} alt={h.image.alt} loading="lazy" />
              ) : (
                <svg viewBox="0 0 320 140" aria-hidden="true">
                  <rect x="18" y="16" width="190" height="108" rx="10" fill="#fff" stroke="#d3cce3" />
                  <rect x="34" y="32" width="120" height="14" rx="7" fill="#efeafb" />
                  <rect x="58" y="56" width="134" height="30" rx="8" fill="#4b2fb8" />
                  <rect x="70" y="66" width="80" height="4" rx="2" fill="#fff" opacity="0.85" />
                  <rect x="70" y="74" width="56" height="4" rx="2" fill="#fff" opacity="0.6" />
                  <rect x="34" y="96" width="70" height="12" rx="6" fill="#efeafb" />
                  <rect x="222" y="40" width="82" height="58" rx="8" fill="#17122a" />
                  <path d="M256 58 L256 80 L274 69 Z" fill="#fff" />
                  <rect x="222" y="104" width="82" height="6" rx="3" fill="#d3cce3" />
                  <rect x="222" y="104" width="34" height="6" rx="3" fill="#4b2fb8" />
                </svg>
              )}
            </div>
            <span className="mono-label">{h.label}</span>
            <h3>{h.title}</h3>
            <p>{h.text}</p>
          </a>
        ))}
      </section>

      {/* ---------- experience ---------- */}
      <section id="experience" className="section">
        <div className="section-head">
          <div>
            <p className="kicker">01 · Experience</p>
            <h2 className="h2">Professional experience</h2>
          </div>
        </div>

        <div className="exp-list">
          <article className="exp-card">
            <div className="exp-top">
              <div>
                <h3 className="exp-role">Data &amp; AI Intern</h3>
                <span className="exp-company">SCG Chemicals, Thailand</span>
              </div>
              <span className="exp-dates">July – August 2026</span>
            </div>
            <div className="exp-block">
              <h4>
                AILY Cowork <span>— an enterprise AI-agent desktop application extended from the open-source OpenWorker</span>
              </h4>
              <ul className="bullets">
                <li>Delivered eight production AI-agent features in a full-stack desktop application (Python, React/TypeScript, Rust/Tauri).</li>
                <li>Developed an LLM knowledge graph, a multi-LLM debate mode, Office file export and a Thai-localised Windows release.</li>
              </ul>
            </div>
            <div className="exp-block">
              <h4>
                Video Knowledge Base <span>— multi-agent retrieval-augmented generation over text, images and video</span>
              </h4>
              <ul className="bullets">
                <li>Built a multi-agent RAG system in LangGraph with parallel multimodal retrieval across text, image OCR and video transcripts.</li>
                <li>Designed keyword scoring and an LLM-as-a-judge filter to produce cited, grounded answers, served through asynchronous FastAPI streaming with ffmpeg clip extraction.</li>
                <li>Reduced inference cost through multi-model routing (LiteLLM) and introduced a RAG evaluation loop for faithfulness and relevance with human feedback.</li>
              </ul>
            </div>
            <div className="tags">
              {["Python", "React / TypeScript", "Rust / Tauri", "LangGraph", "FastAPI", "LiteLLM", "SQLite"].map((t) => (
                <Pill key={t} text={t} />
              ))}
            </div>
          </article>

          <article className="exp-card">
            <div className="exp-top">
              <div>
                <h3 className="exp-role">Open-Source Contributor</h3>
                <span className="exp-company">PyHealth, Sunlab, University of Illinois Urbana-Champaign</span>
              </div>
              <span className="exp-dates">December 2026 – present</span>
            </div>
            <div className="exp-block">
              <h4>
                II-KEA <span>— agentic causal discovery for next-visit diagnosis prediction (bounty BTY-47)</span>
              </h4>
              <ul className="bullets">
                <li>Implemented II-KEA (EMNLP 2025), a training-free model in which three LLM agents synthesise knowledge, score causal graphs over diagnoses and produce an explained ranked prediction.</li>
                <li>Integrated it with PyHealth’s MIMIC-III and MIMIC-IV next-visit tasks, with a fallback ranking for failed LLM steps, 29 unit tests, API documentation and an end-to-end example; merged as pull request #1873.</li>
                <li>Now working on bounty BTY-123: retinopathy-of-prematurity detection from fundus images.</li>
              </ul>
            </div>
            <div className="tags">
              {["Python", "LLM agents", "Causal discovery", "MIMIC-III / IV", "Pytest"].map((t) => (
                <Pill key={t} text={t} />
              ))}
              <a href={profile.pyhealthPr} className="link-accent" style={{ minHeight: 0, marginLeft: 8 }}>Pull request #1873 ↗</a>
            </div>
          </article>
        </div>
      </section>

      {/* ---------- research ---------- */}
      <section id="research" className="section">
        <div className="section-head">
          <div>
            <p className="kicker">02 · Research</p>
            <h2 className="h2">Research</h2>
            <p className="body">
              Each study uses real observational data, pre-registered or fixed evaluation protocols and explicit
              baselines. Select a project for the full methodology, figures and results.
            </p>
          </div>
        </div>
        <div className="grid-research">
          {researchProjects.map((p) => (
            <ProjectCard key={p.slug} p={p} links={links} />
          ))}
        </div>
      </section>

      {/* ---------- projects ---------- */}
      <section id="projects" className="section">
        <div className="section-head">
          <div>
            <p className="kicker">03 · Projects</p>
            <h2 className="h2">Selected projects</h2>
          </div>
        </div>
        <div className="grid-projects">
          <ProjectCard p={pcTown} links={links} />
          <article className="card card-plain">
            <div className="meta-row">
              <span className="mono-label">ROBOTICS · ON-DEVICE LLM</span>
              <Pill text="In development" />
            </div>
            <h3 className="h3">Companion robot</h3>
            <p className="body">
              A compact two-legged humanoid with arms and a camera head that runs a local Qwen language model on board,
              so that it can follow spoken commands and hold a conversation without a tethered computer.
            </p>
          </article>
        </div>
      </section>

      {/* ---------- about ---------- */}
      <section id="about" className="section about">
        <div className="about-text">
          <p className="kicker">04 · Skills</p>
          <h2 className="h2">Technical skills</h2>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- contact ---------- */}
      <section id="contact" className="contact">
        <p className="kicker">05 · Contact</p>
        <h2>I welcome enquiries about internships and research collaboration.</h2>
        <a href={`mailto:${profile.email}`} className="contact-email">{profile.email}</a>
        <div className="btn-row">
          <a href={profile.linkedin} className="btn btn-primary">LinkedIn ↗</a>
          <a href={profile.github} className="btn btn-outline">GitHub ↗</a>
        </div>
        <img src={links.asset("peek.png")} alt="" className="contact-mascot" />
      </section>

      <Footer links={links} />
    </div>
  );
}
