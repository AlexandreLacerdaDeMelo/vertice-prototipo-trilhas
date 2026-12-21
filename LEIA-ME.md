# Protótipo estático: módulo Trilhas do Vértice

Simulação completa do módulo **Trilhas** com o Design System **Bento verde** da branch
`feat/cursos-aluno-design-system`, seguindo o Product Brief 1.0 do Iago
(UC-013 a UC-021, US-018 a US-027, RF-043 a RF-060). Os dados são fictícios.

## Como abrir

Dê duplo clique em `index.html`. Não precisa instalar nada nem rodar servidor. Tudo o que você
cria (trilhas, documentação, materiais, arquivos, entregas) fica salvo **neste navegador**.
Para recomeçar, use **Painel da demo → Reiniciar demo**.

## O que dá para fazer

**Como criador**
- **Criar trilha** (`criar.html`): briefing com contexto (tema livre ou turma do Canvas),
  capa (seis padrões ou upload de imagem), objetivo, Projeto Final, perguntas de enriquecimento,
  visibilidade e modo do copiloto de IA. A trilha nasce como **rascunho**.
- **Editor** (`editor.html`), para cada step:
  - título, resumo e ordem; adicionar, mover e excluir;
  - **documentação** com barra de formatação (títulos, negrito, listas, citação, código, link)
    e alternância Escrever/Visualizar;
  - **materiais**: textos formatados, **vídeo por link** (o YouTube é reconhecido e aparece
    embutido para quem cursa), links e **upload de arquivos** (arrastar e soltar; vídeo é recusado);
  - **entrega**: arquivo, link, texto ou quiz, com instruções;
  - **correção**: manual, por IA (com a chave do criador ou do participante e critérios) ou
    **quiz com gabarito**, com editor de questões e alternativas;
  - **copiloto de IA**: propor steps, redigir a documentação, roteiro de vídeo, gerar
    questões e sugerir critérios. Cada sugestão só entra depois que você aceita. Sem chave de
    IA, o copiloto pede o cadastro.
  - **Configurações**: edição do briefing, visibilidade, vínculo com a turma, voltar para
    rascunho e excluir.
  - **Publicar** confere com uma checklist o que falta.
- **Pré-visualizar**: cursar a própria trilha como participante. As entregas manuais caem na
  sua fila de correção.
- **Supervisão**: participantes (step, progresso, entregas, tentativas, reprovações, último
  acesso), envio de aviso, correção com retorno, links de convite ou com pedido de acesso
  (copiar, abrir, cancelar), aprovação de pedidos, remover e banir.

**Como participante**
- **Explorar** o catálogo com busca (tecla `/`), filtros e destaques.
- **Iniciar** uma trilha, com a opção de criar um projeto a partir dela, que gera metas em
  `projeto.html`.
- **Cursar**: Projeto Final fixo, progresso, documentação, materiais e entrega por step;
  aviso de supervisão antes do primeiro envio; reprovar e refazer; correção por IA pendente
  que não trava o avanço.
- **Denunciar** uma trilha pública. A fila de **Moderação** é uma proposta, porque Q-006 está
  em aberto.

## Catálogo por coleções (v3)

- **Explorar** tem três fluxos: *Disciplinas do campus* (10 disciplinas, cada uma com as suas trilhas),
  *Extensão universitária* (WebTech, Robótica nas Escolas, Inclusão Digital 60+, Dados Abertos) e *Tema livre*.
- **WebTech** (`colecao.html?ext=webtech`): Onboarding, UX/UI, Arquitetura de Software, Front-end,
  Back-end, DevOps e Cloud, Banco de Dados e Qualidade e Testes, com caminho sugerido.
- **Página de coleção** (`colecao.html?disc=…` ou `?ext=…`) lista as trilhas e tem "Criar trilha nesta coleção".
- **Criar trilha**: escolha onde ela mora: disciplina (com turma do Canvas opcional), projeto de extensão
  ou tema livre (tema existente ou novo). A mesma escolha está em Editor › Configurações.
- **Regra do professor**: em disciplinas em que você leciona (na demo, AED II), trilhas de outros autores
  abrem só em *pré-visualização como professor*: dá para testar, mas não entram em Cursando.
  O selo "Feita pelo professor" indica quem **criou** a trilha, não você.

## Novidades da v4

- **Conquistas** (nova aba): certificados de cada trilha concluída, com link para o Projeto Final e versão para
  salvar em PDF; insígnias; horas de extensão para enviar à coordenação; portfólio público compartilhável.
