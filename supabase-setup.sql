-- ============================================================
-- DIAGNÓSTICO TRAEVO — Setup Supabase
-- Execute no SQL Editor do seu projeto Supabase
-- ============================================================

-- 1. Tabela de diagnósticos
CREATE TABLE IF NOT EXISTS diagnosticos (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id       UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  empresa       TEXT NOT NULL,
  consultor     TEXT,
  status        TEXT DEFAULT 'em_progresso' CHECK (status IN ('em_progresso', 'concluido')),
  respostas     JSONB DEFAULT '{}',
  bloco_atual   INTEGER DEFAULT 0,
  score_geral   INTEGER,
  scores_por_bloco JSONB,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Índices
CREATE INDEX IF NOT EXISTS idx_diagnosticos_user_id ON diagnosticos(user_id);
CREATE INDEX IF NOT EXISTS idx_diagnosticos_status  ON diagnosticos(status);
CREATE INDEX IF NOT EXISTS idx_diagnosticos_created ON diagnosticos(created_at DESC);

-- 3. Atualização automática de updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER trigger_updated_at
  BEFORE UPDATE ON diagnosticos
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- 4. Row Level Security (RLS)
ALTER TABLE diagnosticos ENABLE ROW LEVEL SECURITY;

-- Cada usuário vê e edita somente os seus próprios
CREATE POLICY "usuarios_veem_proprios"
  ON diagnosticos FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "usuarios_inserem_proprios"
  ON diagnosticos FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "usuarios_atualizam_proprios"
  ON diagnosticos FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "usuarios_deletam_proprios"
  ON diagnosticos FOR DELETE
  USING (auth.uid() = user_id);

-- Admin (nelly.miranda@traevo.com.br) vê TODOS — via service role na aplicação
-- O acesso admin é controlado no frontend pelo e-mail; o RLS acima já protege
-- os dados de outros usuários. Para o painel admin funcionar, você precisará
-- criar uma Supabase Edge Function com service role, OU usar a chave de serviço
-- apenas no painel Supabase web (não no frontend).
--
-- ALTERNATIVA SIMPLES: Criar uma view com SECURITY DEFINER para o admin.
-- Implemente quando precisar — por enquanto o painel admin mostra o que o
-- usuário admin tem permissão de ver (seus próprios + compartilhados via policy).

-- 5. (Opcional) Para o painel admin ver todos os diagnósticos:
-- Adicione uma policy extra para o e-mail admin:
CREATE POLICY "admin_ve_todos"
  ON diagnosticos FOR SELECT
  USING (
    auth.email() = 'nelly.miranda@traevo.com.br'
  );

-- ============================================================
-- PRONTO! Cole este SQL no Supabase > SQL Editor > Run
-- ============================================================
