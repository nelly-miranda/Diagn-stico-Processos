// ============================================================
// BLOCOS DE PERGUNTAS — DIAGNÓSTICO TRAEVO
// score: 0 = crítico | 1 = em desenvolvimento | 2 = adequado | 3 = avançado
// weight: peso do bloco no score geral (soma = 100)
// type: 'single' | 'multi' | 'text'
// ============================================================

export const BLOCOS = [
  // ─────────────────────────────────────────────────────────
  // BLOCO 0 — IDENTIFICAÇÃO (sem score, só contexto)
  // ─────────────────────────────────────────────────────────
  {
    id: 'b0',
    titulo: 'Quem estamos entrevistando?',
    descricao: 'Essas informações moldam a linguagem e o foco do diagnóstico.',
    peso: 0,
    perguntas: [
      {
        id: 'b0_cargo',
        texto: 'Qual o cargo do entrevistado?',
        tipo: 'single',
        score: false,
        opcoes: [
          { label: 'Sócio / Dono',           value: 'socio' },
          { label: 'Diretor',                 value: 'diretor' },
          { label: 'Gerente / Coordenador',   value: 'gerente' },
          { label: 'Analista / Operacional',  value: 'analista' },
          { label: 'Múltiplos participantes', value: 'multiplos' },
        ],
      },
      {
        id: 'b0_participantes',
        texto: 'Se múltiplos, quem participou? (nomes, cargos e departamentos)',
        tipo: 'text',
        score: false,
        placeholder: 'Ex: João Silva – Gerente Comercial, Ana Lima – Coord. Atendimento',
        condicional: { campo: 'b0_cargo', valor: 'multiplos' },
      },
      {
        id: 'b0_departamento',
        texto: 'Qual departamento será foco do diagnóstico?',
        tipo: 'multi',
        score: false,
        opcoes: [
          { label: 'Comercial / Vendas',          value: 'vendas' },
          { label: 'Atendimento / CS',             value: 'atendimento' },
          { label: 'Operações / Produção',         value: 'operacoes' },
          { label: 'Marketing',                    value: 'marketing' },
          { label: 'Administrativo / Financeiro',  value: 'financeiro' },
          { label: 'TI / Tecnologia',              value: 'ti' },
          { label: 'Múltiplos departamentos',      value: 'multiplos_dep' },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────
  // BLOCO 1 — PERFIL DO NEGÓCIO (peso 10)
  // ─────────────────────────────────────────────────────────
  {
    id: 'b1',
    titulo: 'Perfil do Negócio',
    descricao: 'Entendendo o contexto da empresa.',
    peso: 10,
    perguntas: [
      {
        id: 'b1_segmento',
        texto: 'Qual o segmento da empresa?',
        tipo: 'single',
        score: false,
        opcoes: [
          { label: 'Serviços B2B',           value: 'b2b' },
          { label: 'Serviços B2C',           value: 'b2c' },
          { label: 'Indústria / Manufatura', value: 'industria' },
          { label: 'Varejo / Comércio',      value: 'varejo' },
          { label: 'Setor Público / Conselho', value: 'publico' },
          { label: 'Educação / Saúde',       value: 'saude_edu' },
          { label: 'Outro',                  value: 'outro' },
        ],
      },
      {
        id: 'b1_porte',
        texto: 'Qual o porte da empresa?',
        tipo: 'single',
        score: true,
        opcoes: [
          { label: 'Microempresa (até 9 pessoas)',  value: 'micro',  pontos: 1 },
          { label: 'Pequena (10 a 49)',             value: 'pequena', pontos: 2 },
          { label: 'Média (50 a 249)',              value: 'media',   pontos: 3 },
          { label: 'Grande (250+)',                 value: 'grande',  pontos: 3 },
        ],
      },
      {
        id: 'b1_bitrix',
        texto: 'A empresa já usa o Bitrix24?',
        tipo: 'single',
        score: true,
        opcoes: [
          { label: 'Sim, usa ativamente',         value: 'usa_ativo',    pontos: 3 },
          { label: 'Sim, mas subutiliza',         value: 'usa_pouco',    pontos: 2 },
          { label: 'Não usa, mas conhece',        value: 'conhece',      pontos: 1 },
          { label: 'Nunca ouviu falar',           value: 'nao_conhece',  pontos: 0 },
        ],
      },
      {
        id: 'b1_usuarios',
        texto: 'Quantas pessoas usariam a solução?',
        tipo: 'single',
        score: true,
        opcoes: [
          { label: 'Até 5 pessoas',   value: 'ate5',    pontos: 1 },
          { label: '6 a 20 pessoas',  value: '6a20',    pontos: 2 },
          { label: '21 a 50 pessoas', value: '21a50',   pontos: 3 },
          { label: '51 a 100',        value: '51a100',  pontos: 3 },
          { label: 'Mais de 100',     value: '100mais', pontos: 3 },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────
  // BLOCO 2 — DONO DO PROCESSO (peso 20 — BPM CBOK governança)
  // ─────────────────────────────────────────────────────────
  {
    id: 'b2',
    titulo: 'Governança e Dono do Processo',
    descricao: 'Todo processo precisa de um dono. Sem dono, é terra de ninguém. (BPM CBOK 4.0)',
    peso: 20,
    perguntas: [
      {
        id: 'b2_dono',
        texto: 'Existe alguém responsável pelo processo de ponta a ponta?',
        tipo: 'single',
        score: true,
        opcoes: [
          { label: 'Sim — pessoa definida com autoridade formal',  value: 'sim_formal',   pontos: 3 },
          { label: 'Sim — mas é informal, sem autoridade definida', value: 'sim_informal', pontos: 2 },
          { label: 'Dividido entre departamentos sem clareza',      value: 'dividido',     pontos: 1 },
          { label: 'Não existe responsável claro',                  value: 'nao',          pontos: 0 },
        ],
      },
      {
        id: 'b2_conhecimento',
        texto: 'Esse responsável domina o processo de ponta a ponta?',
        tipo: 'single',
        score: true,
        opcoes: [
          { label: 'Sim, domina completamente',      value: 'domina',       pontos: 3 },
          { label: 'Conhece parcialmente',           value: 'parcial',      pontos: 2 },
          { label: 'Conhece só a sua parte',         value: 'somente_sua',  pontos: 1 },
          { label: 'Não sabe responder',             value: 'nao_sabe',     pontos: 0 },
        ],
      },
      {
        id: 'b2_beneficio',
        texto: 'O processo gera benefício percebido e medido pela organização? (BPM CBOK — atributos)',
        tipo: 'single',
        score: true,
        opcoes: [
          { label: 'Sim — medido com indicadores e metas',     value: 'medido',       pontos: 3 },
          { label: 'Sim — percebido, mas sem métricas',        value: 'percebido',    pontos: 2 },
          { label: 'Acredita que sim, mas sem certeza',        value: 'incerto',      pontos: 1 },
          { label: 'Não sabe dizer',                           value: 'nao_sabe',     pontos: 0 },
        ],
      },
      {
        id: 'b2_processos_primarios',
        texto: 'Quais processos primários (BPM CBOK) estão envolvidos no escopo?',
        tipo: 'multi',
        score: false,
        opcoes: [
          { label: 'Geração de demanda / Marketing',     value: 'marketing' },
          { label: 'Qualificação e vendas',              value: 'vendas' },
          { label: 'Entrega do produto / serviço',       value: 'entrega' },
          { label: 'Atendimento e suporte ao cliente',   value: 'atendimento' },
          { label: 'Faturamento e cobrança',             value: 'faturamento' },
          { label: 'Processos de suporte (RH, TI, Fin.)', value: 'suporte' },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────
  // BLOCO 3 — VISÃO LÓGICA × VISÃO FÍSICA (peso 25)
  // Baseado na Figura 2.2 do BPM CBOK 4.0
  // ─────────────────────────────────────────────────────────
  {
    id: 'b3',
    titulo: 'Visão Lógica × Visão Física do Processo',
    descricao: 'O "o que acontece" versus "como e quem faz" — Figura 2.2, BPM CBOK 4.0.',
    peso: 25,
    subsecoes: [
      { id: 'logica', titulo: '📐 Visão Lógica — O processo como deveria ser' },
      { id: 'fisica', titulo: '⚙️ Visão Física — O processo como acontece de fato' },
    ],
    perguntas: [
      // VISÃO LÓGICA
      {
        id: 'b3_documentacao',
        texto: 'O processo está documentado de alguma forma?',
        tipo: 'single',
        score: true,
        subsecao: 'logica',
        opcoes: [
          { label: 'Sim — mapeado formalmente (BPMN, fluxo, diagrama)',  value: 'bpmn',       pontos: 3 },
          { label: 'Sim — procedimento escrito / manual / SOP',          value: 'escrito',     pontos: 2 },
          { label: 'Parcialmente — algumas etapas documentadas',         value: 'parcial',     pontos: 1 },
          { label: 'Não — está só na cabeça das pessoas',                value: 'cabeca',      pontos: 0 },
        ],
      },
      {
        id: 'b3_fluxo',
        texto: 'Existe um fluxo de etapas definido e seguido de forma consistente?',
        tipo: 'single',
        score: true,
        subsecao: 'logica',
        opcoes: [
          { label: 'Sim — todos seguem o mesmo fluxo',             value: 'todos',    pontos: 3 },
          { label: 'Existe, mas cada um adapta do seu jeito',      value: 'adaptado', pontos: 1 },
          { label: 'Existe no papel, mas não na prática',          value: 'papel',    pontos: 1 },
          { label: 'Não existe fluxo definido',                    value: 'nao',      pontos: 0 },
        ],
      },
      // VISÃO FÍSICA
      {
        id: 'b3_responsaveis',
        texto: 'As atividades estão atribuídas a pessoas ou papéis específicos?',
        tipo: 'single',
        score: true,
        subsecao: 'fisica',
        opcoes: [
          { label: 'Sim — cada etapa tem responsável claro e definido', value: 'claro',     pontos: 3 },
          { label: 'Parcialmente atribuído',                            value: 'parcial',   pontos: 2 },
          { label: 'Depende de quem está disponível',                   value: 'disponivel', pontos: 1 },
          { label: 'Não está definido',                                 value: 'nao',       pontos: 0 },
        ],
      },
      {
        id: 'b3_decomposicao',
        texto: 'As tarefas dentro de cada atividade estão decompostas e detalhadas?',
        dica: 'Ex: "Prospectar" → ligar → registrar → enviar proposta → fazer follow-up',
        tipo: 'single',
        score: true,
        subsecao: 'fisica',
        opcoes: [
          { label: 'Sim — tarefas detalhadas, conhecidas por todos',  value: 'detalhado', pontos: 3 },
          { label: 'Parcialmente',                                     value: 'parcial',   pontos: 2 },
          { label: 'Não — cada um decide como executar',              value: 'individual', pontos: 1 },
          { label: 'Nunca pensaram nisso',                            value: 'nunca',     pontos: 0 },
        ],
      },
      {
        id: 'b3_visao_gestao',
        texto: 'A gestão quer ou tem visão do processo como um todo?',
        tipo: 'single',
        score: true,
        subsecao: 'fisica',
        opcoes: [
          { label: 'Sim — é uma demanda clara e prioritária',      value: 'sim_prio',   pontos: 3 },
          { label: 'Gostariam, mas nunca tiveram',                 value: 'gostariam',  pontos: 2 },
          { label: 'Não é prioridade no momento',                  value: 'nao_prio',   pontos: 1 },
          { label: 'Não sabem o que seria isso',                   value: 'nao_sabe',   pontos: 0 },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────
  // BLOCO 4 — ACOMPANHAMENTO DE ATIVIDADES (peso 15)
  // ─────────────────────────────────────────────────────────
  {
    id: 'b4',
    titulo: 'Acompanhamento de Atividades e Tarefas',
    descricao: 'Como a empresa monitora o que está acontecendo.',
    peso: 15,
    perguntas: [
      {
        id: 'b4_metodo',
        texto: 'Como as atividades e tarefas são acompanhadas hoje?',
        tipo: 'single',
        score: true,
        opcoes: [
          { label: 'Sistema / CRM com registros e histórico',     value: 'sistema',   pontos: 3 },
          { label: 'Planilha compartilhada',                      value: 'planilha',  pontos: 2 },
          { label: 'Reuniões periódicas',                         value: 'reunioes',  pontos: 1 },
          { label: 'Cada um acompanha do seu jeito',              value: 'individual', pontos: 1 },
          { label: 'Não são acompanhadas formalmente',            value: 'nao',       pontos: 0 },
        ],
      },
      {
        id: 'b4_indicadores',
        texto: 'Existem indicadores de desempenho do processo?',
        tipo: 'single',
        score: true,
        opcoes: [
          { label: 'Sim — com metas definidas e monitoramento regular', value: 'sim_metas',  pontos: 3 },
          { label: 'Sim — mas sem metas ou monitoramento consistente',  value: 'sim_sem',    pontos: 2 },
          { label: 'Raramente olham para números',                      value: 'raro',       pontos: 1 },
          { label: 'Não existem indicadores',                           value: 'nao',        pontos: 0 },
        ],
      },
      {
        id: 'b4_visibilidade',
        texto: 'Os gestores têm visibilidade em tempo real do status das atividades?',
        tipo: 'single',
        score: true,
        opcoes: [
          { label: 'Sim — dashboard ou painel acessível a qualquer momento', value: 'sim',      pontos: 3 },
          { label: 'Parcialmente — consulta por demanda',                    value: 'parcial',  pontos: 2 },
          { label: 'Só em reuniões / relatórios periódicos',                value: 'reunioes', pontos: 1 },
          { label: 'Não há visibilidade organizada',                        value: 'nao',      pontos: 0 },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────
  // BLOCO 5 — COMUNICAÇÃO INTERNA E EXTERNA (peso 10)
  // ─────────────────────────────────────────────────────────
  {
    id: 'b5',
    titulo: 'Comunicação Interna e Externa',
    descricao: 'Como a informação flui dentro da equipe e com clientes.',
    peso: 10,
    perguntas: [
      {
        id: 'b5_interna',
        texto: 'Como a equipe se comunica sobre o processo internamente?',
        tipo: 'single',
        score: true,
        opcoes: [
          { label: 'Sistema centralizado com histórico (CRM, ERP, plataforma)', value: 'sistema',  pontos: 3 },
          { label: 'E-mail com registro',                                        value: 'email',    pontos: 2 },
          { label: 'WhatsApp / grupos informais',                                value: 'whatsapp', pontos: 1 },
          { label: 'Reuniões / verbal, sem registro',                            value: 'verbal',   pontos: 1 },
          { label: 'Combinação caótica sem padrão',                             value: 'caotico',  pontos: 0 },
        ],
      },
      {
        id: 'b5_externa',
        texto: 'Como se comunicam com clientes ou parceiros externos?',
        tipo: 'single',
        score: true,
        opcoes: [
          { label: 'Canal oficial único e rastreável',               value: 'oficial',   pontos: 3 },
          { label: 'Múltiplos canais com alguma centralização',      value: 'multiplo',  pontos: 2 },
          { label: 'Depende do vendedor / atendente (cada um faz)', value: 'individual', pontos: 1 },
          { label: 'Sem padrão definido',                           value: 'sem_padrao', pontos: 0 },
        ],
      },
      {
        id: 'b5_perda',
        texto: 'Há perda de informação entre etapas, pessoas ou turnos?',
        tipo: 'single',
        score: true,
        opcoes: [
          { label: 'Raramente — o fluxo é sólido',                  value: 'raro',     pontos: 3 },
          { label: 'Às vezes — mas conseguimos controlar',          value: 'as_vezes',  pontos: 2 },
          { label: 'Frequentemente — é um problema conhecido',      value: 'frequente', pontos: 1 },
          { label: 'É um caos reconhecido internamente',            value: 'caos',      pontos: 0 },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────
  // BLOCO 6 — ACESSO À INFORMAÇÃO (peso 10)
  // ─────────────────────────────────────────────────────────
  {
    id: 'b6',
    titulo: 'Acesso à Informação do Processo',
    descricao: 'As pessoas certas têm a informação certa na hora certa?',
    peso: 10,
    perguntas: [
      {
        id: 'b6_acesso',
        texto: 'As pessoas que executam o processo têm acesso às informações que precisam?',
        tipo: 'single',
        score: true,
        opcoes: [
          { label: 'Sim — tudo acessível no momento certo',                  value: 'sim',       pontos: 3 },
          { label: 'Parcialmente — alguns têm mais acesso que outros',       value: 'parcial',   pontos: 2 },
          { label: 'Precisam perguntar para colegas ou gestores',            value: 'perguntam', pontos: 1 },
          { label: 'A informação é fragmentada e difícil de encontrar',      value: 'fragmentada', pontos: 0 },
        ],
      },
      {
        id: 'b6_concentracao',
        texto: 'Onde está concentrado o conhecimento do processo?',
        tipo: 'single',
        score: true,
        opcoes: [
          { label: 'Documentado e acessível a todos',              value: 'documentado',  pontos: 3 },
          { label: 'Em sistema, mas só alguns sabem usar',         value: 'sistema',      pontos: 2 },
          { label: 'Na cabeça de 1 ou 2 pessoas-chave',           value: 'cabeca',       pontos: 1 },
          { label: 'Disperso, sem ponto de concentração',          value: 'disperso',     pontos: 0 },
        ],
      },
      {
        id: 'b6_onboarding',
        texto: 'Quando um novo colaborador entra, como aprende o processo?',
        tipo: 'single',
        score: true,
        opcoes: [
          { label: 'Há um processo de onboarding documentado e estruturado', value: 'estruturado', pontos: 3 },
          { label: 'Aprende com os colegas mais experientes',                 value: 'colegas',     pontos: 2 },
          { label: 'Vai aprendendo errando e na prática',                     value: 'pratica',     pontos: 1 },
          { label: 'Não há processo — cada gestão resolve diferente',         value: 'nao',         pontos: 0 },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────
  // BLOCO 7 — PRONTIDÃO PARA IA (peso 10)
  // ─────────────────────────────────────────────────────────
  {
    id: 'b7',
    titulo: 'Prontidão para Inteligência Artificial',
    descricao: 'A IA amplifica o que funciona. Sem processo estruturado, amplifica o caos.',
    peso: 10,
    perguntas: [
      {
        id: 'b7_estrutura',
        texto: 'O processo está estruturado o suficiente para receber automação ou IA?',
        tipo: 'single',
        score: true,
        opcoes: [
          { label: 'Sim — mapeado, operando de forma previsível e repetível', value: 'pronto',     pontos: 3 },
          { label: 'Parcialmente — algumas etapas sim, outras não',           value: 'parcial',    pontos: 2 },
          { label: 'Não — precisa ser organizado antes',                      value: 'nao_ainda',  pontos: 1 },
          { label: 'Não sabe avaliar',                                        value: 'nao_sabe',   pontos: 0 },
        ],
      },
      {
        id: 'b7_interesse',
        texto: 'Há interesse real em usar IA no processo?',
        tipo: 'single',
        score: true,
        opcoes: [
          { label: 'Sim — já discutiram internamente e é uma demanda',     value: 'sim_demanda',  pontos: 3 },
          { label: 'Sim — mas sem saber como ou onde aplicar',             value: 'sim_sem_saber', pontos: 2 },
          { label: 'É curiosidade, mas não é prioridade agora',            value: 'curiosidade',  pontos: 1 },
          { label: 'Não é uma demanda no momento',                         value: 'nao',          pontos: 0 },
        ],
      },
      {
        id: 'b7_onde',
        texto: 'Onde a IA faria mais sentido para vocês?',
        tipo: 'multi',
        score: false,
        opcoes: [
          { label: 'Qualificação de novas oportunidades (leads)',         value: 'qualificacao' },
          { label: 'Atendimento ao cliente / pós-venda',                 value: 'atendimento' },
          { label: 'Copiloto interno para a equipe',                     value: 'copiloto' },
          { label: 'Triagem e roteamento de demandas',                   value: 'triagem' },
          { label: 'Geração de relatórios e análises automáticas',       value: 'relatorios' },
          { label: 'IA interna de conhecimento (base de documentos)',    value: 'conhecimento' },
          { label: 'Não sabe ainda',                                     value: 'nao_sabe' },
        ],
      },
    ],
  },
]

// ─────────────────────────────────────────────────────────
// FUNÇÃO DE CÁLCULO DE SCORE
// ─────────────────────────────────────────────────────────
export function calcularScore(respostas) {
  const scoresPorBloco = {}
  let scoreGeral = 0
  let pesoTotal = 0

  for (const bloco of BLOCOS) {
    if (bloco.peso === 0) continue

    let pontosBloco = 0
    let maxPontosBloco = 0

    for (const pergunta of bloco.perguntas) {
      if (!pergunta.score) continue

      const resposta = respostas[pergunta.id]
      const maxPergunta = Math.max(...pergunta.opcoes.map(o => o.pontos ?? 0))
      maxPontosBloco += maxPergunta

      if (resposta) {
        if (Array.isArray(resposta)) {
          // multi: não tem score direto neste momento
        } else {
          const opcao = pergunta.opcoes.find(o => o.value === resposta)
          if (opcao) pontosBloco += (opcao.pontos ?? 0)
        }
      }
    }

    const scoreBloco = maxPontosBloco > 0
      ? Math.round((pontosBloco / maxPontosBloco) * 100)
      : 0

    scoresPorBloco[bloco.id] = {
      titulo: bloco.titulo,
      score: scoreBloco,
      peso: bloco.peso,
    }

    scoreGeral += scoreBloco * bloco.peso
    pesoTotal += bloco.peso
  }

  const scoreFinal = pesoTotal > 0 ? Math.round(scoreGeral / pesoTotal) : 0

  return { scoreGeral: scoreFinal, scoresPorBloco }
}

// ─────────────────────────────────────────────────────────
// FUNÇÃO DE DIAGNÓSTICO TEXTUAL
// ─────────────────────────────────────────────────────────
export function gerarDiagnostico(scoreGeral, scoresPorBloco, respostas) {
  let nivel, cor, descricao, recomendacoes

  if (scoreGeral >= 75) {
    nivel = 'Alto Potencial'
    cor = 'green'
    descricao = 'A empresa apresenta maturidade de processos elevada e está bem posicionada para uma transformação digital avançada. Os processos primários estão estruturados e há governança estabelecida.'
    recomendacoes = [
      'Implementação de automações complexas e IA desde o início do projeto',
      'Foco em integração omnichannel e dashboards avançados',
      'Roadmap de IA para qualificação de leads e atendimento',
    ]
  } else if (scoreGeral >= 50) {
    nivel = 'Em Desenvolvimento'
    cor = 'yellow'
    descricao = 'A empresa tem bases de processo mas ainda apresenta lacunas importantes de governança, documentação ou rastreabilidade. A transformação digital é viável, mas exige etapa de estruturação antes da automação.'
    recomendacoes = [
      'Mapear e documentar os processos primários antes da implementação',
      'Definir donos de processo e indicadores mínimos de desempenho',
      'Começar com automações básicas e expandir gradualmente',
    ]
  } else if (scoreGeral >= 25) {
    nivel = 'Estruturação Necessária'
    cor = 'orange'
    descricao = 'Os processos são majoritariamente informais ou inexistentes. O ponto de partida é a organização e formalização antes de qualquer tecnologia. A ferramenta sem processo vira bagunça.'
    recomendacoes = [
      'Iniciar pelo mapeamento completo dos processos primários (As-Is)',
      'Definir governança: donos, papéis e responsabilidades',
      'Criar indicadores simples antes de pensar em automação',
    ]
  } else {
    nivel = 'Diagnóstico Crítico'
    cor = 'red'
    descricao = 'A empresa ainda não possui estrutura de processos ou governança. É necessário um trabalho consultivo profundo de organização antes de qualquer implementação tecnológica.'
    recomendacoes = [
      'Consultoria de mapeamento e redesenho de processos (BPMN As-Is)',
      'Trabalho de cultura e gestão de mudança com a liderança',
      'Definição de estrutura mínima antes de propor qualquer ferramenta',
    ]
  }

  // Pontos de destaque por bloco
  const destaques = []
  for (const [id, bloco] of Object.entries(scoresPorBloco)) {
    if (bloco.score < 40) destaques.push({ tipo: 'alerta', bloco: bloco.titulo, score: bloco.score })
    else if (bloco.score >= 75) destaques.push({ tipo: 'forca', bloco: bloco.titulo, score: bloco.score })
  }

  return { nivel, cor, descricao, recomendacoes, destaques }
}
