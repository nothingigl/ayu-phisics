import {useCompact} from "../i18n/compact";
import { Accordion } from "./Accordion";
﻿import { useI18n } from "../i18n";
import { applicationKeys, hasApplications } from "../i18n/applicationKeys";
import {
  applicationPhotos,
  type ApplicationPhoto,
} from "../experiments/applicationPhotos";

export function RealLifeApplications({
  experimentId,
  compact=false,
}: {
  experimentId: number;
  compact?:boolean;
}) {
  const { t } = useI18n();
  const c=useCompact();
  if (!hasApplications(experimentId)) return null;
  const content = applicationKeys(experimentId),
    photos = applicationPhotos[experimentId];
  const headingId = `applications-heading-${experimentId}`;
  return (
    <section
      className="applications"
      aria-labelledby={headingId}
      data-experiment-id={experimentId}
    >
      <h2 className={compact?"sr-only":undefined} id={headingId}>{t.applicationsHeading}</h2>

      <div className="application-cards">
        {content.examples.map((example, index) => {
          const photo: ApplicationPhoto = photos[index];
          return (
            <article className="application-card" key={example.title}>
              <div className="application-card-heading">
                <div>
                  <span className="application-number" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <h3>{t[example.title]}</h3>
                </div>
                <img
                  className={`application-photo${photo.fit === "contain" ? " application-photo-contain" : ""}`}
                  src={`${import.meta.env.BASE_URL}${photo.src}`}
                  alt={photo.altKey ? t[photo.altKey] : t[example.title]}
                  width="104"
                  height="78"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <Accordion title={c.details} className="application-details"><p>{t[example.text]}</p></Accordion>
            </article>
          );
        })}
      </div>
      <Accordion className="application-photo-credits" title={t.photoCredits}>
        <p>{t.photoChanges}</p>
        <ul>
          {photos.map((photo, index) => (
            <li key={`${photo.src}-${index}`}>
              <a href={photo.source} target="_blank" rel="noopener noreferrer">
                {t[content.examples[index].title]}
              </a>
              <span>
                {photo.author} ·{" "}
                <a
                  href={photo.licenseUrl || photo.source}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {photo.license}
                </a>
              </span>
            </li>
          ))}
        </ul>
      </Accordion>
    </section>
  );
}
