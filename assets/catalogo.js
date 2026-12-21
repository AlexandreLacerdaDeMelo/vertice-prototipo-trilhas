/* Catálogo: disciplinas do campus, projetos de extensão e as trilhas de cada um.
   Carregado depois de data.js. As trilhas novas usam um construtor compacto (T / S). */
(function () {
  const D = window.VTX_DATA;

  D.disciplines = [
    { id: 'aed2', code: 'CC-204', name: 'Algoritmos e Estruturas de Dados II', period: '3º período' },
    { id: 'bd', code: 'CC-301', name: 'Banco de Dados I', period: '4º período' },
    { id: 'calc', code: 'MA-101', name: 'Cálculo I', period: '1º período' },
    { id: 'lp', code: 'CC-101', name: 'Lógica de Programação', period: '1º período' },
    { id: 'pweb', code: 'CC-305', name: 'Programação Web', period: '4º período' },
    { id: 'es', code: 'CC-402', name: 'Engenharia de Software', period: '5º período' },
    { id: 'ihc', code: 'CC-406', name: 'Interação Humano-Computador', period: '5º período' },
    { id: 'redes', code: 'CC-403', name: 'Redes de Computadores', period: '5º período' },
    { id: 'so', code: 'CC-302', name: 'Sistemas Operacionais', period: '4º período' },
    { id: 'estat', code: 'MA-210', name: 'Probabilidade e Estatística', period: '3º período' },
  ];
  D.courses.forEach((c) => { c.disciplineId = { aed2: 'aed2', bd1: 'bd', calc1: 'calc' }[c.id]; });

  D.extensions = [
    { id: 'webtech', name: 'WebTech', glyph: 'W', cover: 'petroleo', tagline: 'Desenvolvimento web de verdade, em equipe, para projetos da comunidade.',
      about: 'Projeto de extensão em que alunos constroem software real, como o próprio Vértice. As trilhas preparam cada participante para a frente em que vai atuar: comece pelo Onboarding e siga para a sua área.' },
    { id: 'robotica', name: 'Robótica nas Escolas', glyph: 'R', cover: 'argila', tagline: 'Oficinas de robótica para escolas públicas da região.',
      about: 'Universitários levam oficinas de robótica e programação para turmas do ensino fundamental.' },
    { id: 'inclusao', name: 'Inclusão Digital 60+', glyph: '60', cover: 'musgo', tagline: 'Tecnologia no dia a dia de pessoas idosas.',
      about: 'Voluntários ensinam celular, aplicativos de banco e segurança digital para pessoas com mais de 60 anos.' },
    { id: 'dados', name: 'Dados Abertos na Comunidade', glyph: 'Da', cover: 'ameixa', tagline: 'Dados públicos explicados para associações de bairro.',
      about: 'Análise e visualização de dados abertos para apoiar decisões de associações comunitárias.' },
  ];

  // Contexto das trilhas que já existiam em data.js
  const ctx = {
    'backend-bd': { disciplineId: 'bd' }, calculo: { disciplineId: 'calc' }, 'aed2-biblioteca': { disciplineId: 'aed2' },
    'git-zero': { theme: 'Ferramentas de desenvolvimento' }, foto: { theme: 'Fotografia' }, 'ux-pesquisa': { theme: 'Design de produto' },
    'privada-x': { kind: 'disciplina', disciplineId: 'redes', title: 'Grupo de estudos de Redes (privada)' },
  };
  D.trails.forEach((t) => Object.assign(t, ctx[t.id] || {}));
  D.trails.find((t) => t.id === 'calculo').author.role = 'Monitora da disciplina';

  // ---- Construtores ----
  const LINE = { arquivo: 'Um arquivo com o seu trabalho', link: 'O link do que você publicou', texto: 'Uma resposta escrita', quiz: 'As respostas do quiz' };
  const MAT = (type, title, meta) => ({
    type, title, meta: meta || { texto: 'Leitura · 6 min', video: 'Vídeo por link · YouTube · 15 min', link: 'Link externo', arquivo: 'PDF · 800 KB' }[type],
    body: type === 'texto' ? `Leitura de apoio sobre **${title.toLowerCase()}**.\n\n- Leia com calma e anote dúvidas\n- Compare com o que você já fez no projeto` : undefined,
  });
  function S(id, title, summary, delivery, grading, extra = {}) {
    const doc = `## Objetivo\n${summary}\n\n## O que entregar\n- ${LINE[delivery]}\n${delivery !== 'quiz' ? '- Um parágrafo curto explicando suas decisões\n' : ''}\n## Dicas\n- Comece pelos materiais deste step\n- Entregue pequeno e funcionando; depois melhore`;
    return {
      id, title, summary, delivery, grading, iaPayer: extra.iaPayer || 'criador', doc: extra.doc || doc, criteria: extra.criteria || '',
      deliveryInstructions: extra.di || '', quiz: extra.quiz || [], materials: (extra.m || []).map((m) => MAT(...m)), final: !!extra.final,
    };
  }
  const T = (o) => Object.assign({ owner: false, visibility: 'publica', participants: 24, popularity: 50, createdAt: '2026-11-10', duration: '4 semanas' }, o);
  const Q = (q, options, answer) => ({ q, options, answer });
  const WT = (name, initials) => ({ name, initials, teacherBadge: false, role: 'Mentoria WebTech' });

  const novas = [
    // ---------------- WebTech ----------------
    T({ id: 'wt-onboarding', title: 'Onboarding WebTech', glyph: 'On', cover: 'lima', area: 'Processo', kind: 'extensao', extensionId: 'webtech', order: 0,
      author: WT('Equipe WebTech', 'WT'), participants: 58, popularity: 95, createdAt: '2026-08-01', duration: '1 semana',
      objective: 'Entrar no ritmo do projeto: ferramentas, fluxo de trabalho com specs e o primeiro pull request.',
      finalProject: 'Primeiro pull request aceito no repositório da WebTech',
      steps: [
        S('o1', 'Ambiente e ferramentas', 'Instale Node, Git e Docker e rode o projeto localmente.', 'link', 'manual', { di: 'Envie o link de um gist com a saída do `npm run dev`.', m: [['video', 'Rodando o projeto do zero', 'Vídeo por link · YouTube · 12 min'], ['texto', 'Checklist do ambiente']] }),
        S('o2', 'Spec-Driven Development', 'Entenda por que, na WebTech, a spec muda antes do código.', 'quiz', 'quiz', { quiz: [Q('Uma demanda muda comportamento. O que vem primeiro?', ['O código', 'A spec', 'O deploy', 'O teste manual'], 1), Q('Onde se registra uma decisão não óbvia?', ['Num comentário no código', 'Num ADR em specs/decisions', 'No grupo de mensagens', 'Em lugar nenhum'], 1)], m: [['texto', 'Como ler specs/index.md']] }),
        S('o3', 'Git e revisão de código', 'Branch, commit, pull request e como revisar o trabalho de colegas.', 'texto', 'manual', { m: [['video', 'Fluxo de PR da equipe'], ['link', 'Guia de mensagens de commit']] }),
        S('o4', 'Projeto Final: primeiro PR', 'Escolha uma issue "boa para começar" e abra o seu pull request.', 'link', 'manual', { final: true, di: 'Envie o link do pull request.' }),
      ] }),
    T({ id: 'wt-uxui', title: 'UX/UI na WebTech', glyph: 'Ux', cover: 'ameixa', area: 'Design', kind: 'extensao', extensionId: 'webtech', order: 1,
      author: WT('Ana Beatriz Rocha', 'AR'), participants: 41, popularity: 88, createdAt: '2026-09-02', duration: '6 semanas',
      objective: 'Projetar interfaces com método: pesquisa, fluxos, design system e teste com usuários.',
      finalProject: 'Protótipo navegável de alta fidelidade de uma tela do Vértice, testado com 5 usuários',
      steps: [
        S('ux1', 'Pesquisa e personas', 'Entreviste 3 pessoas e monte personas baseadas em evidência.', 'texto', 'manual', { m: [['video', 'Entrevistas que não induzem respostas'], ['arquivo', 'Roteiro de entrevista.pdf', 'PDF · 240 KB']] }),
        S('ux2', 'Fluxos e wireframes', 'Desenhe o fluxo principal e os wireframes de baixa fidelidade.', 'arquivo', 'manual', { m: [['texto', 'Fluxo de usuário em 5 passos']] }),
        S('ux3', 'Design System Bento', 'Tokens, tipografia, cor e componentes do Vértice.', 'quiz', 'quiz', { quiz: [Q('No Bento, quantas ações primárias por contexto?', ['Nenhuma', 'Uma', 'Duas', 'Quantas quiser'], 1), Q('Qual fonte é usada nos títulos?', ['Inter', 'IBM Plex Mono', 'Libre Baskerville', 'Arial'], 2)], m: [['link', 'Documento do Design System v0.1']] }),
        S('ux4', 'Protótipo de alta fidelidade', 'Monte o protótipo navegável no Figma usando os componentes do Bento.', 'link', 'ia', { criteria: '- Usa os tokens do Bento\n- Fluxo completo navegável\n- Estados de erro e vazio desenhados', m: [['video', 'Protótipo interativo no Figma']] }),
        S('ux5', 'Projeto Final: teste de usabilidade', 'Teste com 5 usuários, registre os achados e entregue o protótipo revisado.', 'arquivo', 'manual', { final: true }),
      ] }),
    T({ id: 'wt-arquitetura', title: 'Arquitetura de Software', glyph: 'Aq', cover: 'petroleo', area: 'Arquitetura', kind: 'extensao', extensionId: 'webtech', order: 2,
      author: WT('Igor Santana', 'IS'), participants: 27, popularity: 74, createdAt: '2026-09-20', duration: '5 semanas',
      objective: 'Pensar antes de codar: atributos de qualidade, diagramas C4, ADRs e camadas.',
      finalProject: 'Documento de arquitetura (C4 + ADRs) de uma funcionalidade nova do Vértice',
      steps: [
        S('aq1', 'Requisitos e atributos de qualidade', 'Liste os atributos que mais importam para a funcionalidade escolhida.', 'texto', 'ia', { criteria: '- Cita ao menos 3 atributos\n- Justifica cada um com um cenário', m: [['texto', 'Atributos de qualidade na prática']] }),
        S('aq2', 'Diagramas C4', 'Desenhe os níveis de contexto, contêiner e componente.', 'arquivo', 'manual', { m: [['video', 'Modelo C4 em 15 minutos'], ['link', 'Notação C4']] }),
        S('aq3', 'Decisões em ADR', 'Registre duas decisões não óbvias no formato ADR.', 'link', 'manual', { m: [['texto', 'Anatomia de um ADR']] }),
        S('aq4', 'Camadas e padrões', 'Separação de responsabilidades, adaptadores e contratos.', 'quiz', 'quiz', { quiz: [Q('Para trocar o provedor de IA sem mexer no resto, usamos…', ['Um adaptador com contrato', 'Mais ifs no código', 'Variáveis globais', 'Copiar e colar'], 0), Q('Onde ficam segredos como chaves de API?', ['No navegador', 'No Vault, só para escrita', 'No README', 'No commit'], 1)] }),
        S('aq5', 'Projeto Final: documento de arquitetura', 'Junte requisitos, diagramas e ADRs num documento revisável.', 'link', 'manual', { final: true }),
      ] }),
    T({ id: 'wt-frontend', title: 'Front-end com React e Next.js', glyph: 'Fe', cover: 'lima', area: 'Front-end', kind: 'extensao', extensionId: 'webtech', order: 3,
      author: WT('Letícia Moreira', 'LM'), participants: 63, popularity: 97, createdAt: '2026-08-15', duration: '8 semanas',
      objective: 'Construir interfaces acessíveis e responsivas com React, Next.js e o Design System do projeto.',
      finalProject: 'Tela completa do Vértice em Next.js, responsiva, acessível e publicada',
      steps: [
        S('fe1', 'HTML e CSS semânticos', 'Marcação com significado e layout com grid e flex.', 'link', 'manual', { m: [['video', 'Grid e flex sem decorar'], ['texto', 'Checklist de acessibilidade básica']] }),
        S('fe2', 'JavaScript moderno', 'Módulos, async/await, desestruturação e imutabilidade.', 'quiz', 'quiz', { quiz: [Q('O que `await` faz?', ['Trava o navegador', 'Espera uma Promise resolver', 'Cria uma thread', 'Nada'], 1), Q('`const` impede…', ['Mudar o conteúdo de um objeto', 'Reatribuir a variável', 'Ler a variável', 'Exportar'], 1)] }),
        S('fe3', 'Componentes React', 'Props, composição e estado local.', 'link', 'ia', { iaPayer: 'participante', criteria: '- Componentes pequenos e reutilizáveis\n- Sem lógica duplicada', m: [['video', 'Pensando em componentes']] }),
        S('fe4', 'Dados, cache e estado', 'Buscar dados com TanStack Query e tratar carregamento e erro.', 'arquivo', 'ia', { criteria: '- Estados de carregando, erro e vazio\n- Cache configurado', m: [['texto', 'Cache no navegador do Vértice']] }),
        S('fe5', 'Projeto Final: tela publicada', 'Entregue uma tela do Vértice funcionando, responsiva e acessível.', 'link', 'manual', { final: true }),
      ] }),
    T({ id: 'wt-backend', title: 'Back-end com Node.js e Supabase', glyph: 'Be', cover: 'musgo', area: 'Back-end', kind: 'extensao', extensionId: 'webtech', order: 4,
      author: WT('Paulo Vieira', 'PV'), participants: 49, popularity: 91, createdAt: '2026-08-20', duration: '7 semanas',
      objective: 'Criar APIs seguras com Next.js, Postgres, RLS e autenticação do Supabase.',
      finalProject: 'API com autenticação, regras de acesso (RLS) e testes automatizados',
      steps: [
        S('be1', 'HTTP e REST', 'Verbos, status e desenho de rotas.', 'quiz', 'quiz', { quiz: [Q('Qual status para "criado com sucesso"?', ['200', '201', '204', '404'], 1), Q('Qual verbo remove um recurso?', ['GET', 'POST', 'DELETE', 'PATCH'], 2)], m: [['video', 'REST sem dogma']] }),
        S('be2', 'Rotas no Next.js', 'Route handlers com validação de entrada.', 'link', 'ia', { criteria: '- Valida a entrada\n- Retorna status corretos', m: [['texto', 'Rotas em src/app/api']] }),
        S('be3', 'Postgres e RLS', 'Tabelas, políticas por linha e testes de acesso.', 'arquivo', 'manual', { m: [['video', 'Row Level Security na prática'], ['arquivo', 'Exemplo de políticas.sql', 'SQL · 6 KB']] }),
        S('be4', 'Autenticação', 'Sessão, tokens e o que nunca vai para o navegador.', 'texto', 'manual'),
        S('be5', 'Projeto Final: API completa', 'Entregue a API com RLS e testes.', 'link', 'manual', { final: true }),
      ] }),
    T({ id: 'wt-devops', title: 'DevOps e Cloud', glyph: 'Do', cover: 'areia', area: 'Infraestrutura', kind: 'extensao', extensionId: 'webtech', order: 5,
      author: WT('Camila Duarte', 'CD'), participants: 22, popularity: 69, createdAt: '2026-10-05', duration: '5 semanas',
      objective: 'Containers, integração contínua e deploy sem susto.',
      finalProject: 'Deploy automatizado com Docker e pipeline de CI',
      steps: [
        S('do1', 'Linux e terminal', 'O mínimo de shell para sobreviver.', 'quiz', 'quiz', { quiz: [Q('Qual comando lista arquivos?', ['cd', 'ls', 'rm', 'cat'], 1)] }),
        S('do2', 'Docker e Compose', 'Empacote a aplicação e o banco.', 'link', 'manual', { m: [['video', 'Docker para quem tem pressa']] }),
        S('do3', 'CI com GitHub Actions', 'Testes e build a cada pull request.', 'link', 'ia', { criteria: '- Roda os testes\n- Falha quando um teste falha' }),
        S('do4', 'Projeto Final: pipeline completo', 'Do push ao ambiente publicado.', 'link', 'manual', { final: true }),
      ] }),
    T({ id: 'wt-dados', title: 'Banco de Dados na WebTech', glyph: 'Bd', cover: 'ameixa', area: 'Dados', kind: 'extensao', extensionId: 'webtech', order: 6,
      author: WT('Paulo Vieira', 'PV'), participants: 19, popularity: 60, createdAt: '2026-10-22', duration: '4 semanas',
      objective: 'Modelar, migrar e consultar dados de um módulo real.', finalProject: 'Modelo e migrações de um módulo do Vértice',
      steps: [
        S('dd1', 'Modelagem', 'Entidades e relacionamentos do módulo.', 'arquivo', 'manual'),
        S('dd2', 'Migrações', 'Versionar o esquema do banco.', 'link', 'manual'),
        S('dd3', 'Consultas e índices', 'Consultas rápidas e índices certos.', 'quiz', 'quiz', { quiz: [Q('Um índice ajuda principalmente em…', ['Escrita', 'Busca por coluna filtrada', 'Backup', 'Login'], 1)] }),
        S('dd4', 'Projeto Final: módulo modelado', 'Modelo, migrações e consultas.', 'link', 'manual', { final: true }),
      ] }),
    T({ id: 'wt-qa', title: 'Qualidade e Testes', glyph: 'Qa', cover: 'argila', area: 'Qualidade', kind: 'extensao', extensionId: 'webtech', order: 7,
      author: WT('Igor Santana', 'IS'), participants: 16, popularity: 55, createdAt: '2026-11-12', duration: '4 semanas',
      objective: 'Testar o que importa: unidade, integração e fluxo de ponta a ponta.', finalProject: 'Suíte de testes automatizados cobrindo um fluxo crítico do Vértice',
      steps: [
        S('qa1', 'O que testar', 'Riscos, pirâmide de testes e casos de borda.', 'texto', 'ia', { criteria: '- Prioriza por risco\n- Cita casos de borda' }),
        S('qa2', 'Testes de unidade', 'Funções puras com node:test.', 'link', 'manual'),
        S('qa3', 'Ponta a ponta', 'Um fluxo de usuário automatizado.', 'link', 'manual'),
        S('qa4', 'Projeto Final: suíte do fluxo crítico', 'Entregue a suíte rodando no CI.', 'link', 'manual', { final: true }),
      ] }),

    // ---------------- Outros projetos de extensão ----------------
    T({ id: 'rob-arduino', title: 'Arduino para oficinas', glyph: 'Ar', cover: 'argila', area: 'Robótica', kind: 'extensao', extensionId: 'robotica',
      author: { name: 'Rodrigo Pires', initials: 'RP', teacherBadge: false }, participants: 18, popularity: 48,
      objective: 'Preparar e conduzir uma oficina de Arduino para crianças.', finalProject: 'Plano de oficina testado numa escola parceira',
      steps: [S('ra1', 'Primeiro circuito', 'LED, resistor e protoboard.', 'arquivo', 'manual', { m: [['video', 'Pisca-pisca com Arduino']] }), S('ra2', 'Didática para crianças', 'Como explicar sem jargão.', 'texto', 'manual'), S('ra3', 'Projeto Final: oficina', 'Plano, materiais e relato da oficina.', 'arquivo', 'manual', { final: true })] }),
    T({ id: 'inc-celular', title: 'Como ensinar celular para pessoas idosas', glyph: 'Ce', cover: 'musgo', area: 'Educação', kind: 'extensao', extensionId: 'inclusao',
      author: { name: 'Fernanda Lopes', initials: 'FL', teacherBadge: false }, participants: 33, popularity: 66, duration: '3 semanas',
      objective: 'Conduzir encontros de inclusão digital com paciência e segurança.', finalProject: 'Encontro conduzido, com relato e material de apoio impresso',
      steps: [S('ic1', 'Escuta e paciência', 'Entender o que a pessoa quer fazer.', 'texto', 'manual'), S('ic2', 'Golpes e segurança', 'Os golpes mais comuns e como evitar.', 'quiz', 'quiz', { quiz: [Q('Alguém pede um código recebido por SMS. O que fazer?', ['Passar o código', 'Nunca passar o código', 'Passar se for parente', 'Postar nas redes'], 1)] }), S('ic3', 'Projeto Final: encontro', 'Relato e material de apoio.', 'arquivo', 'manual', { final: true })] }),

    // ---------------- Disciplinas do campus ----------------
    T({ id: 'aed2-grafos', title: 'Grafos com exercícios guiados', glyph: 'Gr', cover: 'musgo', area: 'Programação', kind: 'disciplina', disciplineId: 'aed2', courseId: 'aed2', visibility: 'turma',
      author: { name: 'Beatriz Couto', initials: 'BC', teacherBadge: false, role: 'Monitora da disciplina' }, participants: 22, popularity: 57, duration: '3 semanas',
      objective: 'Feita pela monitoria: BFS, DFS e caminhos mínimos com exercícios.', finalProject: 'Rotas de ônibus do campus modeladas como grafo, com menor caminho',
      steps: [S('gr1', 'Representações', 'Matriz e lista de adjacência.', 'quiz', 'quiz', { quiz: [Q('Para um grafo esparso, a melhor representação é…', ['Matriz', 'Lista de adjacência', 'Vetor simples', 'Pilha'], 1)] }), S('gr2', 'BFS e DFS', 'Percursos e suas aplicações.', 'arquivo', 'manual'), S('gr3', 'Projeto Final: rotas do campus', 'Dijkstra aplicado às rotas.', 'link', 'manual', { final: true })] }),
    T({ id: 'bd-sql', title: 'SQL do zero', glyph: 'Sq', cover: 'areia', area: 'Dados', kind: 'disciplina', disciplineId: 'bd',
      author: { name: 'Prof. Rafael Nunes', initials: 'RN', teacherBadge: true }, participants: 96, popularity: 86, duration: '3 semanas',
      objective: 'Consultas, junções e agregações para a disciplina.', finalProject: 'Relatório de vendas de uma loja fictícia escrito só com SQL',
      steps: [S('sq1', 'SELECT e WHERE', 'Filtrar e ordenar.', 'quiz', 'quiz', { quiz: [Q('Qual cláusula filtra linhas?', ['ORDER BY', 'WHERE', 'GROUP BY', 'LIMIT'], 1)] }), S('sq2', 'JOINs', 'Juntar tabelas sem duplicar.', 'arquivo', 'ia', { iaPayer: 'participante', criteria: '- JOINs corretos\n- Sem produto cartesiano' }), S('sq3', 'Projeto Final: relatório', 'Consultas do relatório.', 'arquivo', 'manual', { final: true })] }),
    T({ id: 'lp-python', title: 'Python para quem nunca programou', glyph: 'Py', cover: 'lima', area: 'Programação', kind: 'disciplina', disciplineId: 'lp',
      author: { name: 'Prof.ª Helena Duarte', initials: 'HD', teacherBadge: true }, participants: 210, popularity: 94, duration: '6 semanas',
      objective: 'Variáveis, decisões, repetição e funções, com muitos exercícios.', finalProject: 'Jogo de adivinhação no terminal com placar',
      steps: [S('py1', 'Variáveis e tipos', 'Primeiros programas.', 'quiz', 'quiz', { quiz: [Q('O que `print(2 + 3)` mostra?', ['23', '5', 'erro', '2 + 3'], 1)] }), S('py2', 'Decisões e repetição', 'if, while e for.', 'arquivo', 'ia', { criteria: '- Usa if e laço corretamente' }), S('py3', 'Funções', 'Organizar o código.', 'arquivo', 'manual'), S('py4', 'Projeto Final: jogo', 'Jogo de adivinhação com placar.', 'link', 'manual', { final: true })] }),
    T({ id: 'pweb-api', title: 'Do formulário à API', glyph: 'Pw', cover: 'petroleo', area: 'Programação', kind: 'disciplina', disciplineId: 'pweb',
      author: { name: 'Lucas Prado', initials: 'LP', teacherBadge: false, role: 'Aluno do 7º período' }, participants: 51, popularity: 70,
      objective: 'Feita por um aluno que já cursou: formulário, validação e API.', finalProject: 'Cadastro com validação no front e na API',
      steps: [S('pw1', 'Formulários acessíveis', 'Rótulos, erros e foco.', 'link', 'manual'), S('pw2', 'Validação em duas camadas', 'No navegador e no servidor.', 'texto', 'ia', { criteria: '- Explica por que validar nos dois lados' }), S('pw3', 'Projeto Final: cadastro', 'Cadastro completo.', 'link', 'manual', { final: true })] }),
    T({ id: 'es-scrum', title: 'Scrum na prática', glyph: 'Sc', cover: 'lima', area: 'Processo', kind: 'disciplina', disciplineId: 'es',
      author: { name: 'Prof. André Faria', initials: 'AF', teacherBadge: true }, participants: 74, popularity: 72,
      objective: 'Backlog, sprint e retrospectiva num projeto em grupo.', finalProject: 'Duas sprints documentadas de um projeto em grupo',
      steps: [S('sc1', 'Backlog e histórias', 'Escrever histórias com critérios de aceitação.', 'texto', 'manual'), S('sc2', 'Planejamento da sprint', 'Estimativa e compromisso.', 'quiz', 'quiz', { quiz: [Q('Quem prioriza o backlog?', ['O time todo, sem dono', 'O Product Owner', 'O cliente diretamente', 'Ninguém'], 1)] }), S('sc3', 'Projeto Final: duas sprints', 'Relatório das sprints e retrospectivas.', 'arquivo', 'manual', { final: true })] }),
    T({ id: 'ihc-heuristica', title: 'Avaliação heurística', glyph: 'He', cover: 'ameixa', area: 'Design', kind: 'disciplina', disciplineId: 'ihc',
      author: { name: 'Prof.ª Júlia Campos', initials: 'JC', teacherBadge: true }, participants: 45, popularity: 63, duration: '2 semanas',
      objective: 'Avaliar uma interface real com as heurísticas de Nielsen.', finalProject: 'Relatório de avaliação heurística de um site público',
      steps: [S('he1', 'As 10 heurísticas', 'Conhecer e reconhecer.', 'quiz', 'quiz', { quiz: [Q('"Mostrar o que está acontecendo" é a heurística de…', ['Visibilidade do status do sistema', 'Estética', 'Ajuda', 'Flexibilidade'], 0)] }), S('he2', 'Projeto Final: relatório', 'Problemas, severidade e sugestões.', 'arquivo', 'manual', { final: true })] }),
    T({ id: 'redes-subredes', title: 'Sub-redes sem medo', glyph: 'Sb', cover: 'areia', area: 'Redes', kind: 'disciplina', disciplineId: 'redes',
      author: { name: 'Caio Mendes', initials: 'CM', teacherBadge: false, role: 'Monitor da disciplina' }, participants: 38, popularity: 52, duration: '2 semanas',
      objective: 'Máscaras, CIDR e divisão de redes com exercícios.', finalProject: 'Plano de endereçamento de um laboratório',
      steps: [S('sb1', 'Binário e máscaras', 'A base de tudo.', 'quiz', 'quiz', { quiz: [Q('/24 equivale a qual máscara?', ['255.255.0.0', '255.255.255.0', '255.0.0.0', '255.255.255.255'], 1)] }), S('sb2', 'Projeto Final: laboratório', 'Plano de endereçamento.', 'arquivo', 'manual', { final: true })] }),

    // ---------------- Tema livre ----------------
    T({ id: 'livre-ingles', title: 'Inglês técnico para TI', glyph: 'En', cover: 'musgo', area: 'Idiomas', kind: 'livre', theme: 'Idiomas',
      author: { name: 'Marcos Antunes', initials: 'MA', teacherBadge: false }, participants: 140, popularity: 80, createdAt: '2026-12-08', duration: '5 semanas',
      objective: 'Ler documentação e escrever issues em inglês.', finalProject: 'Uma issue e um README escritos em inglês para um projeto real',
      steps: [S('en1', 'Vocabulário de documentação', 'As 100 palavras que mais aparecem.', 'quiz', 'quiz', { quiz: [Q('"Deprecated" significa…', ['Novo', 'Obsoleto, vai sair', 'Rápido', 'Seguro'], 1)] }), S('en2', 'Projeto Final: README em inglês', 'README de um projeto seu.', 'link', 'ia', { criteria: '- Claro e sem erros graves', final: true })] }),
    T({ id: 'livre-financas', title: 'Finanças pessoais para universitários', glyph: 'R$', cover: 'lima', area: 'Finanças', kind: 'livre', theme: 'Educação financeira',
      author: { name: 'Juliana Freitas', initials: 'JF', teacherBadge: false }, participants: 88, popularity: 67, createdAt: '2026-12-12', duration: '3 semanas',
      objective: 'Orçamento, reserva e dívidas sem complicação.', finalProject: 'Orçamento pessoal de 3 meses com metas',
      steps: [S('fi1', 'Para onde vai o dinheiro', 'Registrar gastos por 2 semanas.', 'arquivo', 'manual'), S('fi2', 'Projeto Final: orçamento', 'Orçamento com metas.', 'arquivo', 'manual', { final: true })] }),
  ];
  D.trails.push(...novas);

  // Alexandre já concluiu o Onboarding da WebTech e cursa Front-end
  D.enrollments['wt-onboarding'] = { status: { o1: 'aprovado', o2: 'aprovado', o3: 'aprovado', o4: 'aprovado' }, attempts: { o1: 1, o2: 1, o3: 1, o4: 2 }, project: false };
  D.enrollments['wt-frontend'] = { status: { fe1: 'aprovado' }, attempts: { fe1: 1 }, project: true };
})();

