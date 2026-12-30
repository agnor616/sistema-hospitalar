import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { pacientesService } from "../services";
import type { CreatePacienteDto, Paciente } from "../types";
import { Loading } from "../components/Loading";

export function PacienteForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [paciente, setPaciente] = useState<Paciente | null>(null);
  const [form, setForm] = useState<CreatePacienteDto>({
    nome: "",
    cpf: "",
    data_nascimento: "",
    telefone: "",
    convenio: "",
    endereco: "",
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const isEdit = !!id;

  useEffect(() => {
    carregarPaciente();
  }, [id]);

  async function carregarPaciente() {
    if (!id) return;
    setLoading(true);
    try {
      const response = await pacientesService.buscar(Number(id));
      setPaciente(response.data);
      setForm({
        nome: response.data.nome,
        cpf: response.data.cpf,
        data_nascimento: response.data.data_nascimento.split("T")[0],
        telefone: response.data.telefone || "",
        convenio: response.data.convenio || "",
        endereco: response.data.endereco || "",
      });
    } catch (err: any) {
      setError(err.response?.data?.message || "Erro ao carregar paciente");
    } finally {
      setLoading(false);
    }
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>,
    campo: keyof CreatePacienteDto
  ) {
    setForm({ ...form, [campo]: e.target.value });
    setError(null);
  }

  async function salvar(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(null);
    try {
      if (isEdit && paciente) {
        await pacientesService.atualizar(paciente.id, form);
        setSuccess("Paciente atualizado com sucesso!");
      } else {
        await pacientesService.criar(form);
        setSuccess("Paciente cadastrado com sucesso!");
      }
      setTimeout(() => navigate("/pacientes"), 800);
    } catch (err: any) {
      setError(err.response?.data?.message || "Erro ao salvar paciente");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <Loading />;

  return (
    <div className="page">
      <div className="page-header">
        <h1>{isEdit ? "Editar Paciente" : "Novo Paciente"}</h1>
        <Link to="/pacientes" className="btn btn-outline">Voltar</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form className="card" onSubmit={salvar}>
        <div className="form-group">
          <label>Nome Completo</label>
          <input
            type="text"
            name="nome"
            value={form.nome}
            onChange={(e) => handleChange(e, "nome")}
            required
            placeholder="Nome completo do paciente"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>CPF</label>
            <input
              type="text"
              name="cpf"
              value={form.cpf}
              onChange={(e) => handleChange(e, "cpf")}
              required
              maxLength={14}
              placeholder="000.000.000-00"
            />
          </div>
          <div className="form-group">
            <label>Data de Nascimento</label>
            <input
              type="date"
              name="data_nascimento"
              value={form.data_nascimento}
              onChange={(e) => handleChange(e, "data_nascimento")}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Convênio</label>
            <input
              type="text"
              name="convenio"
              value={form.convenio}
              onChange={(e) => handleChange(e, "convenio")}
              placeholder="Nome do convênio"
            />
          </div>
          <div className="form-group">
            <label>Telefone</label>
            <input
              type="text"
              name="telefone"
              value={form.telefone}
              onChange={(e) => handleChange(e, "telefone")}
              placeholder="(11) 99999-9999"
            />
          </div>
        </div>

        <div className="form-group">
          <label>Endereço</label>
          <input
            type="text"
            name="endereco"
            value={form.endereco}
            onChange={(e) => handleChange(e, "endereco")}
            placeholder="Endereço completo"
          />
        </div>

        <div className="form-actions">
          <Link to="/pacientes" className="btn btn-outline">Cancelar</Link>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Salvando..." : "Salvar"}
          </button>
        </div>
      </form>
    </div>
  );
}
