import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Loading } from "../components/Loading";
import { remediosService } from "../services";
import type { Remedio } from "../types";

export function Remedios() {
  const [remedios, setRemedios] = useState<Remedio[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    carregarRemedios();
  }, []);

  async function carregarRemedios() {
    try {
      const response = await remediosService.listar();
      setRemedios(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Erro ao carregar remédios");
    } finally {
      setLoading(false);
    }
  }

  async function removerRemedio(id: number) {
    if (!window.confirm("Tem certeza que deseja remover este remédio?")) return;
    try {
      await remediosService.remover(id);
      setRemedios(remedios.filter((r) => r.id !== id));
    } catch (err: any) {
      setError(err.response?.data?.message || "Erro ao remover remédio");
    }
  }

  if (loading) return <Loading />;

  return (
    <div className="page">
      <div className="page-header">
        <h1>Remédios</h1>
        <Link to="/remedios/novo" className="btn btn-primary">+ Novo Remédio</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Nome Comercial</th>
              <th>Nome Genérico</th>
              <th>Princípio Ativo</th>
              <th>Dosagem Padrão</th>
              <th>Laboratório</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {remedios.length === 0 ? (
              <tr>
                <td colSpan="6">Nenhum remédio cadastrado.</td>
              </tr>
            ) : (
              remedios.map((r) => (
                <tr key={r.id}>
                  <td>{r.nome_comercial}</td>
                  <td>{r.nome_generico}</td>
                  <td>{r.principio_ativo}</td>
                  <td>{r.dosagem_padrao}</td>
                  <td>{r.laboratorio || "—"}</td>
                  <td className="actions">
                    <Link to={`/remedios/${r.id}/editar`} className="btn btn-sm btn-outline">Editar</Link>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={(e) => {
                        e.stopPropagation();
                        removerRemedio(r.id);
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
