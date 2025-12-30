import companies from "../../data/companies";
import "./CompaniesPreview.css";

export default function CompaniesPreview() {
  return (
    <section className="companies">
      <div className="container">
        <div className="companies__head">
          <h2>Férové firmy v síti</h2>
          <p>Ukázka firem zapojených do platformy</p>
        </div>

        <div className="companies__grid">
          {companies.map((c) => (
            <div key={c.id} className="company-card">
              <div className="company-card__name">{c.name}</div>
              <div className="company-card__meta">
                <span>{c.city}</span>
                <span>•</span>
                <span>{c.industry}</span>
              </div>

              <button type="button" className="company-card__btn">
                Zobrazit firmu
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
