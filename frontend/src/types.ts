export interface Paciente {
  id: number;
  nome: string;
  cpf: string;
  data_nascimento: string;
  telefone?: string;
  convenio?: string;
  endereco?: string;
  criado_em?: string;
  atualizado_em?: string;
}

export interface Doenca {
  id: number;
  codigo_cid: string;
  nome: string;
  categoria?: string;
  descricao?: string;
}

export interface Remedio {
  id: number;
  nome_comercial: string;
  nome_generico: string;
  principio_ativo: string;
  dosagem_padrao: string;
  laboratorio?: string;
  tipo?: string;
}

export interface ItemRemedio {
  remedio_id: number;
  dosagem?: string;
  duracao?: string;
  via_administracao?: string;
  instrucoes?: string;
}

export interface Prescricao {
  id: number;
  paciente_id: number;
  doenca_id: number;
  medico_responsavel?: string;
  observacoes?: string;
  data_prescricao?: string;
  paciente?: Paciente;
  doenca?: Doenca;
  remedios?: Array<ItemRemedio & { remedio?: Remedio }>;
}

export interface CreatePacienteDto {
  nome: string;
  cpf: string;
  data_nascimento: string;
  telefone?: string;
  convenio?: string;
  endereco?: string;
}

export interface CreateDoencaDto {
  codigo_cid: string;
  nome: string;
  categoria?: string;
  descricao?: string;
}

export interface CreateRemedioDto {
  nome_comercial: string;
  nome_generico: string;
  principio_ativo: string;
  dosagem_padrao: string;
  laboratorio?: string;
  tipo?: string;
}

export interface CreatePrescricaoDto {
  paciente_id: number;
  doenca_id: number;
  medico_responsavel?: string;
  observacoes?: string;
  remedios?: ItemRemedio[];
}
