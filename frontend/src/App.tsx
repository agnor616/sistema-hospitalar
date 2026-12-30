import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Nav } from "./components/Nav";
import { Dashboard } from "./pages/Dashboard";
import { Pacientes } from "./pages/Pacientes";
import { PacienteForm } from "./pages/PacienteForm";
import { Doencas } from "./pages/Doencas";
import { DoencaForm } from "./pages/DoencaForm";
import { Remedios } from "./pages/Remedios";
import { RemedioForm } from "./pages/RemedioForm";
import { Prescricoes } from "./pages/Prescricoes";
import { PrescricaoForm } from "./pages/PrescricaoForm";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Nav />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/pacientes" element={<Pacientes />} />
            <Route path="/pacientes/novo" element={<PacienteForm />} />
            <Route path="/pacientes/:id/editar" element={<PacienteForm />} />
            <Route path="/doencas" element={<Doencas />} />
            <Route path="/doencas/novo" element={<DoencaForm />} />
            <Route path="/doencas/:id/editar" element={<DoencaForm />} />
            <Route path="/remedios" element={<Remedios />} />
            <Route path="/remedios/novo" element={<RemedioForm />} />
            <Route path="/remedios/:id/editar" element={<RemedioForm />} />
            <Route path="/prescricoes" element={<Prescricoes />} />
            <Route path="/prescricoes/novo" element={<PrescricaoForm />} />
            <Route path="/prescricoes/:id/editar" element={<PrescricaoForm />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
