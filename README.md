# Sistema Hospitalar — Cadastro de Pacientes, Doenças e Remédios

Sistema web completo para gestão hospitalar: cadastro de pacientes, doenças (CID-10), catálogo de remédios e prescrições médicas, com banco de dados centralizado e interface acessível pelo navegador.

Repositório: https://github.com/agnor616/sistema-hospitalar

> 🎓 **Revisionamento de projeto acadêmico:** este trabalho é uma versão revisada e expandida de um sistema desenvolvido durante a faculdade para atendimento hospitalar. A estrutura original (cadastro de pacientes, doenças e remédios) foi mantida e reescrita com arquitetura moderna: backend em **Nest.js + TypeScript**, frontend em **React + TypeScript** e banco de dados **SQLite**. Ideal para pequenos hospitais, clínicas ou postos de saúde que precisam de um sistema leve, sem custo de licença e que roda em qualquer computador da rede.

## O que o sistema faz

### Pacientes
- Cadastrar, editar, buscar e remover pacientes
- Armazena: nome, CPF (único), data de nascimento, telefone, convênio, endereço
- Visualiza prescrições vinculadas a cada paciente

### Doenças (CID-10)
- Cadastro de doenças com código CID-10 (ex: E11 - Diabetes tipo 2)
- Nome, categoria e descrição
- Usado como referência nas prescrições

### Remédios
- Catálogo de medicamentos com nome comercial, genérico, princípio ativo, dosagem padrão, laboratório e tipo
- Usado como referência nas prescrições

### Prescrições (Receitas Médicas)
- Vincula um paciente a uma doença e um ou mais remédios
- Registra médico responsável, dosagem, duração, via de administração e instruções
- Histórico de prescrições por paciente

## Arquitetura

| Camada | Tecnologia | Porta |
|--------|-----------|-------|
| Backend API | Nest.js + TypeScript | 3001 |
| Frontend Web | React + TypeScript + Vite | 5173 |
| Banco de Dados | SQLite (arquivo único) | — |

- **Backend:** expõe REST API com validação de dados (`class-validator`) e ORM (`TypeORM`)
- **Frontend:** interface responsível, acessível de qualquer navegador na rede
- **Banco:** arquivo `hospital.db`, sem necessidade de instalar servidor de banco separado

## Como instalar e rodar

### Opção 1: Script rápido (recomendado)

```bash
# Clone o repositório
git clone https://github.com/agnor616/sistema-hospitalar.git
cd sistema-hospitalar

# Dê permissão e execute
chmod +x start-all.sh
./start-all.sh
```

O script instala dependências, inicia o backend e o frontend automaticamente.

### Opção 2: Passo a passo

**Backend:**
```bash
cd backend
npm install
npm run start:dev   # ou npm run build && npm start
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

Acesse:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

## Estrutura do projeto

```
sistema-hospitalar/
├── backend/
│   ├── src/
│   │   ├── entities/          # Entidades TypeORM (Paciente, Doenca, Remedio, Prescricao, PrescricaoRemedio)
│   │   ├── modules/           # Módulos Nest.js (paciente, doenca, remedio, prescricao)
│   │   ├── database/          # Configuração SQLite + TypeORM
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/        # Nav, Loading
│   │   ├── pages/             # Dashboard, Pacientes, Doencas, Remedios, Prescricoes, formulários
│   │   ├── services.ts        # Chamadas à API
│   │   ├── types.ts           # Interfaces TypeScript
│   │   ├── App.tsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.ts
├── start-all.sh               # Inicia backend + frontend
├── stop-all.sh                # Para os servidores
├── README.md
└── .gitignore
```

## Endpoints da API

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/` | Status da API |
| GET/POST | `/pacientes` | Listar / criar pacientes |
| GET/PATCH/DELETE | `/pacientes/:id` | Detalhar / editar / remover paciente |
| GET/POST | `/doencas` | Listar / criar doenças |
| GET/PATCH/DELETE | `/doencas/:id` | Detalhar / editar / remover doença |
| GET/POST | `/remedios` | Listar / criar remédios |
| GET/PATCH/DELETE | `/remedios/:id` | Detalhar / editar / remover remédio |
| GET/POST | `/prescricoes` | Listar / criar prescrições |
| GET | `/prescricoes/paciente/:id` | Prescrições de um paciente |
| GET/DELETE | `/prescricoes/:id` | Detalhar / remover prescrição |

## Banco de dados

O banco é um único arquivo SQLite (`backend/hospital.db`), criado automaticamente na primeira execução. Não requer instalação de servidor de banco de dados separado.

## Tecnologias utilizadas

- **Nest.js** — framework back-end estruturado em TypeScript
- **TypeORM** — mapeamento objeto-relacional
- **SQLite** — banco de dados leve em arquivo único
- **React** — interface front-end
- **TypeScript** — tipagem estática em todo o projeto
- **Vite** — bundler e servidor de desenvolvimento rápido
- **React Router** — navegação entre páginas
- **Axios** — cliente HTTP para chamadas à API

---

> Sistema de apoio à gestão hospitalar. Não substitui prontuário médico eletrônico certificado nem responsabilidade profissional do equipe de saúde.
