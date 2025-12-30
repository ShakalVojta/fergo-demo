import "./JoinSection.css";

export default function JoinSection({
  onOpenRegisterUser,
  onOpenRegisterCompany,
}) {
  return (
    <section className="join">
      <div className="container">
        <div className="join__head">
          <h2>Vstup do sítě a vytvoř si profil na míru</h2>
          <div className="join__divider" />
        </div>

        <div className="join__grid">
          <div className="join__card join__card--blue">
            <h3>Zastupuješ neziskovku?</h3>
            <div className="join__cardDivider" />
            <p>
              Získej nové možnosti financování<br />
              Spoj se s lidmi, kteří Tvou organizaci podporují<br />
              Vytvářej zdarma vlastní nabídky
            </p>

            <button className="join__btn" type="button" onClick={onOpenRegisterCompany}>
              Založit projekt
            </button>
          </div>

          {/* User */}
          <div className="join__card join__card--red join__card--active">
            <h3>Láká Tě osobní profil?</h3>
            <div className="join__cardDivider" />
            <p>
              Vytvoř si účet navždy zdarma<br />
              Využívej skvělé akční nabídky<br />
              Najdi si nové přátele i zaměstnání<br />
              Pomáhej tím, že jsi s námi!
            </p>

            <button className="join__btn" type="button" onClick={onOpenRegisterUser}>
              Vytvořit účet zdarma
            </button>
          </div>

          {/* Firma */}
          <div className="join__card join__card--blue">
            <h3>Chceš zviditelnit svoji firmu</h3>
            <div className="join__cardDivider" />
            <p>
              Založ si profil zcela zdarma<br />
              Navyšuj své tržby unikátním způsobem<br />
              Najdi nové partnery a zaměstnance<br />
              Vyzkoušej uvítací balíček služeb
            </p>

            <button className="join__btn" type="button" onClick={onOpenRegisterCompany}>
              Získat skvělé zákazníky a zaměstnance
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
