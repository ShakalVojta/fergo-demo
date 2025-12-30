import "./HeroSection.css";

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-overlay" />

      <div className="hero-content container">
        <h1>
          Najdi si fér práci<br />nebo zaměstnance
        </h1>

        <p>
          Připoj se zdarma k síti lidí a firem, které chtějí<br />
          dělat věci smysluplně a férově.
        </p>

        <div className="hero-actions">
          <button className="btn btn-primary">
            Najít práci
          </button>

          <button className="btn btn-outline btn-light">
            Vystavit nabídku
          </button>
        </div>
      </div>
    </section>
  );
}
