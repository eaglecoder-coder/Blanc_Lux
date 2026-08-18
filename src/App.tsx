import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";
import Home from "./pages/Home";
import Hotel from "./pages/Hotel";
import Chambres from "./pages/Chambres";
import ServicesPage from "./pages/ServicesPage";
import Galerie from "./pages/Galerie";
import Beoumi from "./pages/Beoumi";
import Contact from "./pages/Contact";
import Reservation from "./pages/Reservation";
import LegalPage from "./pages/Legal";
import NotFound from "./pages/NotFound";

/** Remonte en haut de page à chaque navigation + gère les ancres (#chambre-…) */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0 });
        }
      });
      return;
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}

function Shell() {
  const location = useLocation();

  return (
    <>
      <ScrollManager />
      <Header />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/hotel" element={<Hotel />} />
            <Route path="/chambres" element={<Chambres />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/galerie" element={<Galerie />} />
            <Route path="/bienvenue-a-beoumi" element={<Beoumi />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/reservation" element={<Reservation />} />
            <Route path="/mentions-legales" element={<LegalPage kind="mentions" />} />
            <Route path="/politique-confidentialite" element={<LegalPage kind="privacy" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer />
      <FloatingActions />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}
