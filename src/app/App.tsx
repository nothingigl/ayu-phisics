import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { I18n, dictionaries, useI18n, type Lang } from "../i18n";
import {
  experiments,
  titles,
  descriptions,
  type Category,
} from "../experiments/catalog";
import { Illustration } from "../components/Illustration";
import { FeaturedProjects, ProjectCatalogue, ProjectDetail } from "../components/Projects";
import { projectMessages } from "../i18n/projects";
const Experiment = lazy(() => import("../components/Experiment"));
function savedLang(): Lang {
  try {
    const v = localStorage.getItem("ayu-language");
    if (v === "ru" || v === "en") return v;
  } catch {}
  return "kk";
}
export default function App() {
  const [lang, setLang] = useState<Lang>(savedLang),
    [route, setRoute] = useState(() => location.hash.slice(1) || "/");
  useEffect(() => {
    const fn = (event: Event) => {
      setRoute(location.hash.slice(1) || "/");
      if (event.type !== "projectfilterschange") window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", fn);
    window.addEventListener("projectfilterschange", fn);
    return () => {
      window.removeEventListener("hashchange", fn);
      window.removeEventListener("projectfilterschange", fn);
    };
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("ayu-language", lang);
    } catch {}
  }, [lang]);
  const t = dictionaries[lang],
    match = route.match(/^\/experiment\/(\d+)$/),
    id = match ? Number(match[1]) : 0;
  return (
    <I18n.Provider value={{ lang, t }}>
      <ErrorBoundary fallback={t.error} retry={t.retry}>
        <header className="site-header">
          <a href="#/" className="brand" aria-label="AYU Phisics">
            <img src="./favicon.svg" alt="" />
            AYU <span>Phisics</span>
          </a>
          <nav aria-label={t.catalog}>
            <a className={route === "/" ? "selected" : ""} href="#/">
              {t.home}
            </a>
            <a
              className={route.includes("experiment") ? "selected" : ""}
              href="#/experiments"
            >
              {t.catalog}
            </a>
            <a className={route.startsWith("/project") ? "selected" : ""} aria-current={route.startsWith("/project") ? "page" : undefined} href="#/projects">
              {projectMessages[lang].projects}
            </a>
            <a className={route === "/about" ? "selected" : ""} href="#/about">
              {t.about}
            </a>
          </nav>
          <label className="language">
            <span aria-hidden="true">◎</span>
            <select
              aria-label="Тіл / Язык / Language"
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
            >
              <option value="kk">ҚАЗ</option>
              <option value="ru">РУС</option>
              <option value="en">ENG</option>
            </select>
          </label>
        </header>
        <Suspense fallback={<div className="empty">{t.loading}</div>}>
          {id > 0 && id <= 14 ? (
            <Experiment key={id} id={id} />
          ) : route.startsWith("/experiments") ? (
            <Catalogue />
          ) : route.split("?")[0] === "/projects" ? (
            <ProjectCatalogue route={route} />
          ) : route.startsWith("/project/") ? (
            <ProjectDetail route={route} />
          ) : route === "/about" ? (
            <About />
          ) : route === "/" ? (
            <Home />
          ) : (
            <main className="empty">
              <h1>{t.notFound}</h1>
              <a href="#/experiments">{t.back}</a>
            </main>
          )}
        </Suspense>
        <footer>
          <a className="brand" href="#/">
            AYU <span>Phisics</span>
          </a>
          <span>{t.footer}</span>
          <span>© {new Date().getFullYear()} AYU Phisics</span>
        </footer>
      </ErrorBoundary>
    </I18n.Provider>
  );
}
function Card({ id }: { id: number }) {
  const { lang, t } = useI18n(),
    e = experiments[id - 1];
  return (
    <a className="experiment-card" href={`#/experiment/${id}`}>
      <div className="card-art">
        <Illustration id={id} />
        <span className="card-number">{String(id).padStart(2, "0")}</span>
      </div>
      <div className="card-content">
        <span className={`category ${e.category}`}>{t[e.category]}</span>
        <h3>{titles[lang][id - 1]}</h3>
        <p>{descriptions[lang][id - 1]}</p>
        <span className="card-link">
          {t.learn}
          <span>↗</span>
        </span>
      </div>
    </a>
  );
}
function Home() {
  const { t, lang } = useI18n();
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            <i /> {t.lab}
          </span>
          <h1>
            {t.hero.split("\n").map((v, i) => (
              <span key={i}>{v}</span>
            ))}
          </h1>
          <p>{t.intro}</p>
          <a className="button primary" href="#/experiments">
            {t.open}
            <span>↗</span>
          </a>
          <div className="hero-bottom">
            <span>14 {t.experiments}</span>
            <span>
              {t.mechanics} · {t.hydro} · {t.aero}
            </span>
            <span>ҚАЗ · РУС · ENG</span>
          </div>
        </div>
        <div className="hero-art">
          <div className="art-label">
            <span>01 / {t.mechanics}</span>
            <span>↗</span>
          </div>
          <Illustration id={9} hero />
          <div className="art-caption">
            <span>{titles[lang][8]}</span>
            <span>T ≈ 2π√(L/g)</span>
          </div>
        </div>
      </section>
      <section className="disciplines">
        {(["mechanics", "hydro", "aero"] as Category[]).map((c, i) => (
          <a key={c} href={`#/experiments?category=${c}`}>
            <span className={`discipline-icon ${c}`}>
              {["↗", "≋", "≋"][i]}
            </span>
            <div>
              <h2>{t[c]}</h2>
              <span>
                {[10, 2, 2][i]} {t.experiments}
              </span>
            </div>
            <span className="arrow">↗</span>
          </a>
        ))}
      </section>
      <section className="featured">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{t.lab}</span>
            <h2>{t.featured}</h2>
            <p>{t.featuredSub}</p>
          </div>
          <a className="text-link" href="#/experiments">
            {t.explore} →
          </a>
        </div>
        <div className="card-grid">
          {[4, 9, 11].map((id) => (
            <Card id={id} key={id} />
          ))}
        </div>
      </section>
      <FeaturedProjects />
      <section className="how">
        <h2>{t.how}</h2>
        <div>
          {[1, 2, 3].map((n) => (
            <article key={n}>
              <span>0{n}</span>
              <h3>{t[`step${n}` as "step1"]}</h3>
              <p>{t[`step${n}d` as "step1d"]}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
function Catalogue() {
  const { t } = useI18n();
  const initial =
    new URLSearchParams(location.hash.split("?")[1]).get("category") || "all";
  const [category, setCategory] = useState(initial),
    [search, setSearch] = useState("");
  useEffect(() => {
    setCategory(
      new URLSearchParams(location.hash.split("?")[1]).get("category") || "all",
    );
  }, [location.hash]);
  const query = search.trim().toLocaleLowerCase();
  const list = experiments.filter(
    (e) =>
      (category === "all" || e.category === category) &&
      (["kk", "ru", "en"] as Lang[]).some((l) =>
        (titles[l][e.id - 1] + " " + descriptions[l][e.id - 1])
          .toLocaleLowerCase()
          .includes(query),
      ),
  );
  return (
    <main className="catalogue">
      <div className="catalog-heading">
        <span className="eyebrow">AYU Phisics / {t.lab}</span>
        <h1>{t.catalog}</h1>
        <p>{t.intro}</p>
      </div>
      <div className="catalog-tools">
        <div className="filters" role="group" aria-label={t.catalog}>
          {["all", "mechanics", "hydro", "aero"].map((c) => (
            <button
              key={c}
              aria-pressed={category === c}
              className={category === c ? "active" : ""}
              onClick={() => setCategory(c)}
            >
              {t[c as "all"]}
              <span>{c === "all" ? 14 : c === "mechanics" ? 10 : 2}</span>
            </button>
          ))}
        </div>
        <label className="search">
          <span>⌕</span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.search}
            aria-label={t.search}
          />
        </label>
      </div>
      <p className="result-count" role="status">
        {list.length} {t.experiments}
      </p>
      <div className="card-grid">
        {list.map((e) => (
          <Card id={e.id} key={e.id} />
        ))}
      </div>
      {list.length === 0 && <p className="empty">{t.none}</p>}
    </main>
  );
}
function About() {
  const { t } = useI18n();
  return (
    <main className="about-page">
      <span className="eyebrow">AYU Phisics</span>
      <h1>{t.about}</h1>
      <p className="lead">{t.aboutText}</p>
      <Illustration id={9} />
      <section>
        <h2>{t.limits}</h2>
        <p>{t.limitsText}</p>
      </section>
      <a className="button primary" href="#/experiments">
        {t.open} ↗
      </a>
    </main>
  );
}
class ErrorBoundary extends Component<
  { children: ReactNode; fallback: string; retry: string },
  { error: boolean }
> {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  render() {
    return this.state.error ? (
      <main className="empty" role="alert">
        <p>{this.props.fallback}</p>
        <button onClick={() => location.reload()}>{this.props.retry}</button>
      </main>
    ) : (
      this.props.children
    );
  }
}
