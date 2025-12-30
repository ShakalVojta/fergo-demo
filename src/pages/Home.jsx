import HeroSection from "../components/home/HeroSection";
import IntroSection from "../components/home/IntroSection";
import JobsPreview from "../components/home/JobsPreview";
import JoinSection from "../components/home/JoinSection";
import CompaniesPreview from "../components/home/CompaniesPreview";
import BlogPreview from "../components/home/BlogPreview";

export default function Home() {
  return (
    <>
      <div id="hero">
        <HeroSection />
      </div>
      <div id="intro">
        <IntroSection />
      </div>
      <div id="jobs">
        <JobsPreview />
      </div>
      <div id="join">
        <JoinSection
          onOpenRegisterUser={() => alert("⚠️ DEMO VERZE\n\nRegistrace uživatele není v demo verzi dostupná.\nKontaktujte vývojáře pro aktivaci.")}
          onOpenRegisterCompany={() => alert("⚠️ DEMO VERZE\n\nRegistrace firmy není v demo verzi dostupná.\nKontaktujte vývojáře pro aktivaci.")}
        />
      </div>
      <div id="companies">
        <CompaniesPreview />
      </div>
      <div id="blog">
        <BlogPreview />
      </div>
    </>
  );
}