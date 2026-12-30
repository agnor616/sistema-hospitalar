import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  pacientesService,
  doencasService,
  prescricoesService,
} from "../services";
import type { Paciente } from "../types";

export function Pacientes() {
  const [pacientes, setPacientes] = useState<Paciente[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pacienteSelecionado, setPacienteSelecionado] = useState<Paciente | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    carregarPacientes();
  }, []);

  async function carregarPacientes() {
    try {
      const response = await pacientesService.listar();
      setPacientes(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Erro ao carregar pacientes");
    } finally {
      setLoading(false);
    }
  }

  async function removerPaciente(id: number) {
    if (!window.confirm("Tem certeza que deseja remover este paciente?")) return;
    try {
      await pacientesService.remover(id);
      setPacientes(pacientes.filter((p) => p.id !== id));
      if (pacienteSelecionado?.id === id) setPacienteSelecionado(null);
    } catch (err: any) {
      setError(err.response?.data?.message || "Erro ao remover paciente");
    }
  }

  if (loading) return <Loading />;

  return (
    <div className="page">
      <div className="page-header">
        <h1>Pacientes</h1>
        <Link to="/pacientes/novo" className="btn btn-primary">+ Novo Paciente</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>CPF</th>
              <th>Data Nascimento</th>
              <th>Convênio</th>
              <th>Telefone</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {pacientes.length === 0 ? (
              <tr>
                <td colSpan="6">Nenhum paciente cadastrado.</td>
              </tr>
            ) : (
              pacientes.map((p) => (
                <tr key={p.id} onClick={() => setPacienteSelecionado(p)}>
                  <td>{p.nome}</td>
                  <td>{p.cpf}</td>
                  <td>{new Date(p.data_nascimento).toLocaleDateString("pt-BR")}</td>
                  <td>{p.convenio || "—"}</td>
                  <td>{p.telefone || "—"}</td>
                  <td className="actions">
                    <Link to={`/pacientes/${p.id}/editar`} className="btn btn-sm btn-outline">Editar</Link>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={(e) => {
                        e.stopPropagation();
                        removerPaciente(p.id);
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

      {pacienteSelecionado && (
        <div className="card">
          <h2>Detalhes do Paciente</h2>
          <p><strong>Nome:</strong> {pacienteSelecionado.nome}</p>
          <p><strong>CPF:</strong> {pacienteSelecionado.cpf}</p>
          <p><strong>Data Nascimento:</strong> {new Date(pacienteSelecionado.data_nascimento).toLocaleDateString("pt-BR")}</p>
          <p><strong>Convênio:</strong> {pacienteSelecionado.convenio || "—"}</p>
          <p><strong>Telefone:</strong> {pacienteSelecionado.telefone || "—"}</p>
          <p><strong>Endereço:</strong> {pacienteSelecionado.endereco || "—"}</p>
          <div className="card-actions">
            <Link to={`/pacientes/${pacienteSelecionado.id}/editar`} className="btn btn-outline">Editar Cadastro</Link>
            <Link to={`/prescricoes/novo?paciente=${pacienteSelecionado.id}`} className="btn btn-primary">+ Nova Prescrição</Link>
            <button className="btn btn-sm btn-danger" onClick={() => removerPaciente(pacienteSelecionado.id!)}>Remover Paciente</button>
            <button className="btn btn-outline" onClick={() => setPacienteSelecionado(null)}>Fechar</button>
          </div>
        </div>
      )}
    </div>
  );
}
