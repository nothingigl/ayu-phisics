import { useI18n } from "../i18n";
import { applicationKeys, hasApplications } from "../i18n/applicationKeys";

export function RealLifeApplications({
  experimentId,
}: {
  experimentId: number;
}) {
  const { t } = useI18n();
  if (!hasApplications(experimentId)) return null;
  const content = applicationKeys(experimentId);
  const headingId = `applications-heading-${experimentId}`;
  return (
    <section
      className="applications"
      aria-labelledby={headingId}
      data-experiment-id={experimentId}
    >
      <h2 id={headingId}>{t.applicationsHeading}</h2>
      <p className="applications-intro">{t[content.intro]}</p>
      <div className="application-cards">
        {content.examples.map((example, index) => (
          <article className="application-card" key={example.title}>
            <span className="application-number" aria-hidden="true">
              0{index + 1}
            </span>
            <h3>{t[example.title]}</h3>
            <p>{t[example.text]}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
