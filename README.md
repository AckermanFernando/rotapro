# RotaPro — MVP

Sistema web mobile-first para vendedores porta a porta controlarem clientes,
vendas e cobranças, substituindo o caderno de anotações.

**Escopo desta versão (MVP):** login com Google, dashboard inicial e
cadastro/visualização de clientes (com mapa). Vendas, cobranças, produtos e
relatórios já têm os tipos e a arquitetura prontos (`src/types/future-modules.ts`),
mas a interface ainda não foi implementada — veja "Próximos passos".

## Stack

- Vue 3 + `<script setup>` + TypeScript
- Vite
- Pinia (estado)
- Vue Router
- Element Plus (UI)
- Leaflet + OpenStreetMap (mapa e busca de endereço via Nominatim)
- Firebase Authentication (**apenas** o módulo de Auth — usado só para o
  login com Google funcionar sem precisar de um backend próprio)

## Por que Firebase Auth sem ter "backend"?

Implementar OAuth do Google "na mão" exige um servidor para trocar o código
de autorização com segurança. Como o projeto não terá backend próprio, o
Firebase Authentication (client-side) resolve exatamente essa parte —
ele não guarda nenhum dado do negócio (clientes, vendas etc.), só cuida do
login. Todos os dados de clientes ficam salvos localmente no navegador do
vendedor (`localStorage`), via um repositório (`src/services/storage`) feito
para ser trocado por um backend real no futuro sem mexer nas telas.

> Se preferir remover até essa dependência, dá para trocar por qualquer outro
> provedor de OAuth "sem servidor" (ex: Clerk, Auth0 free tier) — a store
> `src/stores/auth.ts` e o serviço `src/services/firebase.ts` concentram toda
> a lógica de autenticação, então a troca fica isolada.

## Configuração

1. Crie um projeto gratuito em https://console.firebase.google.com
2. Ative **Authentication → Sign-in method → Google**
3. Copie as credenciais do app Web para um arquivo `.env` (copie de `.env.example`)
4. Instale as dependências e rode localmente:

```bash
npm install
npm run dev
```

## Build & Deploy (Vercel)

O projeto já inclui `vercel.json` configurado para SPA (rewrites para
`index.html`, necessário pro Vue Router funcionar em rotas diretas).

```bash
npm run build
```

Deploy: conecte o repositório na Vercel (framework "Vite" é detectado
automaticamente) e configure as variáveis `VITE_FIREBASE_*` no painel de
Environment Variables do projeto.

## Estrutura

```
src/
  components/
    layout/    -> cabeçalho, navegação inferior
    map/       -> mapa Leaflet + busca de endereço (Nominatim)
    clients/   -> card de cliente, badge de status
  router/      -> rotas + guarda de autenticação
  services/
    firebase.ts        -> login/logout com Google
    storage/            -> repositório de dados (hoje: localStorage)
  stores/       -> Pinia (auth, clients)
  types/        -> modelos de domínio (client.ts = MVP; future-modules.ts = próximos módulos)
  views/        -> telas (Login, Dashboard, Lista/Form/Detalhe de cliente)
```

### Trocar o armazenamento local por um backend real

Toda a persistência passa por `Repository<T>` (`src/services/storage/types.ts`).
Quando houver uma API/Firestore, crie uma nova classe implementando essa
interface e troque a instância exportada em `src/services/storage/clientRepository.ts`.
Nenhuma store ou tela precisa mudar.

## Próximos passos (fora do MVP, mas já previstos na arquitetura)

- Cadastro de produtos
- Registro de vendas (à vista / fiado, parcelas)
- Tela de cobranças (pendente / pago / atrasado) e cálculo automático de
  `statusPagamento` / `valorEmAberto` do cliente
- Mapa geral com todos os clientes coloridos por status (🟢🟡🔴)
- Relatórios (total vendido, recebido, em aberto)
- Rotas inteligentes, controle de despesas, score de clientes, WhatsApp
  automatizado, IA, gestão de equipes, marketplace de fornecedores
