import { useEffect, useMemo, useState } from "react";
import { loginUser, registerUser } from "../../store/demoStore";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AuthModal({ isOpen, initialTab = "login", onClose }) {
  const [tab, setTab] = useState(initialTab);

  // aby se tab přepnul pokaždé, když otevřeš modal z headeru
  useEffect(() => {
    if (isOpen) setTab(initialTab);
  }, [isOpen, initialTab]);

  // login
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // register
  const [name, setName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [location, setLocation] = useState("");
  const [gender, setGender] = useState("");

  const [formError, setFormError] = useState("");

  const errors = useMemo(() => {
    const e = {};
    if (tab === "login") {
      if (!loginEmail) e.loginEmail = "Napište prosím email";
      else if (!emailRegex.test(loginEmail)) e.loginEmail = "Napište prosím validní email";
      if (!loginPassword) e.loginPassword = "Napište prosím heslo";
      else if (loginPassword.length < 8) e.loginPassword = "Minimálně 8 znaků";
    } else {
      if (!name) e.name = "Napište prosím jméno";
      if (!regEmail) e.regEmail = "Napište prosím email";
      else if (!emailRegex.test(regEmail)) e.regEmail = "Napište prosím validní email";
      if (!regPassword) e.regPassword = "Napište prosím heslo";
      else if (regPassword.length < 8) e.regPassword = "Minimálně 8 znaků";
      if (!location) e.location = "Napište prosím město, kde žijete";
      if (!gender) e.gender = "Vyberte prosím Vaše pohlaví";
    }
    return e;
  }, [tab, loginEmail, loginPassword, name, regEmail, regPassword, location, gender]);

  if (!isOpen) return null;

  const submitLogin = (ev) => {
    ev.preventDefault();
    setFormError("");

    // validace FE
    if (Object.keys(errors).length) return;

    const res = loginUser({ email: loginEmail, password: loginPassword });
    if (!res.ok) return setFormError(res.error);

    onClose();
  };

  const submitRegister = (ev) => {
    ev.preventDefault();
    setFormError("");

    // validace FE
    if (Object.keys(errors).length) return;

    const res = registerUser({ name, email: regEmail, password: regPassword, location, gender });
    if (!res.ok) return setFormError(res.error);

    onClose();
  };

  return (
    <div
      className="backdrop"
      role="dialog"
      aria-modal="true"
      onMouseDown={(e) => e.target.classList.contains("backdrop") && onClose()}
    >
      <div className="modal">
        <button className="modal-close" aria-label="Zavřít" onClick={onClose}>
          ×
        </button>

        <div className="modal-head">
          <h5 className="modal-title">
            Přihlášení
            <span>Přihlášení do sítě Fergo</span>
          </h5>
        </div>

        <div className="modal-body">
          <div className="login-type">
            <button
              type="button"
              className={tab === "register" ? "active" : ""}
              onClick={() => {
                setFormError("");
                setTab("register");
              }}
            >
              Registrace
            </button>
            <button
              type="button"
              className={tab === "login" ? "active" : ""}
              onClick={() => {
                setFormError("");
                setTab("login");
              }}
            >
              Přihlášení
            </button>
          </div>

          {/* 👇 tady zobrazíš error z demoStore (duplicitní email, špatné heslo...) */}
          {formError && <div className="error" style={{ marginBottom: 10 }}>{formError}</div>}

          {tab === "login" ? (
            <form onSubmit={submitLogin}>
              <div className="form-row">
                <input
                  className="input"
                  placeholder="Váš e-mail"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                />
                {errors.loginEmail && <div className="error">{errors.loginEmail}</div>}
              </div>

              <div className="form-row">
                <input
                  className="input"
                  type="password"
                  placeholder="Vaše heslo"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                />
                {errors.loginPassword && <div className="error">{errors.loginPassword}</div>}
              </div>

              <button className="modal-cta" type="submit">
                Přihlásit se
              </button>
              <a className="small-link" href="#" onClick={(e) => e.preventDefault()}>
                Zapomněli jste heslo?
              </a>
            </form>
          ) : (
            <form onSubmit={submitRegister}>
              <div className="form-row">
                <input
                  className="input"
                  placeholder="Jméno a příjmení"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                {errors.name && <div className="error">{errors.name}</div>}
              </div>

              <div className="form-row">
                <input
                  className="input"
                  placeholder="Váš e-mail"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                />
                {errors.regEmail && <div className="error">{errors.regEmail}</div>}
              </div>

              <div className="form-row">
                <input
                  className="input"
                  type="password"
                  placeholder="Vaše heslo"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                />
                {errors.regPassword && <div className="error">{errors.regPassword}</div>}
              </div>

              <div className="form-row">
                <input
                  className="input"
                  placeholder="Město kde žijete"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
                {errors.location && <div className="error">{errors.location}</div>}
              </div>

              <div className="form-row" style={{ textAlign: "left" }}>
                <div style={{ fontSize: 12, opacity: 0.9, marginBottom: 8 }}>Pohlaví</div>
                <label style={{ marginRight: 14 }}>
                  <input
                    type="radio"
                    name="gender"
                    value="male"
                    checked={gender === "male"}
                    onChange={() => setGender("male")}
                  />{" "}
                  Muž
                </label>
                <label>
                  <input
                    type="radio"
                    name="gender"
                    value="female"
                    checked={gender === "female"}
                    onChange={() => setGender("female")}
                  />{" "}
                  Žena
                </label>
                {errors.gender && <div className="error">{errors.gender}</div>}
              </div>

              <button className="modal-cta" type="submit">
                Registrovat se
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
