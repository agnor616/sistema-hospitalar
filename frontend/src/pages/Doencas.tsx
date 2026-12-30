import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Loading } from "../components/Loading";
import { doencasService } from "../services";
import type { Doenca } from "../types";

export function Doencas() {
  const [doencas, setDoencas] = useState<Doenca[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    carregarDoencas();
  }, []);

  async function carregarDoencas() {
    try {
      const response = await doencasService.listar();
      setDoencas(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Erro ao carregar doenças");
    } finally {
      setLoading(false);
    }
  }

  async function removerDoenca(id: number) {
    if (!window.confirm("Tem certeza que deseja remover esta doença?")) return;
    try {
      await doencasService.remover(id);
      setDoencas(doencas.filter((d) => d.id !== id));
    } catch (err: any) {
      setError(err.response?.data?.message || "Erro ao remover doença");
    }
  }

  if (loading) return <Loading />;

  return (
    <div className="page">
      <div className="page-header">
        <h1>Doenças (CID-10)</h1>
        <Link to="/doencas/novo" className="btn btn-primary">+ Nova Doença</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Código CID</th>
              <th>Nome</th>
              <th>Categoria</th>
              <th>Descrição</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {doencas.length === 0 ? (
              <tr>
                <td colSpan="5">Nenhuma doença cadastrada.</td>
              </tr>
            ) : (
              doencas.map((d) => (
                <tr key={d.id}>
                  <td><strong>{d.codigo_cid}</strong></td>
                  <td>{d.nome}</td>
                  <td>{d.categoria || "—"}</td>
                  <td>{d.descricao || "—"}</td>
                  <td className="actions">
                    <Link to={`/doencas/${d.id}/editar`} className="btn btn-sm btn-outline">Editar</Link>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={(e) => {
                        e.stopPropagation();
                        removerDoenca(d.id);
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

import { Loading } from "../components/Loading";
