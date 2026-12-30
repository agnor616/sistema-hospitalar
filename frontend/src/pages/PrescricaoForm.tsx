import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { Loading } from "../components/Loading";
import {
  prescricoesService,
  pacientesService,
  doencasService,
  remediosService,
} from "../services";
import type {
  CreatePrescricaoDto,
  ItemRemedio,
  Paciente,
  Doenca,
  Remedio,
} from "../types";

export function PrescricaoForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [prescricao, setPrescricao] = useState<any>(null);
  const [pacientes, setPacientes] = useState<Paciente[]>([]);
  const [doencas, setDoencas] = useState<Doenca[]>([]);
  const [remedios, setRemedios] = useState<Remedio[]>([]);

  const [form, setForm] = useState<CreatePrescricaoDto>({
    paciente_id: 0,
    doenca_id: 0,
    medico_responsavel: "",
    observacoes: "",
    remedios: [],
  });

  const [itemRemedios, setItemRemedios] = useState<ItemRemedio[]>([]);
  const [novoRemedioId, setNovoRemedioId] = useState<number | null>(null);
  const [novoDosagem, setNovoDosagem] = useState("");
  const [novoDuracao, setNovoDuracao] = useState("");
  const [novoVia, setNovoVia] = useState("");
  const [novoInstrucoes, setNovoInstrucoes] = useState("");

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const isEdit = !!id;

  useEffect(() => {
    carregarDados();
  }, []);

  async function carregarDados() {
    setLoading(true);
    try {
      const [pResp, dResp, rResp] = await Promise.all([
        pacientesService.listar(),
        doencasService.listar(),
        remediosService.listar(),
      ]);
      setPacientes(pResp.data);
      setDoencas(dResp.data);
      setRemedios(rResp.data);

      if (id) {
        const pResp = await prescricoesService.buscar(Number(id));
        setPrescricao(pResp.data);
        setForm({
          paciente_id: pResp.data.paciente_id,
          doenca_id: pResp.data.doenca_id,
          medico_responsavel: pResp.data.medico_responsavel || "",
          observacoes: pResp.data.observacoes || "",
          remedios: [],
        });
        setItemRemedios(
          (pResp.data.remedios || []).map((r) => ({
            remedio_id: r.remedio_id,
            dosagem: r.dosagem,
            duracao: r.duracao,
            via_administracao: r.via_administracao,
            instrucoes: r.instrucoes,
          }))
        );
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Erro ao carregar dados");
    } finally {
      setLoading(false);
    }
  }

  function adicionarRemedioItem() {
    if (!novoRemedioId) return;
    const jaExiste = itemRemedios.some((r) => r.remedio_id === novoRemedioId);
    if (jaExiste) {
      setError("Este remédio já foi adicionado");
      return;
    }
    const novoItem: ItemRemedio = {
      remedio_id: novoRemedioId,
      dosagem: novoDosagem || undefined,
      duracao: novoDuracao || undefined,
      via_administracao: novoVia || undefined,
      instrucoes: novoInstrucoes || undefined,
    };
    setItemRemedios([...itemRemedios, novoItem]);
    setNovoRemedioId(null);
    setNovoDosagem("");
    setNovoDuracao("");
    setNovoVia("");
    setNovoInstrucoes("");
    setError(null);
  }

  function removerRemedioItem(index: number) {
    setItemRemedios(itemRemedios.filter((_, i) => i !== index));
  }

  async function salvar(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(null);

    const dados: CreatePrescricaoDto = {
      ...form,
      remedios: itemRemedios,
    };

    try {
      if (isEdit && prescricao) {
        await prescricoesService.criar(dados);
        setSuccess("Prescrição atualizada com sucesso!");
      } else {
        await prescricoesService.criar(dados);
        setSuccess("Prescrição registrada com sucesso!");
      }
      setTimeout(() => navigate("/prescricoes"), 1500);
    } catch (err: any) {
      setError(err.response?.data?.message || "Erro ao salvar prescrição");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <Loading />;

  return (
    <div className="page">
      <div className="page-header">
        <h1>{isEdit ? "Editar Prescrição" : "Nova Prescrição"}</h1>
        <Link to="/prescricoes" className="btn btn-outline">Voltar</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form className="card" onSubmit={salvar}>
        <div className="form-row">
          <div className="form-group">
            <label>Paciente</label>
            <select
              name="paciente_id"
              value={form.paciente_id}
              onChange={(e) =>
                setForm({ ...form, paciente_id: Number(e.target.value) })
              }
              required
            >
              <option value="">Selecione o paciente</option>
              {pacientes.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nome} - {p.cpf}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Doença (CID-10)</label>
            <select
              name="doenca_id"
              value={form.doenca_id}
              onChange={(e) =>
                setForm({ ...form, doenca_id: Number(e.target.value) })
              }
              required
            >
              <option value="">Selecione a doença</option>
              {doencas.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.codigo_cid} - {d.nome}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Médico Responsável</label>
          <input
            type="text"
            name="medico_responsavel"
            value={form.medico_responsavel}
            onChange={(e) =>
              setForm({ ...form, medico_responsavel: e.target.value })
            }
            placeholder="Nome do médico"
          />
        </div>

        <div className="form-group">
          <label>Observações</label>
          <textarea
            name="observacoes"
            value={form.observacoes}
            onChange={(e) =>
              setForm({ ...form, observacoes: e.target.value })
            }
            rows={3}
            placeholder="Observações clínicas"
          />
        </div>

        <div className="card">
          <h3>Remédios Prescritos</h3>
          <div className="form-row">
            <div className="form-group" style={{ flex: 2 }}>
              <label>Remédio</label>
              <select
                value={novoRemedioId}
                onChange={(e) =>
                  setNovoRemedioId(e.target.value ? Number(e.target.value) : null)
                }
              >
                <option value="">Selecione</option>
                {remedios.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.nome_comercial} ({r.nome_generico})
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Dosagem</label>
              <input
                type="text"
                value={novoDosagem}
                onChange={(e) => setNovoDosagem(e.target.value)}
                placeholder="Ex: 1 comp de 8/8h"
              />
            </div>
            <div className="form-group">
              <label>Duração</label>
              <input
                type="text"
                value={novoDuracao}
                onChange={(e) => setNovoDuracao(e.target.value)}
                placeholder="Ex: 7 dias"
              />
            </div>
            <div className="form-group">
              <button
                type="button"
                className="btn btn-primary"
                onClick={adicionarRemedioItem}
                disabled={!novoRemedioId}
              >
                Adicionar
              </button>
            </div>
          </div>

          {itemRemedios.length > 0 ? (
            <table className="table">
              <thead>
                <tr>
                  <th>Remédio</th>
                  <th>Dosagem</th>
                  <th>Duração</th>
                  <th>Via</th>
                  <th>Instruções</th>
                  <th>Ação</th>
                </tr>
              </thead>
              <tbody>
                {itemRemedios.map((item, i) => {
                  const remedio = remedios.find((r) => r.id === item.remedio_id);
                  return (
                    <tr key={i}>
                      <td>{remedio?.nome_comercial || "—"}</td>
                      <td>{item.dosagem || "—"}</td>
                      <td>{item.duracao || "—"}</td>
                      <td>{item.via_administracao || "—"}</td>
                      <td>{item.instrucoes || "—"}</td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-sm btn-danger"
                          onClick={() => removerRemedioItem(i)}
                        >
                          Remover
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <p className="text-muted">Nenhum remédio adicionado ainda.</p>
          )}
        </div>

        <div className="form-actions">
          <Link to="/prescricoes" className="btn btn-outline">Cancelar</Link>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Salvando..." : "Salvar Prescrição"}
          </button>
        </div>
      </form>
    </div>
  );
}
