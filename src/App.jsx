import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Praias from "./pages/Praias";
import PontosTuristicos from "./pages/PontosTuristicos";
import { Historia } from "./pages/Historia";
import "./index.css";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/praias" element={<Praias />} />
          <Route path="/pontos-turisticos" element={<PontosTuristicos />} />
          <Route path="/historia" element={<Historia />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}