/* ---------- v4: pares, pré-requisitos, horas, equipe, dúvidas, remix, recomendações ---------- */
(function () {
  const D = window.VTX_DATA;
  const T = (id) => D.trails.find((t) => t.id === id);
  const step = (tid, sid) => T(tid).steps.find((s) => s.id === sid);

  // Revisão entre pares: decisão do dono, por step
  Object.assign(step('wt-onboarding', 'o3'), { grading: 'pares', peers: 2, criteria: '- Explica o fluxo de PR com as próprias palavras\n- Cita como dar um retorno respeitoso' });
  Object.assign(step('wt-uxui', 'ux2'), { grading: 'pares', peers: 3, criteria: '- Fluxo cobre o caminho principal\n- Wireframes legíveis' });
  Object.assign(step('wt-frontend', 'fe3'), { grading: 'pares', peers: 2 });

  // Pré-requisitos e horas de extensão
  D.trails.filter((t) => t.extensionId === 'webtech' && t.id !== 'wt-onboarding').forEach((t) => { t.prereqs = ['wt-onboarding']; });
  T('wt-qa').prereqs = ['wt-onboarding', 'wt-backend'];

  const hours = { 'wt-onboarding': 10, 'wt-uxui': 40, 'wt-arquitetura': 30, 'wt-frontend': 40, 'wt-backend': 40, 'wt-devops': 30, 'wt-dados': 20, 'wt-qa': 20, 'rob-arduino': 20, 'inc-celular': 15 };
  Object.entries(hours).forEach(([id, h]) => { T(id).hours = h; });

  // Remix: o autor decide se aceita pedidos
  D.trails.forEach((t) => { t.allowRemix = t.kind !== 'disciplina' || !t.author.teacherBadge; });
  T('lp-python').allowRemix = true;

  // Coautoria
  T('aed2-biblioteca').coauthors = [{ name: 'Beatriz Couto', initials: 'BC', role: 'Monitora da disciplina' }];
  T('wt-frontend').coauthors = [{ name: 'Paulo Vieira', initials: 'PV', role: 'Mentoria WebTech' }];

  // Equipe e frentes da WebTech (trilhas obrigatórias para entrar em cada frente)
  const wt = D.extensions.find((x) => x.id === 'webtech');
  wt.coordination = [{ name: 'Prof. Rafael Nunes', initials: 'RN', role: 'Coordenação geral' }, { name: 'Prof.ª Júlia Campos', initials: 'JC', role: 'Coordenação de UX' }];
  wt.fronts = [
    { id: 'ux', name: 'UX/UI', lead: 'Ana Beatriz Rocha', members: 7, required: ['wt-onboarding', 'wt-uxui'] },
    { id: 'arq', name: 'Arquitetura', lead: 'Igor Santana', members: 4, required: ['wt-onboarding', 'wt-arquitetura'] },
    { id: 'front', name: 'Front-end', lead: 'Letícia Moreira', members: 12, required: ['wt-onboarding', 'wt-frontend'] },
    { id: 'back', name: 'Back-end', lead: 'Paulo Vieira', members: 10, required: ['wt-onboarding', 'wt-backend'] },
    { id: 'devops', name: 'DevOps e Cloud', lead: 'Camila Duarte', members: 3, required: ['wt-onboarding', 'wt-devops'] },
    { id: 'qa', name: 'Qualidade', lead: 'Igor Santana', members: 4, required: ['wt-onboarding', 'wt-qa'] },
  ];

  // Concluídas por Alexandre (geram certificados) e ritmo das trilhas em andamento
  D.enrollments['livre-ingles'] = { status: { en1: 'aprovado', en2: 'aprovado' }, attempts: { en1: 1, en2: 1 }, doneAt: '28/11/2026' };
  D.enrollments['wt-onboarding'].doneAt = '20/08/2026';
  D.enrollments['wt-uxui'] = { status: { ux1: 'aprovado', ux2: 'aprovado', ux3: 'aprovado', ux4: 'aprovado', ux5: 'aprovado' }, attempts: { ux1: 1, ux2: 2, ux3: 1, ux4: 1, ux5: 1 }, doneAt: '30/10/2026' };
  D.enrollments['wt-onboarding'].status.o3 = 'aprovado';
  Object.entries({ 'backend-bd': 2, 'git-zero': 6, calculo: 9, 'wt-frontend': 1 }).forEach(([id, d]) => { if (D.enrollments[id]) { D.enrollments[id].idle = d; D.enrollments[id].goal = D.enrollments[id].goal || 1; } });
  D.submissions = {
    'wt-onboarding': { o1: 'https://gist.github.com/alexandre/ambiente', o3: 'texto · 140 palavras', o4: 'https://github.com/webtech-network/projeto-vertice/pull/42' },
    'wt-uxui': { ux5: 'https://www.figma.com/proto/vertice-reservas-teste' },
    'livre-ingles': { en2: 'https://github.com/alexandre-lacerda/agenda-api#readme' },
  };

  // Fila de revisão entre pares (Alexandre já passou do step o3, então revisa quem está chegando)
  D.peerQueue = [
    { id: 'pq1', trailId: 'wt-onboarding', stepId: 'o3', who: 'Yasmin Lopes', when: 'há 3 horas', content: 'Crio uma branch a partir da main, faço commits pequenos com mensagens claras e abro o PR com descrição do que muda e como testar. Na revisão, comento perguntando em vez de mandar e elogio o que ficou bom.' },
    { id: 'pq2', trailId: 'wt-onboarding', stepId: 'o3', who: 'Otávio Reis', when: 'ontem', content: 'Branch, commit e PR. Quando revisar, aprovar rápido para não travar o time.' },
  ];

  // Dúvidas por step (o dono e colegas respondem)
  D.questions = {
    'wt-frontend': { fe2: [
      { id: 'q1', who: 'Diego Martins', when: 'há 2 dias', text: 'No quiz, `const` com array: dá para dar push?', answers: [{ who: 'Letícia Moreira', owner: true, when: 'há 2 dias', text: 'Dá sim: `const` impede reatribuir a variável, não mudar o conteúdo do array.' }] },
      { id: 'q2', who: 'Clara Nogueira', when: 'há 5 horas', text: 'Tem algum material sobre Promise.all?', answers: [] },
    ] },
    'aed2-biblioteca': { b1: [{ id: 'q3', who: 'Lucas Prado', when: 'há 1 hora', text: 'Posso usar lista duplamente encadeada no lugar da simples?', answers: [] }] },
  };

  // Pedidos de remix recebidos pelas trilhas de Alexandre
  D.remixIn = { 'aed2-biblioteca': [{ id: 'rx1', name: 'Prof.ª Helena Duarte', when: 'há 2 dias', why: 'Quero adaptar para a turma de Lógica de Programação, com exercícios mais simples.' }] };

  // Recomendações de professores para as turmas em que Alexandre é aluno
  D.recommendations = [{ trailId: 'bd-sql', by: 'Prof. Rafael Nunes', courseId: 'bd1', note: 'Façam antes da P1: os JOINs caem na prova.', when: 'há 3 dias' }];
})();

