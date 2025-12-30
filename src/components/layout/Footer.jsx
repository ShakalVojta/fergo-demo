import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container footer__top">
        <div className="footer__grid">
          <div className="footer__col">
            <div className="footer__logo">FERGO</div>

            <div className="footer__social" aria-label="Sociální sítě">
              <a className="footer__socialBtn" href="#" onClick={(e) => e.preventDefault()} aria-label="Facebook">f</a>
              <a className="footer__socialBtn" href="#" onClick={(e) => e.preventDefault()} aria-label="Twitter">t</a>
              <a className="footer__socialBtn" href="#" onClick={(e) => e.preventDefault()} aria-label="LinkedIn">in</a>
              <a className="footer__socialBtn" href="#" onClick={(e) => e.preventDefault()} aria-label="Instagram">ig</a>
              <a className="footer__socialBtn" href="#" onClick={(e) => e.preventDefault()} aria-label="YouTube">yt</a>
            </div>

            <h5 className="footer__title footer__title--spaced">Kontakty</h5>
            <ul className="footer__list">
              <li><a href="#" onClick={(e) => e.preventDefault()}>Kontakty</a></li>
              <li><a href="mailto:info@fergo.cz">info@fergo.cz</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h5 className="footer__title">Pro firmy a projekty</h5>
            <ul className="footer__list">
              <li><a href="#" onClick={(e) => e.preventDefault()}>Jak to funguje</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Založit firmu</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Založit projekt</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Obchodní podmínky</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Ceny služeb</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Vystavit nabídku</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h5 className="footer__title">Tvoje příležitosti</h5>
            <ul className="footer__list">
              <li><a href="#" onClick={(e) => e.preventDefault()}>Nabídky práce</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Firmy</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Projekty</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Články</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h5 className="footer__title">Důležité odkazy</h5>
            <ul className="footer__list">
              <li><a href="#" onClick={(e) => e.preventDefault()}>Ochrana osobních údajů</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Kariéra</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>FAQ</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Materiály ke stažení</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottomInner">
          <p>© 2025 | Všechna práva vyhrazena.</p>
        </div>
      </div>
    </footer>
  );
}
