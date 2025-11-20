# GeoMatrix - Sistema de Inteligência Geográfica

Sistema para gerenciamento de dados geográficos com interface moderna.

## Tecnologias

**Backend:** NestJS + Prisma + PostgreSQL  
**Frontend:** React + TypeScript + Tailwind CSS

## Como Rodar

### Pré-requisitos
- Node.js 18+
- PostgreSQL
- npm

### 1. Instalar PostgreSQL
Baixe e instale: https://www.postgresql.org/download/windows/  
**Importante:** Anote a senha do usuário `postgres` durante a instalação.

### 2. Configurar Banco de Dados

#### 2.1. Acessar PostgreSQL
```bash
psql -U postgres -h localhost
```

#### 2.2. Criar banco de dados
```sql
CREATE DATABASE geo_wiki;
\q
```

### 3. Configurar Backend

#### 3.1. Instalar dependências
```bash
cd backend
npm install
```

#### 3.2. Criar arquivo .env
Crie o arquivo `.env` na pasta `backend`:

```env
DATABASE_URL="postgresql://postgres:<<SUA_SENHA>>@localhost:5432/geo_wiki?schema=public"
```

**Substitua `<<SUA_SENHA>>` pela senha do PostgreSQL que você definiu na instalação.**

#### 3.3. Configurar banco e iniciar
```bash
npm run db:reset
# Digite 'y' para confirmar

npm run start:dev
```

### 4. Configurar Frontend

```bash
cd frontend
npm install
npm run dev
```

### 5. Acessar

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3000

## Comandos Úteis

```bash
# Backend
npm run start:dev    # Iniciar servidor
npm run db:reset     # Resetar banco de dados
npm run db:studio    # Interface visual do banco

# Frontend  
npm run dev          # Iniciar desenvolvimento
npm run build        # Build para produção
```

## Problemas Comuns

**Erro de PowerShell (Windows):**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

**Porta em uso:**
- Backend: Altere PORT no `.env`
- Frontend: Vite usa próxima porta disponível automaticamente

**PostgreSQL não conecta:**
- Verifique se o serviço PostgreSQL está rodando
- Confirme a senha no arquivo `.env`
- Teste a conexão: `psql -U postgres -h localhost`