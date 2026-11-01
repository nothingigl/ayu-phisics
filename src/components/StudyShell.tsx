import {ModelChip} from "./VisualGuide";
import {useCompact} from "../i18n/compact";
import type { ReactNode } from "react";
import { useI18n } from "../i18n";
import { useExtension, type NewExperimentId } from "../i18n/extension";
import { Accordion } from "./Accordion";
import { FavoriteButton } from "./FavoriteButton";
import { titles } from "../experiments/catalog";
export function StudyShell({
  id,
  children,
  formula,
  notes,
  compactInfo=true,
}: {
  id: NewExperimentId;
  children: ReactNode;
  formula: string;
  notes?: ReactNode;
  compactInfo?:boolean;
}) {
  const c=useCompact();
  const { t, lang } = useI18n(),
    extension = useExtension(), d = extension.experiments[id];
  return (
    <main className="lab-page extended-lab">
      <a className="back" href="#/experiments">
        ← {t.back}
      </a>
      <div className="lab-heading">
        <div>
          <span className="eyebrow">
            {id === 22 ? t.mechanics : id >= 19 ? extension.common.magnetism : id < 17
              ? extension.common.electricity
              : extension.common.optics}
          </span>
          <h1>{d.title}</h1>

        </div>
        <FavoriteButton id={id} />
      </div>
      <ModelChip id={id}/>
      {children}
      <div className={compactInfo?"experiment-info":undefined}>
      <Accordion title={t.howItWorks} className="explanation">

        {compactInfo&&id===15?<ol className="circuit-quick-guide">{c.circuitQuickGuide.map(text=><li key={text}>{text}</li>)}</ol>:<><p>{d.guide}</p><p>{d.goal}</p><Accordion title={t.limits} className="model-details"><p>{d.explanation}</p>{notes}</Accordion></>}
        <div className="formula">{formula}</div>
      </Accordion>
      <InfoPanel experimentId={id} compact={compactInfo} className="applications" title={t.applicationsHeading}>

        <div className="application-cards">
          {d.applications.map((example) => (
            <article className="application-card" key={example.title}>
              <h3>{example.title}</h3>
              <Accordion title={c.details}><p>{example.text}</p></Accordion>
            </article>
          ))}
        </div>
      </InfoPanel>
      <InfoPanel compact={compactInfo} className="next-lab" title={t.relatedExperiments}>
        <div className="related-experiment-links">
          {(id === 22 ? [6,8,1] : id >= 19 ? [19,20,21,15].filter(other=>other!==id).slice(0,3) : id < 17
            ? [10, 17, 18]
            : [id === 17 ? 18 : 17, 4, 15]
          ).map((other) => (
            <a key={other} href={"#/experiment/" + other}>
              {titles[lang][other - 1]} →
            </a>
          ))}
        </div>
      </InfoPanel>
      </div>
    </main>
  );
}
function InfoPanel({compact,title,className,children,experimentId}:{compact:boolean;title:string;className:string;children:ReactNode;experimentId?:number}){
 return compact?<Accordion className={className} title={title}>{children}</Accordion>:<section data-experiment-id={experimentId} className={className}><h2>{title}</h2>{children}</section>;
}
export function NumberControl({
  label,
  value,
  min,
  max,
  step = 1,
  unit = "",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (v: number) => void;
}) {
  const change = (n: number) => {
    if (Number.isFinite(n)) onChange(Math.max(min, Math.min(max, n)));
  };
  return (
    <label className="science-parameter">
      <span>
        {label} {unit}
      </span>
      <input
        aria-label={label}
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => {
          if (e.target.value !== "") change(e.target.valueAsNumber);
        }}
      />
      <input
        aria-label={label + " " + unit}
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => change(e.target.valueAsNumber)}
      />
    </label>
  );
}
export function Plot({
  points,
  label,
  xLabel,
  unit,
  marker,
}: {
  points: readonly [number, number][];
  label: string;
  xLabel: string;
  unit: string;
  marker?: [number,number];
}) {
  const { common: m } = useExtension();
  const minX = Math.min(0, ...points.map((p) => p[0])),
    maxX = Math.max(1, ...points.map((p) => p[0])),
    minY = Math.min(0, ...points.map((p) => p[1])),
    maxY = Math.max(0.001, ...points.map((p) => p[1]));
  const X = (v: number) => 50 + ((v - minX) / (maxX - minX)) * 510,
    Y = (v: number) => 145 - ((v - minY) / (maxY - minY)) * 120;
  return (
    <section className="graph-panel">
      <h2>{label}</h2>
      {!points.length ? (
        <p>{m.noPoints}</p>
      ) : (
        <svg viewBox="0 0 600 190" role="img" aria-label={label}>
          <path d="M50 15V145H575" stroke="var(--scene-edge)" fill="none" />
          {minY < 0 && maxY > 0 && <path d={`M50 ${Y(0)}H575`} stroke="var(--scene-edge)" strokeDasharray="4 4" fill="none"/>}
          <polyline
            data-points={points.length}
            points={points.map(([x, y]) => X(x) + "," + Y(y)).join(" ")}
            stroke="var(--scene-teal)"
            fill="none"
            strokeWidth="2"
          />
          {points
            .filter((_, i) => points.length <= 80 || i === points.length - 1)
            .map(([x, y], i) => (
              <circle
                key={i}
                cx={X(x)}
                cy={Y(y)}
                r="2.5"
                fill="var(--scene-blue)"
              />
            ))}
          {marker && <circle data-current-marker="true" cx={X(marker[0])} cy={Y(marker[1])} r="5" fill="var(--scene-blue)"/>}
          <text x="5" y="20">
            {maxY.toPrecision(3)} {unit}
          </text>
          <text x="10" y="144">
            {minY.toPrecision(2)}
          </text>
          <text x="50" y="177">
            {minX.toFixed(1)}
          </text>
          <text x="440" y="177">
            {maxX.toFixed(1)} {xLabel}
          </text>
        </svg>
      )}
    </section>
  );
}
