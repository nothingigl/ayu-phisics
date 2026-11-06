import { InstallPWAButton } from "./InstallPWAButton";
import { useTheme } from "../app/Theme";
import { useEffect, useRef, useState } from "react";
import { dictionaries, type Lang } from "../i18n";
import { projectMessages } from "../i18n/projects";
import { Icon } from "./Icon";

export function SiteHeader({ route, lang, setLang }: { route: string; lang: Lang; setLang: (lang: Lang) => void }) {
  const {theme,toggleTheme}=useTheme();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const t = dictionaries[lang];
  useEffect(() => { setOpen(false); }, [route]);
  useEffect(() => {
    if (!open) return;
    // The disclosed links precede the toggle in desktop DOM order.
    // Put keyboard users on the first link when the mobile menu opens.
    header.current?.querySelector<HTMLAnchorElement>("nav a")?.focus();
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    };
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    return () => { document.removeEventListener("keydown", escape); document.removeEventListener("pointerdown", outside); };
  }, [open]);
  const links = [
    { href: "#/", label: t.home, selected: route === "/" },
    { href: "#/experiments", label: t.catalog, selected: route.startsWith("/experiment") },
    { href: "#/projects", label: projectMessages[lang].projects, selected: route.startsWith("/project") },
    { href: "#/about", label: t.about, selected: route === "/about" },
  ];
  return <header className="site-header" ref={header}>
    <a href="#/" className="brand" aria-label="PhysicsMind"><img src="./favicon.svg" alt="" />PhysicsMind</a>
    <nav id="main-navigation" className={open ? "is-open" : ""} aria-label={t.navigation} onClick={() => setOpen(false)}>
      {links.map(link => <a key={link.href} href={link.href} className={link.selected ? "selected" : ""} aria-current={link.selected ? "page" : undefined}>{link.label}</a>)}
    </nav>
    <div className="header-actions"><InstallPWAButton lang={lang} /><button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={theme === "light" ? t.switchToDark : t.switchToLight} title={theme === "light" ? t.switchToDark : t.switchToLight}><Icon name={theme === "light" ? "moon" : "sun"} /></button>
    <label className="language"><select aria-label="Тіл / Язык / Language" value={lang} onChange={e => setLang(e.target.value as Lang)}><option value="kk">ҚАЗ</option><option value="ru">РУС</option><option value="en">ENG</option></select></label>
    <button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}><Icon name={open ? "close" : "menu"} /><span className="sr-only">{open ? t.closeMenu : t.menu}</span></button>
    </div>
  </header>;
}
