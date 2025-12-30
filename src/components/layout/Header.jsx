import { useNavigate, useLocation } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaYoutube, FaSearch } from "react-icons/fa";
import "./Header.css";

export default function Header({ onOpenLogin, onOpenRegister }) {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const showDemoAlert = () => {
    alert('⚠️ DEMO VERZE\n\nToto je pouze demonstrační verze bez funkcionality.\nPro aktivaci plné verze kontaktujte vývojáře.');
  };

  return (
    <header className="header">
      <div className="header-top">
        <div className="container">
          <div className="header-top-row">
            <div className="header-top-social">
              <a aria-label="Fergo Facebook" href="#" onClick={(e)=>{e.preventDefault(); showDemoAlert();}}><FaFacebookF /></a>
              <a aria-label="Fergo Twitter" href="#" onClick={(e)=>{e.preventDefault(); showDemoAlert();}}><FaTwitter /></a>
              <a aria-label="Fergo LinkedIn" href="#" onClick={(e)=>{e.preventDefault(); showDemoAlert();}}><FaLinkedinIn /></a>
              <a aria-label="Fergo Instagram" href="#" onClick={(e)=>{e.preventDefault(); showDemoAlert();}}><FaInstagram /></a>
              <a aria-label="Fergo Youtube" href="#" onClick={(e)=>{e.preventDefault(); showDemoAlert();}}><FaYoutube /></a>
            </div>

            <nav className="header-top-links">
              <a href="#" onClick={(e)=>{e.preventDefault(); showDemoAlert();}}>O nás</a>
              <a href="#" onClick={(e)=>{e.preventDefault(); showDemoAlert();}}>Jak to funguje</a>
              <a href="#" onClick={(e)=>{e.preventDefault(); showDemoAlert();}}>Blog</a>
              <a href="#" onClick={(e)=>{e.preventDefault(); showDemoAlert();}}>FAQ</a>
              <a aria-label="Search" href="#" onClick={(e)=>{e.preventDefault(); showDemoAlert();}} style={{paddingLeft:10}}><FaSearch /></a>
            </nav>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="header-main-row">
          <a href="#hero" onClick={(e)=>{e.preventDefault(); scrollToSection('hero');}} className="logo">
            <img src="/images/logo.png" alt="Fergo Logo" className="logo-img" />
          </a>

          <nav className="nav">
            <a href="#jobs" onClick={(e)=>{e.preventDefault(); scrollToSection('jobs');}}>
              FÉR<br/>PRÁCE
            </a>
            <a href="#companies" onClick={(e)=>{e.preventDefault(); scrollToSection('companies');}}>
              FIRMY
            </a>
            <a href="#" onClick={(e)=>{e.preventDefault(); showDemoAlert();}}>PROJEKTY</a>
            <a href="#" onClick={(e)=>{e.preventDefault(); showDemoAlert();}}>BLOG</a>
          </nav>

          <div className="auth-buttons">
            <button className="btn-link" onClick={onOpenLogin}>Přihlášení</button>
            <button className="btn-primary" onClick={onOpenRegister}>Registrace</button>
          </div>
        </div>
      </div>
    </header>
  );
}