/* ---------- v5: trilhas de tamanhos diferentes (3, 4, 5, 6 e 10 steps) ----------
   Os steps novos entram antes do Projeto Final e nunca mudam o id dos que já existiam,
   então o progresso salvo continua valendo. */
(function () {
  const D = window.VTX_DATA;
  const LINE = { arquivo: 'Um arquivo com o seu trabalho', link: 'O link do que você publicou', texto: 'Uma resposta escrita', quiz: 'As respostas do quiz' };
  const Q = (q, options, answer) => ({ q, options, answer });
  const MAT = ([type, title]) => ({
    type, title, meta: { texto: 'Leitura · 6 min', video: 'Vídeo por link · YouTube · 15 min', link: 'Link externo', arquivo: 'PDF · 800 KB' }[type],
    body: type === 'texto' ? `Leitura de apoio sobre **${title.toLowerCase()}**.\n\n- Leia com calma e anote dúvidas\n- Compare com o que você já fez no projeto` : undefined,
  });
  // [id, título, resumo, entrega, correção, extras]
  const S = ([id, title, summary, delivery, grading, x = {}]) => ({
    id, title, summary, delivery, grading, iaPayer: 'criador', criteria: x.criteria || '', deliveryInstructions: '', quiz: x.quiz || [], final: false,
    doc: `## Objetivo\n${summary}\n\n## O que entregar\n- ${LINE[delivery]}\n${delivery !== 'quiz' ? '- Um parágrafo curto explicando suas decisões\n' : ''}\n## Dicas\n- Comece pelos materiais deste step\n- Entregue pequeno e funcionando; depois melhore`,
    materials: (x.m || []).map(MAT),
  });
  // after: id do step depois do qual inserir (sem ele, entra logo antes do Projeto Final)
  function grow(trailId, after, defs, duration) {
    const t = D.trails.find((x) => x.id === trailId);
    const at = after ? t.steps.findIndex((s) => s.id === after) + 1 : t.steps.length - 1;
    t.steps.splice(at, 0, ...defs.map(S));
    if (duration) t.duration = duration;
  }

  // 10 steps
  grow('backend-bd', 's3', [
    ['bd-a', 'Consultas e JOINs', 'Escreva as consultas que listam reservas por sala e por pessoa.', 'link', 'manual', { m: [['video', 'JOINs sem decorar'], ['texto', 'Quando usar cada JOIN']] }],
    ['bd-b', 'Migrações e versionamento', 'Versione o esquema do banco em scripts que podem ser reaplicados.', 'arquivo', 'ia', { criteria: '- Scripts em ordem e reaplicáveis\n- Desfaz a última mudança sem perder dados' }],
    ['bd-c', 'Validação e erros da API', 'Responda com status e mensagens claras quando a entrada for inválida.', 'texto', 'manual'],
  ]);
  grow('backend-bd', 's4', [
    ['bd-d', 'Testes automatizados', 'Cubra as rotas de reserva com testes que rodam a cada mudança.', 'link', 'ia', { criteria: '- Testa o caso feliz e dois casos de erro\n- Roda com um único comando' }],
    ['bd-e', 'Logs e monitoramento', 'Registre eventos importantes e descubra erros antes das pessoas.', 'quiz', 'quiz', {
      quiz: [Q('O que um bom log de erro deve ter?', ['Só a palavra "erro"', 'Contexto suficiente para reproduzir o problema', 'A senha da pessoa', 'Nada, para não poluir'], 1), Q('Dados pessoais nos logs…', ['São sempre úteis', 'Devem ser evitados ou mascarados', 'São obrigatórios', 'Não existem'], 1)] }],
  ], '10 semanas');
  grow('wt-backend', 'be3', [['be3b', 'Migrações com a CLI do Supabase', 'Gere, aplique e reverta migrações do esquema.', 'link', 'manual', { m: [['video', 'Migrações do zero'], ['link', 'Referência da CLI']] }]]);
  grow('wt-backend', 'be4', [
    ['be4b', 'Testes de integração', 'Teste a API contra um banco de verdade, sem mocks.', 'arquivo', 'ia', { criteria: '- Sobe um banco de teste\n- Cobre autenticação e RLS' }],
    ['be4c', 'Segurança: limites e segredos', 'Limite de requisições, validação e onde guardar chaves.', 'quiz', 'quiz', { quiz: [Q('Onde fica uma chave secreta?', ['No código do navegador', 'Em variáveis de ambiente do servidor', 'No README', 'No histórico do Git'], 1), Q('Para que serve um limite de requisições?', ['Deixar a API mais bonita', 'Reduzir abuso e picos de carga', 'Guardar senhas', 'Trocar de banco'], 1)] }],
    ['be4d', 'Observabilidade e logs', 'Logs estruturados e um alerta para o que importa.', 'texto', 'manual'],
    ['be4e', 'Documentando a API', 'Descreva as rotas num contrato que outras pessoas consigam usar.', 'link', 'manual', { m: [['texto', 'Anatomia de um contrato OpenAPI']] }],
  ], '10 semanas');
  grow('wt-devops', 'do3', [
    ['do3a', 'Imagens enxutas', 'Reduza o tamanho da imagem com build em múltiplos estágios.', 'arquivo', 'manual'],
    ['do3b', 'Variáveis e segredos', 'Configuração por ambiente sem expor nada no repositório.', 'texto', 'ia', { criteria: '- Nenhum segredo no código\n- Explica como rotacionar uma chave' }],
    ['do3c', 'Deploy em staging', 'Publique num ambiente de testes igual ao de produção.', 'link', 'manual'],
    ['do3d', 'Monitoramento e alertas', 'Escolha três métricas e um alerta para cada uma.', 'texto', 'manual'],
    ['do3e', 'Rollback e releases seguras', 'Volte para a versão anterior em minutos.', 'link', 'ia', { criteria: '- Tem passo a passo de rollback\n- Mostra a versão publicada' }],
    ['do3f', 'Custos na nuvem', 'Entenda o que gera custo e como evitar surpresas.', 'quiz', 'quiz', { quiz: [Q('O que costuma gerar custo inesperado?', ['Recursos esquecidos ligados', 'Comentários no código', 'Commits pequenos', 'Nomes de variáveis'], 0)] }],
  ], '9 semanas');

  // 6 steps
  grow('git-zero', 'g4', [['g4b', 'Tags, releases e .gitignore', 'Marque uma versão e mantenha fora do repositório o que não deve subir.', 'link', 'manual']], '3 semanas');
  grow('wt-arquitetura', 'aq4', [['aq4b', 'Trade-offs e estilos', 'Compare monólito, módulos e serviços para a mesma funcionalidade.', 'texto', 'ia', { criteria: '- Compara ao menos duas opções\n- Diz o que se perde em cada uma' }]], '6 semanas');
  grow('wt-dados', 'dd3', [
    ['dd3a', 'Transações e integridade', 'Garanta que duas operações valem juntas ou não valem.', 'texto', 'manual'],
    ['dd3b', 'Seeds e dados de teste', 'Crie dados de exemplo que qualquer pessoa consiga recarregar.', 'arquivo', 'manual'],
  ], '6 semanas');
  grow('es-scrum', 'sc2', [
    ['sc2a', 'Daily e quadro kanban', 'Organize o trabalho da sprint e acompanhe o que trava.', 'link', 'manual'],
    ['sc2b', 'Revisão da sprint', 'Mostre o que ficou pronto e recolha retorno.', 'texto', 'manual'],
    ['sc2c', 'Retrospectiva', 'Escolha uma melhoria concreta para a próxima sprint.', 'texto', 'ia', { criteria: '- Aponta um problema real\n- Propõe uma ação verificável' }],
  ], '6 semanas');
  grow('pweb-api', 'pw2', [
    ['pw2a', 'Rotas e verbos HTTP', 'Desenhe as rotas do cadastro com os verbos certos.', 'quiz', 'quiz', { quiz: [Q('Qual verbo cria um recurso?', ['GET', 'POST', 'DELETE', 'HEAD'], 1)] }],
    ['pw2b', 'Tratamento de erros', 'Devolva mensagens úteis sem expor detalhes internos.', 'texto', 'manual'],
    ['pw2c', 'Conectando front e API', 'Envie o formulário para a API e mostre o resultado.', 'link', 'manual'],
  ], '6 semanas');
  grow('ihc-heuristica', 'he1', [
    ['he1a', 'Escolher a tela e o roteiro', 'Defina o que será avaliado e por quem.', 'texto', 'manual'],
    ['he1b', 'Avaliação individual', 'Aponte problemas e relacione cada um a uma heurística.', 'arquivo', 'manual'],
    ['he1c', 'Severidade e prioridade', 'Classifique o que corrigir primeiro.', 'quiz', 'quiz', { quiz: [Q('Severidade mede…', ['A beleza da tela', 'O impacto do problema para quem usa', 'O tamanho do time', 'O prazo'], 1)] }],
    ['he1d', 'Consolidando em grupo', 'Junte as avaliações numa lista única, sem repetições.', 'link', 'manual'],
  ], '6 semanas');
})();
