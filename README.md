# Café - Sistemas & Softwares — Portfolio

Site público do portfólio de **Café - Sistemas & Softwares**. Uma vitrine
editorial de projetos do GitHub com estética **Warm Coffee Brutalism**, movimento
com intenção e temas claro/escuro.

[Repositório do painel de administração](https://github.com/sAlly-19/portfolio-admin)

![Portfolio em tema claro](docs/screenshots/public-light.png)

## O que faz

- Hero com parallax de scroll e tipografia cinética.
- Grelha de projetos com entrada escalonada e cartões táteis.
- Modal com transição de elemento partilhado (`layoutId`) e carrossel de imagens.
- Tema claro e escuro com persistência e respeito pela preferência do sistema.
- Controlo de movimento: liga/desliga animações sem perder o estado da interface.
- Leitura pública do Firestore, com modo demo quando não há configuração.
- Estados de carregamento, vazio e erro com ação de repetição.
- Metadados Open Graph/Twitter, favicon próprio e página `robots.txt`.

## Stack

- React 18 + TypeScript + Vite
- Tailwind CSS
- Motion (`motion/react`)
- Firebase Firestore (leitura)
- Vitest

## Começar

Requisitos: Node.js 20 ou superior e npm.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

O site fica em `http://localhost:5173`.

### Variáveis de ambiente

Copia `.env.example` para `.env.local` e preenche com a configuração web do
projeto Firebase (Firebase Console → Project settings → Your apps → Web app).

| Variável | Obrigatória | Descrição |
|---|---|---|
| `VITE_FIREBASE_API_KEY` | Sim, para produção | Chave web pública do Firebase |
| `VITE_FIREBASE_AUTH_DOMAIN` | Sim, para produção | Domínio de autenticação |
| `VITE_FIREBASE_PROJECT_ID` | Sim, para produção | ID do projeto |
| `VITE_FIREBASE_STORAGE_BUCKET` | Sim, para produção | Bucket de armazenamento |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Sim, para produção | Sender ID |
| `VITE_FIREBASE_APP_ID` | Sim, para produção | App ID |

Sem a configuração completa, a app entra em **modo demo** e apresenta projetos de
exemplo. Para forçar o modo demo com Firebase configurado (por exemplo, para
capturas de ecrã), define `VITE_DEMO_MODE=true` apenas no ambiente local. Nenhum
valor de `.env.local` é versionado.

## Scripts

```bash
npm run dev      # servidor de desenvolvimento
npm run build    # typecheck + build de produção
npm run preview  # pré-visualizar o build
npm test         # preferência de movimento, logger e erros
```

## Estrutura

```text
src/
  components/      UI, cartões, modal, carrossel, estados
  hooks/           leitura de projetos com loading/erro/retry
  lib/             Firebase, Firestore, tema, logger, erros
  motion/          provider, cursor, cortina, marquee, testes
  types.ts         modelo de Project
public/            favicon, robots.txt, imagem social
docs/screenshots/  capturas reais da interface
```

## Firestore

Coleção `projects`. Cada documento segue o modelo em `src/types.ts`:

```text
repoFullName, name, description, githubDescription, topics[], language,
stars, homepage, repoUrl, defaultBranch, images[], featured, order,
createdAt, updatedAt
```

As regras vivem no repositório do admin (`firestore.rules`): leitura pública e
escrita apenas pela conta Google verificada do administrador. A app pública
ordena os destaques primeiro e depois por `order`, sem precisar de índice
composto.

## Deploy

O deploy é feito a partir deste repositório, para o site Firebase
`portfolio-cafe-ss`.

Na primeira publicação, cria o site de Hosting uma única vez (se ainda não
existir):

```bash
npx firebase-tools hosting:sites:create portfolio-cafe-ss
```

Depois, neste repositório:

```bash
npm ci
npm run build
npx firebase-tools login
npx firebase-tools deploy --only hosting
```

O ficheiro `firebase.json` já define o site, reescritas para SPA, cache de assets
e cabeçalhos de segurança. O URL previsto é
`https://portfolio-cafe-ss.web.app`.

## Acessibilidade e movimento

- Navegação por teclado no modal, com focus trap e restauro de foco.
- `prefers-reduced-motion` respeitado no CSS e nos componentes Motion.
- Alvos de interação com pelo menos 44px nas ações principais.
- Contraste e foco visível em ambos os temas.
- Nenhum emoji, `alert()`, `confirm()` ou `prompt()` na interface.

## Capturas

| Claro | Escuro |
|---|---|
| ![Tema claro](docs/screenshots/public-light.png) | ![Tema escuro](docs/screenshots/public-dark.png) |

| Grelha de projetos | Modal |
|---|---|
| ![Grelha de projetos](docs/screenshots/public-grid.png) | ![Modal de projeto](docs/screenshots/public-modal.png) |

| Mobile |
|---|
| ![Vista mobile](docs/screenshots/public-mobile.png) |

As capturas são da interface real, em modo demo, para não expor dados privados.

## Diagnóstico

O logger central está em `src/lib/logger.ts`. Regista operações relevantes sem
segredos, tokens ou emails, e permite gerar um relatório JSON sanitizado a partir
da consola (`generateDiagnosticReport()`).

---

**Café - Sistemas & Softwares**
