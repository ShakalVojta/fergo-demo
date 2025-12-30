import { useMemo, useState } from "react";
import jobs from "../../data/jobs";
import "./JobsPreview.css";

export default function JobsPreview() {
  const [visibleCount, setVisibleCount] = useState(3);

  const visibleJobs = useMemo(() => jobs.slice(0, visibleCount), [visibleCount]);

  return (
    <section className="container jobs-preview">
      <div className="jobs-preview__head">
        <div>
          <h2 className="jobs-preview__title">Nejnovější nabídky práce</h2>
          <p className="jobs-preview__subtitle">Výběr aktuálních rolí (demo data).</p>
        </div>

        <button type="button" className="jobs-preview__btn">
          Zobrazit všechny
        </button>
      </div>

      <div className="jobs-preview__list">
        {visibleJobs.map((j) => (
          <div key={j.id} className="jobs-preview__card">
            <div className="jobs-preview__card-title">{j.title}</div>

            <div className="jobs-preview__meta">
              {j.company} • {j.location} • {j.type}
            </div>

            <div className="jobs-preview__tags">
              {j.tags.map((t) => (
                <span key={t} className="jobs-preview__tag">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="jobs-preview__footer">
        {visibleCount < jobs.length && (
          <button type="button" className="jobs-preview__btn" onClick={() => setVisibleCount((c) => c + 3)}>
            Načíst další nabídky
          </button>
        )}
      </div>
    </section>
  );
}
