import "./IntroSection.css";

export default function IntroSection() {
  return (
    <section className="section intro">
      <div className="container intro-inner">
        <h2 className="intro-title">
          <span>4 věty o síti</span>
        </h2>

        <div className="divider" aria-hidden="true">
          <span />
        </div>

        <div className="intro-text">
          <p>Staň se členem sítě fér lidí a nech se odměnit za to, že pomáháš.</p>
          <p>Najdi si tu stejně naladěné přátele, získej dobrou práci nebo obchodního partnera.</p>
          <p>Každou transakcí, ať už prodáš či nakoupíš, podporuješ užitečné projekty.</p>
          <p>Vytvoř si účet ZDARMA a během dvou minut můžeš čerpat výhody!</p>
        </div>

        <div className="intro-actions">
          <button className="btn btn-outline" type="button">
            Jak to funguje
          </button>

          <button className="btn btn-primary" type="button">
            Registrace
          </button>
        </div>
      </div>
    </section>
  );
}
