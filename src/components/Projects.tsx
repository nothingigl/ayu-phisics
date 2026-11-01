import {useCompact} from "../i18n/compact";
import {Accordion} from "./Accordion";
import {projectExperimentNotes} from "../i18n/project-links";
import { FilterPanel } from "./FilterPanel";
import { Icon } from "./Icon";
import { useI18n } from "../i18n";
import { projectMessages } from "../i18n/projects";
import { projects, projectCategories, searchProjects, type Project } from "../projects/catalog";
import { titles } from "../experiments/catalog";

function params(route: string) { return new URLSearchParams(route.split("?")[1]); }
function catalogLink(route: string) {
  const query = params(route).toString();
  return `#/projects${query ? `?${query}` : ""}`;
}
function ProjectIcon({ category }: { category: Project["category"] }) {
  return <span className="project-icon" aria-hidden="true"><Icon name={category} /></span>;
}
function ProjectCard({ project, query = "" }: { project: Project; query?: string }) {
  const { lang } = useI18n(), m = projectMessages[lang], text = project.translations[lang];
  return <article className="project-card">
    {project.photo && <img className="project-card-photo" src={project.photo.thumbnail} alt={text.photoAlt || text.title} width={600} height={450} loading="lazy" decoding="async" />}
    <div className="project-card-top"><ProjectIcon category={project.category} /><span className="category">{m[project.category]}</span></div>
    <h3>{text.title}</h3>
    <div className="project-badges"><span>{m[project.difficulty]}</span><span>{m[project.status]}</span></div>
    <a className="button" href={`#/project/${project.id}${query ? `?${query}` : ""}`}>{m.details}<span aria-hidden="true">↗</span><span className="sr-only">: {text.title}</span></a>
  </article>;
}
export function FeaturedProjects() {
  const { lang } = useI18n(), m = projectMessages[lang];
  return <section className="featured-projects" aria-labelledby="featured-projects-title">
    <div className="section-heading"><h2 id="featured-projects-title">{m.projects}</h2><a className="button" href="#/projects">{m.allProjects} →</a></div>
    <div className="project-grid">{[projects[0], projects[2], projects[4]].map(p => <ProjectCard key={p.id} project={p} />)}</div>
  </section>;
}
export function ProjectCatalogue({ route }: { route: string }) {
  const { lang } = useI18n(), m = projectMessages[lang], current = params(route);
  const raw = current.get("category") || "all";
  const category = projectCategories.includes(raw as Project["category"]) ? raw : "all";
  const search = current.get("q") || "", list = searchProjects(category, search);
  function update(key: string, value: string) {
    const next = params(route);
    if (!value || (key === "category" && value === "all")) next.delete(key); else next.set(key, value);
    // Search edits retain focus, scroll position and a useful browser history.
    const query = next.toString();
    window.history.replaceState(null, "", `#/projects${query ? `?${query}` : ""}`);
    window.dispatchEvent(new Event("projectfilterschange"));
  }
  return <main className="catalogue projects-page">
    <div className="catalog-heading"><span className="eyebrow">PhysicsMind</span><h1>{m.projects}</h1></div>
    <div className="catalog-tools project-tools"><FilterPanel><div className="filters" role="group" aria-label={m.projects}>
      {(["all", ...projectCategories] as const).map(c => <button key={c} aria-pressed={category === c} className={category === c ? "active" : ""} onClick={() => update("category", c)}>{m[c]}</button>)}
    </div></FilterPanel><label className="search"><span aria-hidden="true"><Icon name="search" /></span><input type="search" value={search} onChange={e => update("q", e.target.value)} aria-label={m.search} placeholder={m.search} /></label></div>
    <p className="result-count" role="status">{list.length} {m.count}</p>
    <div className="project-grid">{list.map(p => <ProjectCard key={p.id} project={p} query={current.toString()} />)}</div>
    {!list.length && <div className="empty"><p>{m.none}</p><a className="button" href="#/projects">{m.clear}</a></div>}
  </main>;
}
export function ProjectDetail({ route }: { route: string }) {
  const c=useCompact();
  const { lang } = useI18n(), m = projectMessages[lang];
  const id = route.split("?")[0].split("/")[2];
  const p = projects.find(p => p.id === id);
  if (!p) return <main className="empty"><h1>{m.notFound}</h1><a className="button" href={catalogLink(route)}>{m.back}</a></main>;
  const text = p.translations[lang];
  const sections = ["problem", "steps", "connection", "tools", "phases", "verification", "expected", "limits", "safety"] as const;
  return <main className="project-detail">
    <a className="back" href={catalogLink(route)}>← {m.back}</a>
    <header className="project-heading"><ProjectIcon category={p.category} /><div><span className="category">{m[p.category]}</span><h1>{text.title}</h1><div className="project-badges"><span>{m[p.difficulty]}</span><span>{m[p.status]}</span></div></div></header>
    <div className={p.photo ? "project-overview" : undefined}>
      <div>
        <p className="project-intro">{text.goal}</p>
        {p.status === "idea" && <p className="project-notice">{c.idea}</p>}
        {p.status === "prototype" && <p className="project-notice">{c.prototype}</p>}
      </div>
      {p.photo && <figure className="project-photo">
        <img src={p.photo.src} alt={text.photoAlt || text.title} width={p.photo.width} height={p.photo.height} decoding="async" />
        <figcaption className="sr-only">{m.photoCaption}</figcaption>
      </figure>}
    </div>
    <Accordion title={c.projectDetails} className="project-full-details">
    <p>{text.intro}</p>
    {p.status === "prototype" && <p>{m.prototypeNote}</p>}
    {p.status === "idea" && <p>{m.ideaNote}</p>}
    <section className="project-section"><h2>{m.goal}</h2><p>{text.goal}</p></section>
    <div className="project-sections">{sections.map(key => {
      const value = text[key];
      if (!value) return null;
      return <section key={key} className={`project-section project-section-${key}`}><h2>{m[key]}</h2>{Array.isArray(value) ? key === "tools" ? <ul>{value.map(v => <li key={v}>{v}</li>)}</ul> : <ol>{value.map(v => <li key={v}>{v}</li>)}</ol> : <p>{value}</p>}</section>;
    })}</div>
    </Accordion>
    {p.relatedExperiments.length > 0 && <section className="project-related" aria-labelledby="project-related-title">
      <h2 id="project-related-title">{c.projectExperimentsTitle}</h2>
      <div className="project-related-links">{p.relatedExperiments.map(id => <article className="project-experiment" key={id}>
        <span className="project-experiment-number" aria-hidden="true">{String(id).padStart(2,'0')}</span>
        <h3>{titles[lang][id-1]}</h3>
        <p>{projectExperimentNotes[lang][p.id][id]}</p>
        <a className="button" href={`#/experiment/${id}`}><span>{c.explorePrinciple}</span><span aria-hidden="true">↗</span><span className="sr-only">: {titles[lang][id-1]}</span></a>
      </article>)}</div>
    </section>}
    {p.action === "experiments" && <a className="button primary" href="#/experiments">{m.openLab} ↗</a>}
    <div className="project-return"><a className="button" href={catalogLink(route)}>← {m.back}</a></div>
  </main>;
}
