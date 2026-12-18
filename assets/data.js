/* Dados fictícios do protótipo. Nenhum nome, curso ou trilha é real. */
window.VTX_DATA = {
  me: { name: 'Alexandre Lacerda', initials: 'AL' },

  // Turmas do Canvas a que "Alexandre" tem acesso (para o vínculo e para trilhas de turma)
  courses: [
    { id: 'aed2', name: 'Algoritmos e Estruturas de Dados II', section: 'Turma 2 · Noite', role: 'professor' },
    { id: 'bd1', name: 'Banco de Dados I', section: 'Turma 1 · Manhã', role: 'aluno' },
    { id: 'calc1', name: 'Cálculo I', section: 'Turma 4 · Manhã', role: 'aluno' },
  ],

  trails: [
    {
      id: 'backend-bd', title: 'Backend + Banco de Dados', glyph: 'Bd', cover: 'petroleo', area: 'Programação',
      kind: 'disciplina', courseId: 'bd1', visibility: 'turma',
      author: { name: 'Prof. Rafael Nunes', initials: 'RN', teacherBadge: true }, owner: false,
      objective: 'Sair do zero até uma aplicação web completa, com dados persistidos e publicada na internet.',
      finalProject: 'Aplicação web de reservas de salas, com API, banco relacional e deploy em produção',
      participants: 38, createdAt: '2026-11-04', popularity: 92, duration: '6 semanas',
      steps: [
        { id: 's1', title: 'Site estático da aplicação', summary: 'Monte as telas de listagem e reserva em HTML e CSS, sem servidor.',
          delivery: 'link', grading: 'manual',
          deliveryInstructions: 'Publique as páginas (GitHub Pages serve) e envie o link.',
          criteria: 'Tem as 3 telas (listagem, reserva, confirmação); usa HTML semântico; funciona no celular.',
          doc: '## Objetivo\nConstruir a **casca visual** da aplicação de reservas, antes de qualquer servidor.\n\n## O que entregar\n- Página de **listagem de salas**\n- Formulário de **reserva**\n- Tela de **confirmação**\n\n## Dicas\n1. Comece pelo papel: desenhe as 3 telas.\n2. Use `<main>`, `<form>` e `<table>` onde fizer sentido.\n3. Teste no celular antes de entregar.\n\n> Neste step não existe backend: os dados podem ser escritos direto no HTML.',
          materials: [
            { type: 'texto', title: 'O que é uma página estática', meta: 'Leitura · 6 min', body: 'Uma página estática é entregue ao navegador do jeito que foi escrita: não há código rodando no servidor para montar o conteúdo. Neste step você vai desenhar as telas que o backend vai alimentar depois. Pense na listagem de salas, no formulário de reserva e na confirmação.' },
            { type: 'video', title: 'Estruturando telas com HTML semântico', meta: 'Vídeo por link · YouTube · 18 min' },
            { type: 'arquivo', title: 'Wireframes de referência.pdf', meta: 'PDF · 1,2 MB' },
          ] },
        { id: 's2', title: 'Primeira API com rotas REST', summary: 'Crie rotas para listar, criar e cancelar reservas, ainda com dados em memória.',
          delivery: 'arquivo', grading: 'ia', iaPayer: 'participante',
          deliveryInstructions: 'Envie um .zip com o código da API e um README dizendo como rodar.',
          criteria: 'Rotas GET /salas, POST /reservas e DELETE /reservas/:id funcionando; status HTTP corretos; README claro.',
          doc: '## Objetivo\nCriar a **primeira API** da aplicação, ainda guardando os dados em memória.\n\n## Rotas obrigatórias\n- `GET /salas` lista as salas\n- `POST /reservas` cria uma reserva\n- `DELETE /reservas/:id` cancela\n\n## Como será corrigido\nA IA confere as rotas, os **códigos de status** e o README.',
          materials: [
            { type: 'video', title: 'Verbos HTTP na prática', meta: 'Vídeo por link · YouTube · 22 min' },
            { type: 'video', title: 'Testando rotas com um cliente HTTP', meta: 'Vídeo por link · YouTube · 11 min' },
            { type: 'link', title: 'Guia de status HTTP', meta: 'Link externo' },
          ] },
        { id: 's3', title: 'Modelagem e integração do banco', summary: 'Modele as tabelas de salas e reservas e troque os dados em memória pelo banco.',
          delivery: 'quiz', grading: 'quiz',
          doc: '## Objetivo\nModelar **salas** e **reservas** e ligar a API ao banco.\n\n## Antes do quiz\nLeia o texto de apoio e rode o script inicial. O quiz confere se as **regras de integridade** ficaram claras.',
          quiz: [
            { q: 'Qual restrição impede duas reservas da mesma sala no mesmo horário?', options: ['Uma chave estrangeira', 'Uma restrição de unicidade (sala, horário)', 'Um índice simples em sala', 'Um campo NOT NULL'], answer: 1 },
            { q: 'Ao apagar uma sala, o que deve acontecer com as reservas futuras?', options: ['Nada, ficam órfãs', 'Devem ser tratadas pela regra de ON DELETE escolhida', 'O banco apaga a tabela inteira', 'Viram reservas de outra sala'], answer: 1 },
            { q: 'Onde fica a validação de conflito de horário mais segura?', options: ['Só no navegador', 'Só na API', 'No banco, reforçada pela API', 'Em lugar nenhum'], answer: 2 },
          ],
          materials: [
            { type: 'texto', title: 'Do modelo conceitual às tabelas', meta: 'Leitura · 9 min', body: 'Comece listando as entidades (Sala, Reserva, Pessoa) e como elas se relacionam. Uma reserva pertence a uma sala e a uma pessoa; uma sala tem muitas reservas. Só depois escreva o SQL. O quiz deste step confere se as regras de integridade ficaram claras.' },
            { type: 'arquivo', title: 'Script inicial do banco.sql', meta: 'SQL · 4 KB' },
          ] },
        { id: 's4', title: 'Autenticação simples', summary: 'Proteja as rotas de reserva para que só a pessoa logada cancele as próprias reservas.',
          delivery: 'texto', grading: 'manual',
          materials: [ { type: 'video', title: 'Sessões e tokens sem mistério', meta: 'Vídeo por link · YouTube · 25 min' } ] },
        { id: 's5', title: 'Projeto Final: deploy em produção', summary: 'Publique a aplicação com banco gerenciado e envie o endereço público e o repositório.',
          delivery: 'link', grading: 'manual', final: true,
          materials: [
            { type: 'texto', title: 'Checklist de produção', meta: 'Leitura · 5 min', body: 'Variáveis de ambiente fora do código, migrações aplicadas, logs ligados e um endereço que abre em qualquer navegador. Envie o link da aplicação e o link do repositório.' },
            { type: 'video', title: 'Do localhost para a internet', meta: 'Vídeo por link · YouTube · 31 min' },
          ] },
      ],
    },
    {
      id: 'git-zero', title: 'Git do zero ao pull request', glyph: 'Git', cover: 'lima', area: 'Ferramentas',
      kind: 'livre', visibility: 'publica',
      author: { name: 'Lucas Prado', initials: 'LP', teacherBadge: false }, owner: false,
      objective: 'Usar Git com segurança no dia a dia e colaborar em um repositório de equipe.',
      finalProject: 'Contribuição aceita num repositório de exercício por pull request',
      participants: 412, createdAt: '2026-09-12', popularity: 99, duration: '2 semanas',
      steps: [
        { id: 'g1', title: 'Commits que contam uma história', summary: 'Faça cinco commits pequenos e bem descritos.', delivery: 'link', grading: 'manual', materials: [ { type: 'video', title: 'O que é um commit', meta: 'Vídeo por link · YouTube · 9 min' } ] },
        { id: 'g2', title: 'Branches sem medo', summary: 'Crie, troque e junte branches.', delivery: 'quiz', grading: 'quiz', quiz: [ { q: 'O que `git switch -c nova` faz?', options: ['Apaga a branch nova', 'Cria e troca para a branch nova', 'Junta a branch nova', 'Envia para o remoto'], answer: 1 } ], materials: [ { type: 'texto', title: 'Branch é só um ponteiro', meta: 'Leitura · 4 min', body: 'Uma branch é um nome que aponta para um commit. Criar uma branch é barato: nada é copiado.' } ] },
        { id: 'g3', title: 'Resolvendo conflitos', summary: 'Resolva o conflito preparado no repositório de exercício.', delivery: 'arquivo', grading: 'ia', iaPayer: 'criador', materials: [ { type: 'video', title: 'Conflito não é erro', meta: 'Vídeo por link · YouTube · 14 min' } ] },
        { id: 'g4', title: 'Revisão de código', summary: 'Revise o pull request de outra pessoa e registre dois comentários úteis.', delivery: 'texto', grading: 'manual', materials: [ { type: 'link', title: 'Boas práticas de revisão', meta: 'Link externo' } ] },
        { id: 'g5', title: 'Projeto Final: seu pull request aceito', summary: 'Abra um pull request no repositório de exercício e envie o link.', delivery: 'link', grading: 'manual', final: true, materials: [ { type: 'texto', title: 'Como escrever a descrição do PR', meta: 'Leitura · 3 min', body: 'Diga o que mudou, por quê, e como testar. Uma boa descrição economiza a revisão de quem lê.' } ] },
      ],
    },
    {
      id: 'calculo', title: 'Cálculo I na prática', glyph: '∫', cover: 'musgo', area: 'Matemática',
      kind: 'disciplina', courseId: 'calc1', visibility: 'publica',
      author: { name: 'Beatriz Couto', initials: 'BC', teacherBadge: false }, owner: false,
      objective: 'Fixar limites e derivadas resolvendo problemas de engenharia, feita por uma monitora da disciplina.',
      finalProject: 'Relatório de otimização de uma embalagem real, com derivadas',
      participants: 127, createdAt: '2026-10-20', popularity: 81, duration: '5 semanas',
      steps: [
        { id: 'c1', title: 'Limites pela intuição', summary: 'Resolva a lista de limites com gráficos.', delivery: 'quiz', grading: 'quiz', quiz: [ { q: 'Quanto vale lim (x→0) sen(x)/x?', options: ['0', '1', 'Infinito', 'Não existe'], answer: 1 }, { q: 'Se f(x) = (x²−1)/(x−1), quanto vale o limite quando x→1?', options: ['0', '1', '2', 'Não existe'], answer: 2 } ], materials: [ { type: 'video', title: 'Limites com o gráfico na mão', meta: 'Vídeo por link · YouTube · 16 min' } ] },
        { id: 'c2', title: 'Derivada como taxa de variação', summary: 'Explique com suas palavras e um exemplo do cotidiano.', delivery: 'texto', grading: 'ia', iaPayer: 'participante', materials: [ { type: 'arquivo', title: 'Lista 2 — taxas.pdf', meta: 'PDF · 380 KB' } ] },
        { id: 'c3', title: 'Regras de derivação', summary: 'Lista de exercícios com correção pelo gabarito.', delivery: 'quiz', grading: 'quiz', quiz: [ { q: 'A derivada de x³ é:', options: ['3x', 'x²', '3x²', 'x⁴/4'], answer: 2 } ], materials: [] },
        { id: 'c4', title: 'Otimização', summary: 'Encontre máximos e mínimos em problemas aplicados.', delivery: 'arquivo', grading: 'manual', materials: [] },
        { id: 'c5', title: 'Projeto Final: a embalagem ótima', summary: 'Relatório com o modelo, as derivadas e a conclusão.', delivery: 'arquivo', grading: 'manual', final: true, materials: [] },
      ],
    },
    {
      id: 'aed2-biblioteca', title: 'AED II — Projeto Biblioteca', glyph: 'Ab', cover: 'areia', area: 'Programação',
      kind: 'disciplina', courseId: 'aed2', visibility: 'turma',
      author: { name: 'Alexandre Lacerda', initials: 'AL', teacherBadge: true }, owner: true,
      objective: 'Aplicar árvores, tabelas hash e ordenação construindo o catálogo de uma biblioteca.',
      finalProject: 'Catálogo de biblioteca em linha de comando, com busca por título em tempo logarítmico',
      participants: 31, createdAt: '2026-11-18', popularity: 40, duration: '8 semanas',
      steps: [
        { id: 'b1', title: 'Leitura do acervo', summary: 'Leia o CSV do acervo para uma lista.', delivery: 'arquivo', grading: 'manual', materials: [ { type: 'arquivo', title: 'acervo.csv', meta: 'CSV · 220 KB' } ] },
        { id: 'b2', title: 'Ordenação por título', summary: 'Implemente e compare duas ordenações.', delivery: 'arquivo', grading: 'ia', iaPayer: 'criador', materials: [] },
        { id: 'b3', title: 'Árvore de busca', summary: 'Busca por título com árvore balanceada.', delivery: 'quiz', grading: 'quiz', quiz: [ { q: 'Altura de uma AVL com n nós:', options: ['O(n)', 'O(log n)', 'O(1)', 'O(n log n)'], answer: 1 } ], materials: [] },
        { id: 'b4', title: 'Projeto Final: catálogo completo', summary: 'Entregue o repositório com o catálogo funcionando.', delivery: 'link', grading: 'manual', final: true, materials: [] },
      ],
    },
    {
      id: 'foto', title: 'Fotografia com celular', glyph: 'Ft', cover: 'argila', area: 'Artes',
      kind: 'livre', visibility: 'publica',
      author: { name: 'Alexandre Lacerda', initials: 'AL', teacherBadge: false }, owner: true,
      objective: 'Composição, luz e edição usando só o celular.',
      finalProject: 'Ensaio de 12 fotos sobre o seu bairro',
      participants: 64, createdAt: '2026-12-02', popularity: 58, duration: '3 semanas',
      steps: [
        { id: 'f1', title: 'Regra dos terços e além', summary: 'Três fotos usando composições diferentes.', delivery: 'arquivo', grading: 'manual', materials: [ { type: 'video', title: 'Composição em 10 minutos', meta: 'Vídeo por link · YouTube · 10 min' } ] },
        { id: 'f2', title: 'Luz natural', summary: 'A mesma cena em três horários.', delivery: 'arquivo', grading: 'manual', materials: [] },
        { id: 'f3', title: 'Projeto Final: ensaio do bairro', summary: 'Envie as 12 fotos e um texto curto.', delivery: 'arquivo', grading: 'manual', final: true, materials: [] },
      ],
    },
    {
      id: 'ux-pesquisa', title: 'Pesquisa com usuários em 4 passos', glyph: 'Ux', cover: 'ameixa', area: 'Design',
      kind: 'livre', visibility: 'publica',
      author: { name: 'Henrique Lima', initials: 'HL', teacherBadge: false }, owner: false,
      objective: 'Planejar, conduzir e sintetizar entrevistas com usuários.',
      finalProject: 'Relatório de pesquisa com cinco entrevistas e três oportunidades',
      participants: 203, createdAt: '2026-12-10', popularity: 77, duration: '4 semanas',
      steps: [
        { id: 'u1', title: 'Roteiro de entrevista', summary: 'Escreva perguntas abertas.', delivery: 'texto', grading: 'ia', iaPayer: 'criador', materials: [] },
        { id: 'u2', title: 'Conduzir e gravar', summary: 'Faça duas entrevistas de teste.', delivery: 'link', grading: 'manual', materials: [] },
        { id: 'u3', title: 'Síntese por afinidade', summary: 'Agrupe achados.', delivery: 'arquivo', grading: 'manual', materials: [] },
        { id: 'u4', title: 'Projeto Final: relatório', summary: 'Entregue o relatório.', delivery: 'arquivo', grading: 'manual', final: true, materials: [] },
      ],
    },
    {
      id: 'privada-x', title: 'Grupo de estudos — Redes (privada)', glyph: 'Rd', cover: 'petroleo', area: 'Redes',
      kind: 'livre', visibility: 'privada',
      author: { name: 'Caio Mendes', initials: 'CM', teacherBadge: false }, owner: false,
      objective: 'Trilha privada: só entra quem tem o link.', finalProject: 'Laboratório de sub-redes',
      participants: 6, createdAt: '2026-11-30', popularity: 5, duration: '2 semanas',
      steps: [ { id: 'r1', title: 'Projeto Final: laboratório', summary: '', delivery: 'arquivo', grading: 'manual', final: true, materials: [] } ],
    },
  ],

  // Matrículas iniciais de "Alexandre" (estado de cada step)
  enrollments: {
    'backend-bd': { status: { s1: 'aprovado', s2: 'ia-pendente' }, attempts: { s1: 1, s2: 1 }, project: true },
    'git-zero': { status: { g1: 'aprovado', g2: 'aprovado', g3: 'aprovado', g4: 'aguardando' }, attempts: { g1: 1, g2: 2, g3: 1, g4: 1 }, project: false },
    'calculo': { status: { c1: 'reprovado' }, attempts: { c1: 1 }, project: false,
      feedback: { c1: 'Você acertou 1 de 2 questões. Revise o limite com fatoração e tente de novo — sem limite de tentativas.' } },
  },

  // Participantes das trilhas criadas por "Alexandre" (Supervisão)
  participants: {
    'aed2-biblioteca': [
      { id: 'p1', name: 'João Teixeira', current: 'b3', progress: 50, deliveries: 3, attempts: 4, fails: 1, lastSeen: 'há 2 horas' },
      { id: 'p2', name: 'Larissa Moura', current: 'b2', progress: 25, deliveries: 2, attempts: 2, fails: 0, lastSeen: 'há 1 dia' },
      { id: 'p3', name: 'Pedro Henrique Sá', current: 'b1', progress: 0, deliveries: 3, attempts: 3, fails: 2, lastSeen: 'há 9 dias' },
      { id: 'p4', name: 'Sofia Ribeiro', current: 'b4', progress: 75, deliveries: 4, attempts: 4, fails: 0, lastSeen: 'há 30 min' },
      { id: 'p5', name: 'Thiago Araújo', current: 'b2', progress: 25, deliveries: 2, attempts: 5, fails: 3, lastSeen: 'há 3 dias' },
    ],
    'foto': [
      { id: 'q1', name: 'Ana Clara Dias', current: 'f2', progress: 33, deliveries: 1, attempts: 1, fails: 0, lastSeen: 'há 5 horas' },
      { id: 'q2', name: 'Bruno Faria', current: 'f3', progress: 66, deliveries: 2, attempts: 3, fails: 1, lastSeen: 'ontem' },
    ],
  },

  // Correções pendentes (entregas manuais) nas trilhas de "Alexandre"
  corrections: [
    { id: 'k1', trailId: 'aed2-biblioteca', stepId: 'b1', who: 'Pedro Henrique Sá', when: 'há 3 horas', kind: 'arquivo', content: 'leitura_acervo.py · 3 KB', attempt: 3 },
    { id: 'k2', trailId: 'aed2-biblioteca', stepId: 'b4', who: 'Sofia Ribeiro', when: 'há 40 min', kind: 'link', content: 'repositório: catalogo-biblioteca (link)', attempt: 1 },
    { id: 'k3', trailId: 'aed2-biblioteca', stepId: 'b1', who: 'Larissa Moura', when: 'ontem', kind: 'arquivo', content: 'acervo_lista.py · 2 KB', attempt: 1 },
    { id: 'k4', trailId: 'foto', stepId: 'f2', who: 'Bruno Faria', when: 'há 2 dias', kind: 'arquivo', content: '3 fotos · 8,4 MB', attempt: 2 },
  ],

  // Links de acesso e pedidos
  links: {
    'aed2-biblioteca': [
      { id: 'l1', code: 'aed2-k7p2', type: 'convite', validity: '30 dias', created: '18/11/2026', joined: ['João Teixeira', 'Sofia Ribeiro', 'Thiago Araújo'], active: true },
      { id: 'l2', code: 'aed2-q9w4', type: 'pedido', validity: '1 semestre', created: '01/12/2026', joined: ['Larissa Moura'], active: true },
    ],
    'foto': [ { id: 'l3', code: 'foto-x1z8', type: 'convite', validity: '7 dias', created: '02/12/2026', joined: ['Ana Clara Dias'], active: false } ],
  },
  requests: {
    'aed2-biblioteca': [ { id: 'r1', name: 'Gabriel Rocha', when: 'há 1 hora' }, { id: 'r2', name: 'Helena Prates', when: 'há 4 horas' } ],
    'foto': [],
  },
};
