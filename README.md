# ARANDU — Front

Vite + React + TypeScript.

## Subir apenas o frontend

```bash
cd front
npm ci
cp .env.example .env
npm run dev
```

- App: http://localhost:5173
- Proxy `/api` → `http://127.0.0.1:8000` (requer back rodando)

## Segurança npm

- Versões fixas em `package.json`
- Use `npm ci` (não `npm install` em produção)
- Execute `npm run audit` periodicamente
