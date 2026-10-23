import { useId, useState, type ReactNode } from "react";
export function Accordion({ title, children, className = "" }: { title: ReactNode; children: ReactNode; className?: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return <details className={className} onToggle={event => setOpen(event.currentTarget.open)}>
    <summary aria-expanded={open} aria-controls={id}>{title}</summary>
    <div className="accordion-content" id={id}>{children}</div>
  </details>;
}
