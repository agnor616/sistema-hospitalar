import { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Loading } from "../components/Loading";
import { prescricoesService, pacientesService, doencasService } from "../services";
import type { Prescricao } from "../types";

export function Prescricoes() {
  const [prescricoes, setPrescricoes] = useState<Prescricao[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchParams] = useSearchParams();
  const pacientePreselect = searchParams.get("paciente");
  const navigate = useNavigate();

  useEffect(() => {
    carregarPrescricoes();
  }, []);

  async function carregarPrescricoes() {
    try {
      const response = await prescricoesService.listar();
      setPrescricoes(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Erro ao carregar prescrições");
    } finally {
      setLoading(false);
    }
  }

  async function removerPrescricao(id: number) {
    if (!window.confirm("Tem certeza que deseja remover esta prescrição?")) return;
    try {
      await prescricoesService.remover(id);
      setPrescricoes(prescricoes.filter((p) => p.id !== id));
    } catch (err: any) {
      setError(err.response?.data?.message || "Erro ao remover prescrição");
    }
  }

  if (loading) return <Loading />;

  return (
    <div className="page">
      <div className="page-header">
        <h1>Prescrições</h1>
        <Link to="/prescricoes/novo" className="btn btn-primary">+ Nova Prescrição</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Paciente</th>
              <th>Doença</th>
              <th>Médico</th>
              <th>Data</th>
              <th>Remédios</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {prescricoes.length === 0 ? (
              <tr>
                <td colSpan="6">Nenhuma prescrição cadastrada.</td>
              </tr>
            ) : (
              prescricoes.map((p) => (
                <tr key={p.id}>
                  <td>{p.paciente?.nome || "N/A"}</td>
                  <td>{p.doenca?.nome || "N/A"}</td>
                  <td>{p.medico_responsavel || "—"}</td>
                  <td>{new Date(p.data_prescricao || Date.now()).toLocaleDateString("pt-BR")}</td>
                  <td>
                    {p.remedios?.length
                      ? p.remedios.map((r) => r.remedio?.nome_comercial).join(", ")
                      : "—"}
                  </td>
                  <td className="actions">
                    <Link to={`/prescricoes/${p.id}/editar`} className="btn btn-sm btn-outline">Editar</Link>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={(e) => {
                        e.stopPropagation();
                        removerPrescricao(p.id);
                      }}
                    >
                      Remover
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
