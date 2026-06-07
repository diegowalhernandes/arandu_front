# ARANDU — Front

Interface do **ARANDU** — plataforma brasileira de monitoramento e inteligência territorial hídrica (27 UFs + visão Brasil).

| Ambiente | URL |
|----------|-----|
| **Produção** | https://aranduweb.vercel.app |
| **API (back)** | https://arandu-back.onrender.com |
| **Repo back** | https://github.com/diegowalhernandes/arandu_back |

---

## Sobre o projeto

Dashboard web com mapa interativo, KPIs, gráficos, análise de vulnerabilidade e tabela analítica. Migrado de Dash para **Vite + React + TypeScript**.

### Dados

> Os dados exibidos **ainda são mockados (simulados)**. O back gera valores plausíveis em memória. O **Supabase** (PostgreSQL + PostGIS) já está provisionado em produção com schema criado, mas a API ainda não lê o banco — isso será transparente para o front quando a integração estiver pronta.

---

## Stack

| Tecnologia | Uso |
|------------|-----|
| Vite 5 | Build e dev server |
| React 18 + TypeScript | UI |
| Tailwind CSS | Estilos (tema claro/escuro) |
| react-leaflet | Mapa |
| Recharts | Gráficos |
| TanStack Query | Cache e fetching |
| Axios | Cliente HTTP |

### Componentes

- `Header`, `Sidebar` — layout e filtros territoriais
- `KpiCards` — 6 indicadores
- `MapView` — mapa com camadas
- `Charts` — séries temporais, ranking, volume por bacia
- `Analysis` — vulnerabilidade
- `DataTable` — tabela com busca

---

## Desenvolvimento local

```bash
npm ci
cp .env.example .env
npm run dev
```

- App: http://localhost:5173
- Proxy Vite encaminha `/api` → `http://127.0.0.1:8000` (back deve estar rodando)

### Variáveis (`.env`)

```
VITE_API_URL=http://localhost:8000
```

---

## Produção (Vercel)

| Configuração | Valor |
|--------------|-------|
| Framework | Vite |
| Build | `npm run build` |
| Output | `dist` |

### Conexão com a API

O `vercel.json` faz **proxy** de `/api/*` para o Render:

```
aranduweb.vercel.app/api/*  →  arandu-back.onrender.com/api/*
```

Por isso **não é obrigatório** definir `VITE_API_URL` em produção — o front usa `/api/v1` na mesma origem.

| Opção | Configuração |
|-------|--------------|
| **Recomendado** | `VITE_API_URL` vazio + proxy no `vercel.json` |
| Alternativa | `VITE_API_URL=https://arandu-back.onrender.com` (exige `ARANDU_CORS_ORIGINS` no Render) |

### Cold start

O plano free do Render hiberna após inatividade. A **primeira carga** pode levar 30–60s. O timeout da API está em 90s (`src/api/client.ts`).

---

## Segurança npm

- Versões **fixas** em `package.json`
- Use `npm ci` em produção (não `npm install`)
- Execute `npm run audit` periodicamente

---

## Próximos passos

- [ ] Tela de erro amigável (API offline / cold start)
- [ ] Loading global na primeira carga
- [ ] PWA, favicon e meta tags SEO
- [ ] Testes E2E
- [ ] Domínio customizado
- [ ] Ajustar UI quando dados reais do Supabase chegarem

---

## Estrutura do repositório

```
src/
├── api/client.ts       # Cliente HTTP
├── components/         # UI do dashboard
├── pages/              # DashboardPage
├── context/            # Tema
└── types/              # Tipos TypeScript
vercel.json             # SPA + proxy /api → Render
```

---

ARANDU © 2026
