import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { remediosService } from "../services";
import type { CreateRemedioDto } from "../types";
import { Loading } from "../components/Loading";

export function RemedioForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [remedio, setRemedio] = useState<any>(null);
  const [form, setForm] = useState<CreateRemedioDto>({
    nome_comercial: "",
    nome_generico: "",
    principio_ativo: "",
    dosagem_padrao: "",
    laboratorio: "",
    tipo: "",
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const isEdit = !!id;

  useEffect(() => {
    carregarRemedio();
  }, [id]);

  async function carregarRemedio() {
    if (!id) return;
    setLoading(true);
    try {
      const response = await remediosService.buscar(Number(id));
      setRemedio(response.data);
      setForm({
        nome_comercial: response.data.nome_comercial,
        nome_generico: response.data.nome_generico,
        principio_ativo: response.data.principio_ativo,
        dosagem_padrao: response.data.dosagem_padrao,
        laboratorio: response.data.laboratorio || "",
        tipo: response.data.tipo || "",
      });
    } catch (err: any) {
      setError(err.response?.data?.message || "Erro ao carregar remédio");
    } finally {
      setLoading(false);
    }
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>,
    campo: keyof CreateRemedioDto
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
      if (isEdit && remedio) {
        await remediosService.atualizar(remedio.id, form);
        setSuccess("Remédio atualizado com sucesso!");
      } else {
        await remediosService.criar(form);
        setSuccess("Remédio cadastrado com sucesso!");
      }
      setTimeout(() => navigate("/remedios"), 800);
    } catch (err: any) {
      setError(err.response?.data?.message || "Erro ao salvar remédio");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <Loading />;

  return (
    <div className="page">
      <div className="page-header">
        <h1>{isEdit ? "Editar Remédio" : "Novo Remédio"}</h1>
        <Link to="/remedios" className="btn btn-outline">Voltar</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form className="card" onSubmit={salvar}>
        <div className="form-group">
          <label>Nome Comercial</label>
          <input
            type="text"
            name="nome_comercial"
            value={form.nome_comercial}
            onChange={(e) => handleChange(e, "nome_comercial")}
            required
            placeholder="Ex: Dipirona"
          />
        </div>

        <div className="form-group">
          <label>Nome Genérico</label>
          <input
            type="text"
            name="nome_generico"
            value={form.nome_generico}
            onChange={(e) => handleChange(e, "nome_generico")}
            required
            placeholder="Ex: Dipirona sódica"
          />
        </div>

        <div className="form-group">
          <label>Princípio Ativo</label>
          <input
            type="text"
            name="principio_ativo"
            value={form.principio_ativo}
            onChange={(e) => handleChange(e, "principio_ativo")}
            required
            placeholder="Ex: Dipirona sódica"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Dosagem Padrão</label>
            <input
              type="text"
              name="dosagem_padrao"
              value={form.dosagem_padrao}
              onChange={(e) => handleChange(e, "dosagem_padrao")}
              required
              placeholder="Ex: 500mg"
            />
          </div>
          <div className="form-group">
            <label>Tipo</label>
            <input
              type="text"
              name="tipo"
              value={form.tipo}
              onChange={(e) => handleChange(e, "tipo")}
              placeholder="Ex: comprimido"
            />
          </div>
        </div>

        <div className="form-group">
          <label>Laboratório</label>
          <input
            type="text"
            name="laboratorio"
            value={form.laboratorio}
            onChange={(e) => handleChange(e, "laboratorio")}
            placeholder="Ex: EMS"
          />
        </div>

        <div className="form-actions">
          <Link to="/remedios" className="btn btn-outline">Cancelar</Link>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Salvando..." : "Salvar"}
          </button>
        </div>
      </form>
    </div>
  );
}
