import { useId, useState, type ReactNode } from "react";
import { useI18n } from "../i18n";
export function FilterPanel({ children }: { children: ReactNode }) {
  const { t } = useI18n(), id = useId();
  const [open, setOpen] = useState(false);
  return <div className={`filter-panel${open ? " is-open" : ""}`}>
    <button className="filter-toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>{t.filters}<span aria-hidden="true">{open ? "−" : "+"}</span></button>
    <div className="filter-content" id={id}>{children}</div>
  </div>;
}
