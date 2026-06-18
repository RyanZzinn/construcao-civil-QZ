import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import Quiz from "../pages/Quiz/Quiz";
import BancoDados from "../pages/BancoDados/BancoDados";
import Estatisticas from "../pages/Estatisticas/Estatisticas";
import Configuracoes from "../pages/Configuracoes/Configuracoes";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/banco-dados" element={<BancoDados />} />
        <Route path="/estatisticas" element={<Estatisticas />} />
        <Route path="/configuracoes" element={<Configuracoes />} />
      </Routes>
    </BrowserRouter>
  );
}