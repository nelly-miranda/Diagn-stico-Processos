# Como fazer o deploy do Diagnóstico Traevo

## Passo 1 — Supabase

1. Acesse [supabase.com](https://supabase.com) e abra seu projeto
2. Vá em **SQL Editor** e cole o conteúdo do arquivo `supabase-setup.sql`
3. Clique em **Run** — isso cria a tabela e as permissões
4. Vá em **Project Settings > API** e copie:
   - **Project URL** (ex: `https://xyzxyz.supabase.co`)
   - **anon public key** (começa com `eyJ...`)

## Passo 2 — Configurar as variáveis de ambiente

1. Na raiz do projeto, copie o arquivo de exemplo:
   ```
   cp .env.example .env
   ```
2. Edite o `.env` com os dados do passo anterior:
   ```
   VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...sua-key-aqui
   ```

## Passo 3 — Testar localmente (opcional)

```bash
npm install
npm run dev
```
Acesse `http://localhost:5173`

## Passo 4 — Deploy no Vercel

### Opção A: Via GitHub (recomendado)
1. Suba o projeto para um repositório GitHub
2. No [vercel.com](https://vercel.com), clique **New Project**
3. Importe o repositório
4. Em **Environment Variables**, adicione:
   - `VITE_SUPABASE_URL` = sua URL do Supabase
   - `VITE_SUPABASE_ANON_KEY` = sua anon key
5. Clique **Deploy**

### Opção B: Via Vercel CLI
```bash
npm install -g vercel
vercel
# Siga as instruções e adicione as env vars quando solicitado
```

## Passo 5 — Configurar Auth no Supabase

1. Vá em **Authentication > URL Configuration**
2. Em **Site URL**, coloque a URL do seu site no Vercel (ex: `https://diagnostico-traevo.vercel.app`)
3. Em **Redirect URLs**, adicione a mesma URL

## Gerenciamento de usuários

- Qualquer pessoa com o link pode se cadastrar com e-mail e senha
- O e-mail `nelly.miranda@traevo.com.br` tem acesso automático ao **Painel Admin**
- Para ver todos os usuários cadastrados: Supabase > **Authentication > Users**
- Para desativar um usuário: clique no usuário e selecione "Ban user"

## Estrutura de arquivos

```
diagnostico-traevo/
├── src/
│   ├── data/blocos.js          ← EDITE AQUI para alterar perguntas
│   ├── lib/supabase.js         ← Configuração Supabase
│   ├── pages/                  ← Telas da aplicação
│   └── components/PDFExport.jsx ← Lógica do PDF
├── supabase-setup.sql          ← Execute no Supabase uma vez
├── .env.example                ← Copie para .env
└── vercel.json                 ← Configuração de rotas
```

## Para editar perguntas no futuro

Abra `src/data/blocos.js` e edite o array `BLOCOS`.
Cada pergunta tem:
- `texto`: o que aparece na tela
- `opcoes`: as opções clicáveis
- `pontos`: o peso de cada opção no score (0 a 3)
