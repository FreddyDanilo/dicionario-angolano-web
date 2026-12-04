# Dicionário Angolano (`dicionario-angolano-web`)

Aplicação web open-source do **Dicionário Angolano** - preservando e divulgando o português falado em Angola, expressões culturais, pronúncias em áudio e artigos editoriais.

Construído com **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS 4**, arquitetura **DDD** e **Firestore REST** (zero SDKs pesados no bundle serverless).

### Ecossistema Dicionário Angolano

- **Web (este repositório):** [FreddyDanilo/dicionario-angolano-web](https://github.com/FreddyDanilo/dicionario-angolano-web) - [dicionarioangolano.com](https://dicionarioangolano.com)
- **App Mobile (iOS & Android):** [FreddyDanilo/dicionario-angolano-app](https://github.com/FreddyDanilo/dicionario-angolano-app) - React Native / Expo 100% offline-first

---

## Quick Start (100% Funcional Localmente - Zero Config)

Qualquer pessoa pode clonar e rodar o sistema completo localmente **sem configurar Firebase, Google OAuth ou Google Analytics**:

```bash
git clone https://github.com/FreddyDanilo/dicionario-angolano-web.git
cd dicionario-angolano-web
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

### O que funciona automaticamente no Modo Demo Local

Quando não há credenciais externas configuradas, a aplicação ativa automaticamente o **Modo Demo Local**:

- **Dicionário completo**: 869+ palavras (`assets/database/words.json`), busca instantânea, palavra aleatória, relações, áudios e páginas de detalhes.
- **Blog & Categorias**: artigos e categorias de exemplo servidos pelo Mock Firestore Store (`lib/mocks/firestore-store.ts`).
- **Dashboard Administrativo (`/pt/login` → `/pt/dashboard`)**:
  - Acesse `/pt/login` e escolha qualquer função com **1 clique** (**Super Admin**, **Admin**, **Editor** ou **Autor**).
  - Crie, edite e apague posts, gerencie utilizadores, aprove/descarte sugestões, modere revisões, gerencie newsletter e buscas falhas.
  - Todas as alterações ficam guardadas localmente em `.demo-data.json` (ignorado pelo Git) e podem ser repostas a qualquer momento clicando em **"Repor dados demo"** no topo do painel.
- **Sugestões, Newsletter, GA4 e Recompensas**: todos simulados localmente sem erros ou dependências externas.

> **Segurança:** O Modo Demo é **automaticamente desativado** sempre que credenciais reais do Firebase ou Google OAuth estão presentes (como em produção).

---

## Scripts Disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento (Turbopack) |
| `npm run build` | Gera o build de produção (inclui manifestos e thumbnails) |
| `npm start` | Inicia o servidor de produção após o build |
| `npm test` | Executa toda a suite de testes unitários (Jest) |
| `npm run test:watch` | Executa os testes em modo watch |

---

## Configuração para Produção

Para conectar a sua própria instância do **Firebase (Firestore + Auth)**, **Google OAuth** e **GA4**:

1. Copie `.env.example` para `.env.local` (nunca faça commit de `.env*`):
   ```bash
   cp .env.example .env.local
   ```
2. Gere um `JWT_SECRET` forte (≥ 32 caracteres):
   ```bash
   openssl rand -hex 32
   ```
3. Preencha as variáveis em `.env.local` (local) ou no painel da **Vercel** (*Project Settings → Environment Variables*) em produção:

| Variável | Obrigatória (Prod) | Descrição |
|---|---|---|
| `NEXT_PUBLIC_URL` | Sim | URL pública do site (ex.: `https://dicionarioangolano.com`) |
| `NEXT_PUBLIC_URL_NAKED` | Sim | Domínio sem protocolo |
| `JWT_SECRET` | Sim | Segredo ≥ 32 chars para assinar o cookie de sessão |
| `FIREBASE_PROJECT_ID` | Sim | ID do projeto Firebase |
| `FIREBASE_API_KEY` | Sim | Web API Key do Firebase |
| `FIREBASE_CLIENT_EMAIL` | Sim | E-mail da Service Account |
| `FIREBASE_PRIVATE_KEY` | Sim | Chave privada PEM da Service Account (`\n` escapado) |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | Sim | OAuth Client ID do Google (login do Dashboard) |
| `SUPER_ADMIN_EMAIL` | Sim | E-mail inicial autorizado como `SUPER_ADMIN` |
| `NEXT_PUBLIC_GA` / `NEXT_GA_PROPERTY_ID` / `GA_*` | Opcional | Métricas do Google Analytics 4 |
| `DUDOPOST_*` / `REWARD_BRIDGE_SECRET` | Opcional | Integração de missões com o DudoPost |

---

## Arquitetura do Projeto

```text
app/                # Rotas Next.js App Router (i18n /[lang], API routes, sitemaps, RSS)
assets/             # Base estática do dicionário (words.json) e manifestos
domains/            # Módulos por domínio (DDD)
  ├── admin/        # Dashboard, métricas e componentes administrativos
  ├── blog/         # Artigos, categorias, queries e repositórios
  ├── dictionary/   # Palavras, revisões, buscas falhas e busca
  ├── newsletter/   # Assinantes e fluxo de inscrição/cancelamento
  ├── suggestions/  # Sugestões de novas palavras pela comunidade
  └── users/        # Autenticação, RBAC e gestão de utilizadores
infrastructure/     # Upload otimizado de imagens (sharp) e áudios
lib/                # Clientes REST (Firebase, GA4, Google JWKS), Auth JWT, Rate Limit e Mocks
shared/             # Componentes de UI reutilizáveis e utilitários
```

---

## Contribuir & Segurança

- Leia [CONTRIBUTING.md](CONTRIBUTING.md) para saber como contribuir com código ou novas palavras.
- Encontrou uma vulnerabilidade de segurança? Consulte [SECURITY.md](SECURITY.md).

## Licença

Distribuído sob a licença **MIT**. Veja [LICENSE](LICENSE) para mais informações.