- **Revisão entre pares**: o dono escolhe, por step, no editor (2 ou 3 colegas). Quem já passou do step revisa
  os colegas; a fila aparece em Minhas Trilhas e no Cursar.
- **Remix**: só com permissão do autor. Quem cursa pede; o autor autoriza na Supervisão › Acesso e pode
  desligar os pedidos no editor. A cópia guarda o crédito ao original.
- **Pré-requisitos** entre trilhas (ex.: Qualidade e Testes pede Onboarding e Back-end) e **frentes da WebTech**
  com trilhas obrigatórias e pedido de entrada.
- **Cursar**: dúvidas por step, rascunho salvo enquanto escreve, meta semanal com lembrete e prazo em Tarefas.
- **Supervisão**: abas Dúvidas e Análise (funil e onde as pessoas travam); retorno da correção vai para Mensagens.
- **Editor**: biblioteca de materiais reaproveitáveis, coautores, horas de extensão.
- **Professores** recomendam trilhas à turma; os alunos veem em Minhas Trilhas.
- As simulações (aprovar entrega, colegas revisarem, autor responder…) ficam no **Painel da demo**, que
  pisca quando há algo para simular na tela.

## Trilha gamificada (v5)

- **Alternador "Normal | Gamificada"** no topo do Cursar e em "Plano da trilha". A escolha vale para todas as
  trilhas. **Toda trilha abre em Normal**; a Gamificada só liga ao clicar no alternador e não fica salva
  (ao recarregar, volta para Normal). Trocar não recarrega a página nem perde o que foi preenchido.
- **Janela que rola**: na Gamificada o caminho fica numa janela com rolagem própria. Ao ligar, ela desliza até o step
  atual (centralizado); dá para rolar para cima e para baixo, e o botão "Ir ao step atual" volta. Ao aprovar um step,
  o caminho acompanha até o que acabou de destravar.
- **Trilhas de tamanhos diferentes**: de 1 a 10 steps (3 e 4 são os mais comuns; Backend + Banco de Dados, Back-end com
  Node.js e DevOps têm 10; Git, Arquitetura, Banco de Dados na WebTech, Scrum, Do formulário à API e IHC têm 6).
- **O caminho é uma subida**: começa em "Início", na base da montanha, e sobe step a step pela estrada até o Projeto
  Final (troféu) e o **prêmio no topo, o certificado**. Ao concluir, ele acende e abre direto em Conquistas
  (`conquistas.html?cert=<trilha>`). Na pré-visualização de dono e professor o certificado não é emitido. O número ou ícone fica
  no centro e o estado (check, relógio, brilho, x, cadeado) em um selo no canto. Clicar em um nó abre um cartão com
  o resumo e o botão para abrir o step; um nó bloqueado explica o que falta.
- **Mesmas regras**: o progresso vem de `VTX.stepStates()` e `VTX.currentStepIndex()`. Antes de iniciar a trilha, e para
  dono e professor em `trilha.html`, o caminho é só uma prévia.
- **XP** calculado na hora: 10 por step aprovado e 30 no Projeto Final. Correção por IA pendente libera o caminho,
  mas só dá XP quando é aprovada. Não há vidas, ranking, ofensiva nem punição por erro.
- **Aparência gamificada** (opcional, em Criar trilha e em Editor › Configurações): tema, cenário, formato e mensagem
  de conclusão, com prévia ao vivo. O **ícone de cada step** é escolhido no editor, junto do título.
  Sem escolha: tema igual à capa (petróleo, se a capa for uma imagem), cenário "formas", zigue-zague e números.
  Cada tema tem céu, colinas e estrada próprios, no claro e no escuro. O cenário troca os enfeites da paisagem.
  O remix copia a aparência do original.
- A comemoração aparece quando a aprovação acontece no Cursar. Se o dono aprovar pela Supervisão, o caminho já abre
  atualizado, sem animação. Com `prefers-reduced-motion`, não há animações.
- Código em `assets/caminho.js` e `assets/caminho.css`. A aparência fica nos campos `look` (trilha) e `icon` (step).

## Pontos marcados "a definir"

Q-006 (moderação), Q-007 (selo após o semestre), Q-008 (validades dos links), Q-012 (metas que
vêm da trilha) e Q-016 (critério de "mais popular").

## Limites da demo

- Arquivos acima de cerca de 600 KB guardam só o nome; o navegador tem pouco espaço.
- A IA é simulada, com textos-modelo.
- Jogos educativos e envio de vídeo ficam fora, como manda o brief.
