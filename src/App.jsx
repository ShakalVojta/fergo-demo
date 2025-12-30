import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Header from "./components/layout/Header";
import AuthModal from "./components/auth/AuthModal";
import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import Companies from "./pages/Companies";
import Footer from "./components/layout/Footer";

export default function App() {
  const [authOpen, setAuthOpen] = useState(false);
  const [tab, setTab] = useState("login");

  return (
    <BrowserRouter>
      <Header
        onOpenLogin={() => { setTab("login"); setAuthOpen(true); }}
        onOpenRegister={() => { setTab("register"); setAuthOpen(true); }}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/companies" element={<Companies />} />
      </Routes>

      <Footer />

      <AuthModal isOpen={authOpen} initialTab={tab} onClose={() => setAuthOpen(false)} />
    </BrowserRouter>
  );
}
