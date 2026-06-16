import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Navbar, Footer, ScrollProgress, BackToTop } from "./components/layout/Chrome";
import IndexPage from "./routes/index";
import PsicopatiaPage from "./routes/psicopatia";
import EsquizofreniaPage from "./routes/esquizofrenia";
import EntrevistaPage from "./routes/entrevista";
import QuestionarioPage from "./routes/questionario";
import ReferenciasPage from "./routes/referencias";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <ScrollProgress />
      <Navbar />
      <main style={{ paddingTop: 0 }}>
        <Routes>
          <Route path="/" element={<IndexPage />} />
          <Route path="/psicopatia" element={<PsicopatiaPage />} />
          <Route path="/esquizofrenia" element={<EsquizofreniaPage />} />
          <Route path="/entrevista" element={<EntrevistaPage />} />
          <Route path="/questionario" element={<QuestionarioPage />} />
          <Route path="/referencias" element={<ReferenciasPage />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
