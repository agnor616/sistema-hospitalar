import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { doencasService } from "../services";
import type { CreateDoencaDto } from "../types";
import { Loading } from "../components/Loading";

export function DoencaForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [doenca, setDoenca] = useState<any>(null);
  const [form, setForm] = useState<CreateDoencaDto>({
    codigo_cid: "",
    nome: "",
    categoria: "",
    descricao: "",
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const isEdit = !!id;

  useEffect(() => {
    carregarDoenca();
  }, [id]);

  async function carregarDoenca() {
    if (!id) return;
    setLoading(true);
    try {
      const response = await doencasService.buscar(Number(id));
      setDoenca(response.data);
      setForm({
        codigo_cid: response.data.codigo_cid,
        nome: response.data.nome,
        categoria: response.data.categoria || "",
        descricao: response.data.descricao || "",
      });
    } catch (err: any) {
      setError(err.response?.data?.message || "Erro ao carregar doença");
    } finally {
      setLoading(false);
    }
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    campo: keyof CreateDoencaDto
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
      if (isEdit && doenca) {
        await doencasService.atualizar(doenca.id, form);
        setSuccess("Doença atualizada com sucesso!");
      } else {
        await doencasService.criar(form);
        setSuccess("Doença cadastrada com sucesso!");
      }
      setTimeout(() => navigate("/doencas"), 800);
    } catch (err: any) {
      setError(err.response?.data?.message || "Erro ao salvar doença");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <Loading />;

  return (
    <div className="page">
      <div className="page-header">
        <h1>{isEdit ? "Editar Doença" : "Nova Doença"}</h1>
        <Link to="/doencas" className="btn btn-outline">Voltar</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form className="card" onSubmit={salvar}>
        <div className="form-group">
          <label>Código CID-10</label>
          <input
            type="text"
            name="codigo_cid"
            value={form.codigo_cid}
            onChange={(e) => handleChange(e, "codigo_cid")}
            required
            maxLength={10}
            placeholder="Ex: E11"
          />
        </div>

        <div className="form-group">
          <label>Nome da Doença</label>
          <input
            type="text"
            name="nome"
            value={form.nome}
            onChange={(e) => handleChange(e, "nome")}
            required
            placeholder="Ex: Diabetes mellitus tipo 2"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Categoria</label>
            <input
              type="text"
              name="categoria"
              value={form.categoria}
              onChange={(e) => handleChange(e, "categoria")}
              placeholder="Ex: Endócrina"
            />
          </div>
        </div>

        <div className="form-group">
          <label>Descrição</label>
          <textarea
            name="descricao"
            value={form.descricao}
            onChange={(e) => handleChange(e, "descricao")}
            rows={3}
            placeholder="Descrição detalhada da doença"
          />
        </div>

        <div className="form-actions">
          <Link to="/doencas" className="btn btn-outline">Cancelar</Link>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Salvando..." : "Salvar"}
          </button>
        </div>
      </form>
    </div>
  );
}
