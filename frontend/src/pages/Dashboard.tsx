import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { pacientesService, doencasService, remediosService, prescricoesService } from "../services";
import type { Prescricao } from "../types";
import { Loading } from "../components/Loading";

export function Dashboard() {
  const [stats, setStats] = useState({
    pacientes: 0,
    doencas: 0,
    remedios: 0,
    prescricoes: 0,
  });
  const [recentPrescricoes, setRecentPrescricoes] = useState<Prescricao[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    carregar();
  }, []);

  async function carregar() {
    try {
      const [p, d, r, pres] = await Promise.all([
        pacientesService.listar(),
        doencasService.listar(),
        remediosService.listar(),
        prescricoesService.listar(),
      ]);
      setStats({
        pacientes: p.data.length,
        doencas: d.data.length,
        remedios: r.data.length,
        prescricoes: pres.data.length,
      });
      setRecentPrescricoes(pres.data.slice(0, 5));
    } catch (err: any) {
      setError(err.response?.data?.message || "Erro ao carregar dados");
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <Loading />;

  return (
    <div className="page">
      <div className="page-header">
        <h1>Dashboard Hospitalar</h1>
        <p>Bem-vindo ao Sistema de Gestão Hospitalar</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👤</div>
          <div className="stat-value">{stats.pacientes}</div>
          <div className="stat-label">Pacientes Cadastrados</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🩺</div>
          <div className="stat-value">{stats.doencas}</div>
          <div className="stat-label">Doenças (CID-10)</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💊</div>
          <div className="stat-value">{stats.remedios}</div>
          <div className="stat-label">Remédios Cadastrados</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-value">{stats.prescricoes}</div>
          <div className="stat-label">Prescrições Registradas</div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h2>Prescrições Recentes</h2>
          {recentPrescricoes.length === 0 ? (
            <p>Nenhuma prescrição cadastrada.</p>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Paciente</th>
                  <th>Doença</th>
                  <th>Médico</th>
                  <th>Data</th>
                </tr>
              </thead>
              <tbody>
                {recentPrescricoes.map((p) => (
                  <tr key={p.id}>
                    <td>{p.paciente?.nome || "N/A"}</td>
                    <td>{p.doenca?.nome || "N/A"}</td>
                    <td>{p.medico_responsavel || "—"}</td>
                    <td>{new Date(p.data_prescricao || Date.now()).toLocaleDateString("pt-BR")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <div className="card-actions">
            <Link to="/prescricoes" className="btn btn-primary">Ver todas as prescrições</Link>
          </div>
        </div>

        <div className="card">
          <h2>Ações Rápidas</h2>
          <div className="actions-grid">
            <Link to="/pacientes/novo" className="btn btn-outline">➕ Novo Paciente</Link>
            <Link to="/doencas/novo" className="btn btn-outline">🩺 Nova Doença</Link>
            <Link to="/remedios/novo" className="btn btn-outline">💊 Novo Remédio</Link>
            <Link to="/prescricoes/novo" className="btn btn-primary">📋 Nova Prescrição</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
