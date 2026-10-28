import { normalizeRoute, experimentRoute } from "../experiments/routes";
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
import {
  FeaturedProjects,
  ProjectCatalogue,
  ProjectDetail,
} from "../components/Projects";
import { SiteHeader } from "../components/SiteHeader";
import { Icon } from "../components/Icon";
import { LabDiagram } from "../components/LabDiagram";
import { LearningProvider, useLearning } from "./Learning";
import { FavoriteButton } from "../components/FavoriteButton";
import { FilterPanel } from "../components/FilterPanel";
import { shortTitles } from "../experiments/reading";
const PulleyLab = lazy(() => import("../experiments/mechanics/PulleyLab"));
const MagnetismLab = lazy(() => import("../experiments/magnetism/MagnetismLab"));
const CircuitLab = lazy(() => import("../experiments/electricity/CircuitLab"));
const OpticsLab = lazy(() => import("../experiments/optics/OpticsLab"));
function readRoute() {
  const raw = location.hash.slice(1) || "/",
    next = normalizeRoute(raw);
  if (next !== raw) history.replaceState(null, "", "#" + next);
  return next;
}
const Experiment = lazy(() => import("../components/Experiment"));
function savedLang(): Lang {
  try {
    const v = localStorage.getItem("ayu-language");
    if (v === "ru" || v === "en") return v;
  } catch {}
  return "kk";
}
export default function App() {
  return (
    <LearningProvider>
      <Site />
    </LearningProvider>
  );
}
function Site() {
  const [lang, setLang] = useState<Lang>(savedLang),
    [route, setRoute] = useState(() => readRoute());
  useEffect(() => {
    const fn = (event: Event) => {
      setRoute(readRoute());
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
    match = route.match(/^\/experiment\/(\d+)(?:\?.*)?$/),
    id = match ? Number(match[1]) : 0;
  const { visit } = useLearning();
  useEffect(() => {
    if (experiments.some((e) => e.id === id))
      visit(
        id,
        new URLSearchParams(route.split("?")[1]).get("mode") || undefined,
      );
  }, [id, route, visit]);
  return (
    <I18n.Provider value={{ lang, t }}>
      <ErrorBoundary fallback={t.error} retry={t.retry}>
        <SiteHeader route={route} lang={lang} setLang={setLang} />
        <Suspense fallback={<div className="empty">{t.loading}</div>}>
          {experiments.some((e) => e.id === id) ? (
            id === 22 ? <PulleyLab key={id}/> : id === 19 || id === 20 || id === 21 ? (
              <MagnetismLab key={id} id={id} />
            ) : id === 15 ? (
              <CircuitLab key={id} />
            ) : id === 17 || id === 18 ? (
              <OpticsLab key={id} id={id} />
            ) : (
              <Experiment key={id} id={id} route={route} />
            )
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
            PhysicsMind
          </a>
          <span>{t.footer}</span>
          <span>© {new Date().getFullYear()} PhysicsMind</span>
        </footer>
      </ErrorBoundary>
    </I18n.Provider>
  );
}
function Card({ id }: { id: number }) {
  const { lang, t } = useI18n(),
    e = experiments.find((e) => e.id === id)!;
  return (
    <article className="experiment-card">
      <a className="experiment-card-link" href={`#/experiment/${id}`}>
        <div className="card-art">
          <Illustration id={id} />
          <span className="card-number">{String(id).padStart(2, "0")}</span>
        </div>
        <div className="card-content">
          <span className={`category ${e.category}`}>{t[e.category]}</span>
          <h3>{shortTitles[lang][id - 1]}</h3>
          <p>{descriptions[lang][id - 1]}</p>
          <span className="card-link">
            {t.openCard}
            <span>↗</span>
          </span>
        </div>
      </a>
      <FavoriteButton id={id} compact />
    </article>
  );
}
function Home() {
  const { t, lang } = useI18n();
  const { last, lastMode } = useLearning();
  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            <i /> {t.lab}
          </span>
          <h1>
            {t.hero.split("\n").map((v, i) => (
              <span key={i}>
                {v.split(t.heroFocus).map((part, index) => (
                  <span className="headline-part" key={index}>
                    {index > 0 && <strong>{t.heroFocus}</strong>}
                    {part}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p>{t.intro}</p>
          <div className="hero-actions">
            <a className="button primary" href="#/experiments">
              {t.begin}
              <span>↗</span>
            </a>
            <a className="hero-secondary" href="#/projects">
              {t.viewProjects} →
            </a>
          </div>
          <div className="hero-bottom">
            <span>
              {experiments.length} {t.experiments}
            </span>
            <span>
              {t.mechanics} · {t.hydro} · {t.aero}
            </span>
            <span>ҚАЗ · РУС · ENG</span>
          </div>
        </div>
        <div className="hero-art">
          <div className="art-label">
            <span>09 / {t.mechanics}</span>
            <span>↗</span>
          </div>
          <LabDiagram />
          <div className="art-caption">
            <span>{titles[lang][8]}</span>
            <span>T ≈ 2π√(L/g)</span>
          </div>
        </div>
      </section>
      {last && (
        <aside className="resume-panel">
          <div>
            <span>{shortTitles[lang][last - 1]}</span>
            <p>{t.resumeNote}</p>
          </div>
          <a className="button" href={"#" + experimentRoute(last, lastMode)}>
            {t.resume} →
          </a>
        </aside>
      )}
      <section className="disciplines">
        {(
          ["mechanics", "hydro", "aero", "electricity", "optics", "magnetism"] as Category[]
        ).map((c, i) => (
          <a key={c} href={`#/experiments?category=${c}`}>
            <span className={`discipline-icon ${c}`}>
              <Icon name={c} />
            </span>
            <div>
              <h2>{t[c]}</h2>
              <span>
                {experiments.filter((e) => e.category === c).length}{" "}
                {t.experiments}
              </span>
            </div>
            <span className="arrow">↗</span>
          </a>
        ))}
      </section>
      <section className="featured">
        <div className="section-heading">
          <div>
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
  const { favorites } = useLearning();
  const [onlyFavorites, setOnlyFavorites] = useState(false);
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
      (!onlyFavorites || favorites.includes(e.id)) &&
      (["kk", "ru", "en"] as Lang[]).some((l) =>
        (
          titles[l][e.id - 1] +
          " " +
          shortTitles[l][e.id - 1] +
          " " +
          descriptions[l][e.id - 1] +
          (e.id === 1
            ? titles[l][1] + titles[l][4]
            : e.id === 13
              ? titles[l][13]
              : "")
        )
          .toLocaleLowerCase()
          .includes(query),
      ),
  );
  return (
    <main className="catalogue">
      <div className="catalog-heading">
        <span className="eyebrow">PhysicsMind / {t.lab}</span>
        <h1>{t.catalog}</h1>
        <p>{t.catalogIntro}</p>
      </div>
      <div className="catalog-tools">
        <FilterPanel>
          <div className="filters" role="group" aria-label={t.catalog}>
            {["all", "mechanics", "hydro", "aero", "electricity", "optics", "magnetism"].map(
              (c) => (
                <button
                  key={c}
                  aria-pressed={category === c}
                  className={category === c ? "active" : ""}
                  onClick={() => setCategory(c)}
                >
                  {t[c as "all"]}
                  <span>
                    {
                      experiments.filter((e) => c === "all" || e.category === c)
                        .length
                    }
                  </span>
                </button>
              ),
            )}
            <button
              aria-pressed={onlyFavorites}
              className={onlyFavorites ? "active" : ""}
              onClick={() => setOnlyFavorites(!onlyFavorites)}
            >
              {t.favorites}
              <span>{favorites.length}</span>
            </button>
          </div>
        </FilterPanel>
        <label className="search">
          <span aria-hidden="true">
            <Icon name="search" />
          </span>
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
      {list.length === 0 && (
        <div className="empty">
          <p>
            {onlyFavorites && favorites.length === 0 ? t.noneFavorites : t.none}
          </p>
          <button
            onClick={() => {
              setCategory("all");
              setSearch("");
              setOnlyFavorites(false);
            }}
          >
            {t.clearFilters}
          </button>
        </div>
      )}
    </main>
  );
}
function About() {
  const { t } = useI18n();
  return (
    <main className="about-page">
      <span className="eyebrow">PhysicsMind</span>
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
