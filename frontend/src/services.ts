import API from "./api";
import type {
  Paciente,
  CreatePacienteDto,
  Doenca,
  CreateDoencaDto,
  Remedio,
  CreateRemedioDto,
  Prescricao,
  CreatePrescricaoDto,
} from "./types";

// Pacientes
export const pacientesService = {
  listar: () => API.get<Paciente[]>("/pacientes"),
  buscar: (id: number) => API.get<Paciente>(`/pacientes/${id}`),
  criar: (dados: CreatePacienteDto) => API.post<Paciente>("/pacientes", dados),
  atualizar: (id: number, dados: Partial<CreatePacienteDto>) =>
    API.patch<Paciente>(`/pacientes/${id}`, dados),
  remover: (id: number) => API.delete(`/pacientes/${id}`),
};

// Doenças
export const doencasService = {
  listar: () => API.get<Doenca[]>("/doencas"),
  buscar: (id: number) => API.get<Doenca>(`/doencas/${id}`),
  criar: (dados: CreateDoencaDto) => API.post<Doenca>("/doencas", dados),
  atualizar: (id: number, dados: Partial<CreateDoencaDto>) =>
    API.patch<Doenca>(`/doencas/${id}`, dados),
  remover: (id: number) => API.delete(`/doencas/${id}`),
};

// Remédios
export const remediosService = {
  listar: () => API.get<Remedio[]>("/remedios"),
  buscar: (id: number) => API.get<Remedio>(`/remedios/${id}`),
  criar: (dados: CreateRemedioDto) => API.post<Remedio>("/remedios", dados),
  atualizar: (id: number, dados: Partial<CreateRemedioDto>) =>
    API.patch<Remedio>(`/remedios/${id}`, dados),
  remover: (id: number) => API.delete(`/remedios/${id}`),
};

// Prescrições
export const prescricoesService = {
  listar: () => API.get<Prescricao[]>("/prescricoes"),
  buscar: (id: number) => API.get<Prescricao>(`/prescricoes/${id}`),
  buscarPorPaciente: (pacienteId: number) =>
    API.get<Prescricao[]>(`/prescricoes/paciente/${pacienteId}`),
  criar: (dados: CreatePrescricaoDto) => API.post<Prescricao>("/prescricoes", dados),
  remover: (id: number) => API.delete(`/prescricoes/${id}`),
};
