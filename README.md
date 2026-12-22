# Vértice · Protótipo do módulo Trilhas

Site estático (HTML, CSS e JS puros) que simula o módulo **Trilhas** do Vértice com o Design System
**Bento verde** da branch `feat/cursos-aluno-design-system`, seguindo o Product Brief 1.0 do Iago
(UC-013 a UC-021, US-018 a US-027, RF-043 a RF-060). Ele valida o produto; não é MVP nem base de código
de produção.

Uma **trilha** é uma sequência de **steps**; cada step pede uma **entrega** e o último é o **Projeto
Final**. Os dados são fictícios e ficam só no seu navegador.

**Conteúdo:** [uso](#como-abrir) · [funcionalidades](#o-que-dá-para-fazer) ·
[arquitetura](#arquitetura) · [telas](#telas) · [dados](#dados-e-persistência) ·
[regras](#regras-de-domínio) · [decisões](#decisões) · [limitações](#limitações) ·
[produto](#do-protótipo-ao-produto)

## Como abrir

Dê duplo clique em `index.html`, ou rode `python -m http.server 5517` e acesse http://localhost:5517.

A pessoa logada é sempre **Alexandre Lacerda**, **professor** em AED II e **aluno** em outras duas
turmas, dono das trilhas de AED II e "Fotografia com celular".

**Roteiro:** continue "Backend + Banco de Dados" e envie uma entrega; aprove-a pelo Painel da demo;
ligue a gamificada; crie, publique, pré-visualize e corrija uma trilha na Supervisão; explore a coleção
da WebTech; abra um certificado em Conquistas.

### Painel da demo

Reúne o que é simulação e pisca quando há algo a simular na tela: chave de IA, paleta Clássico
(azul/laranja), aprovar ou reprovar entrega, revisão de colega, entrada de convidado por link, resposta
do autor, remix, liderança da WebTech, horas de extensão e **Reiniciar demo** (volta aos dados de exemplo).

## O que dá para fazer

**Criador**
- **Criar trilha:** disciplina (turma do Canvas opcional), extensão ou tema livre; capa padrão ou
  enviada; objetivo, Projeto Final, perguntas de enriquecimento, visibilidade e modo do copiloto. Nasce
  como rascunho.
- **Editor**, por step: título, resumo e ordem; documentação com formatação e prévia; materiais (texto,
  vídeo por link com YouTube embutido, link, arquivo por arrastar e soltar, biblioteca); entrega
  (arquivo, link, texto ou quiz); correção (manual, IA com chave do criador ou do participante, gabarito
  ou pares, 2 ou 3 colegas).
- **Copiloto de IA:** propõe steps, documentação, roteiro de vídeo, questões e critérios; nada entra sem
  aceite.
- **Configurações e publicação:** briefing, coautores, horas de extensão, pedidos de remix, rascunho,
  exclusão e checklist antes de publicar.
- **Supervisão:** progresso, entregas, tentativas, reprovações, último acesso e avisos; correções com
  retorno (vai para Mensagens); dúvidas; funil e pontos de trava; links, pedidos, remix, remover e banir.

**Participante**
- **Explorar:** busca (tecla `/`), filtros e destaques por disciplina (10), extensão (WebTech, Robótica
  nas Escolas, Inclusão Digital 60+, Dados Abertos) ou tema livre.
- **WebTech:** caminho sugerido, pré-requisitos e frentes com trilhas obrigatórias e pedido de entrada.
- **Cursar:** materiais e entrega por step, aviso de supervisão antes do primeiro envio, refazer sem
  limite, dúvidas, rascunho salvo, meta semanal com lembrete, prazo em Tarefas e revisão de colegas.
  Iniciar pode criar um projeto com os steps como metas.
- **Remix** (só com permissão, com crédito ao autor) e **denúncia** de trilha pública; a Moderação é uma
  proposta.
- **Conquistas:** certificados com data, link do Projeto Final e PDF; insígnias; horas de extensão para
  validação; portfólio público.

**Professor:** trilhas alheias da sua disciplina abrem só em pré-visualização e não entram em Cursando.
Pode recomendá-las à turma. O selo "Feita pelo professor" refere-se a quem **criou** a trilha.

**Tela de cursar:** largura total, steps à esquerda. No computador o menu de módulos abre por padrão e
empurra a página (seta fecha, ☰ reabre); no celular é uma gaveta fechada.

### Trilha gamificada

- Alternador **Normal | Gamificada** no Cursar e no plano da trilha. Sempre abre em Normal e a escolha
  não é salva; trocar não apaga o que foi preenchido.
- O caminho sobe de "Início" até o Projeto Final e o certificado no topo, centrado no step atual. Cada nó
  mostra número ou ícone e um selo de estado; clicar abre o resumo ou explica o bloqueio.
- **XP:** 10 por step aprovado e 30 no final. Sem vidas, ranking, ofensiva ou punição.
- **Aparência opcional:** tema, cenário, formato, mensagem final e ícone por step.
- Comemora quando a aprovação acontece no Cursar; respeita `prefers-reduced-motion`. Pré-visualização não
  emite certificado.

## Arquitetura

São 12 páginas sem bibliotecas, build ou servidor; o `localStorage` é o único banco. Autenticação,
autorização, Canvas, IA, Mensagens e Tarefas são simulados. As únicas chamadas externas são Google Fonts
e vídeos do YouTube.

**Restrições:** funcionar em `file://` (sem ES modules nem `fetch`); visual fiel ao Vértice
(`assets/tokens.css` é cópia de `src/app/design-system.css`, **não editar à mão**); temas claro, escuro e
Clássico só por variáveis; celular (RF-062); acessibilidade. A fidelidade da experiência vem antes de
manutenção, desempenho e robustez.

### Módulos

Carga em ordem, com dependência de mão única:
`data.js → catalogo.js → app.js → caminho.js → script inline da página`.

| Arquivo em `assets/` | Responsabilidade |
|---|---|
| `data.js` | Semente (`window.VTX_DATA`): pessoa, turmas, trilhas, matrículas, correções, links |
| `catalogo.js` | Disciplinas, extensão e ajustes em camadas na semente; 26 trilhas e 123 steps no total |
| `app.js` | Núcleo (`window.VTX`): estado, abas, regras, componentes, shell, Painel da demo |
| `caminho.js` | `VTX.caminho`: gamificada; usado em criar, cursar, editor e trilha |
| `tokens.css` → `app.css` → `caminho.css` → `cursar.css` | Tokens, componentes, gamificada e leitor de curso (`body.cursar`) |

Interface de `window.VTX`:
- **estado:** `state`, `save`, `allTrails`, `trailById`, `ownTrail`, `normalizeStep`
- **domínio:** `stepStates`, `currentStepIndex`, `progress`, `isDone`, `missingPrereqs`, `certificates`, `insignias`, `realEnrollment`
- **acesso:** `hasAccess`, `isTeacherOf`, `isBanned`, `contextOf`
- **UI:** `shell`, `hero`, `subnav`, `trailCard`, `materialView`, `modal`, `toast`, `notFound`
- **utilidades:** `esc`, `md`, `isUrl`, `readFile`, `param`, `icon`, `$`, `$$`
- **demo:** `demoAction(rótulo, ação, quando)`, `refreshDemo`

### Telas

A tela é definida pela URL; `id` desconhecido cai em `VTX.notFound()`.

| Página `.html` | Papel | Parâmetros | Requisitos |
|---|---|---|---|
| `index` | Minhas Trilhas | — | RF-054, US-022 |
| `explorar`, `colecao` | Catálogo e coleções | `tipo`; `disc`, `ext` | UC-017, RF-051, RF-055, RF-056 |
| `trilha` | Detalhe, início, convite, remix, denúncia | `id`, `convite` | UC-017, UC-019, RF-058 |
| `cursar` | Execução e entregas | `id`, `step`, `novo` | UC-014, RF-048 a RF-050, RNF-007 |
| `criar`, `editor` | Briefing, steps e publicação | `disc`, `ext`; `id`, `tab`, `step`, `nova`, `propor` | UC-013, RF-043 a RF-046 |
| `supervisao` | Acompanhamento, correção e acesso | `id`, `tab` | UC-015, UC-016, UC-018 |
| `conquistas` | Certificados e portfólio | `cert`, `publico` | além do brief |
| `moderacao` | Denúncias | — | UC-019, Q-006 |
| `projeto`, `widget` | Projeto da trilha e widget do dashboard | `id` | UC-020, RF-060, RF-018, US-027 |

```mermaid
flowchart LR
    widget --> index --> explorar --> colecao --> trilha --> cursar
    index --> criar --> editor --> supervisao
    index --> cursar
    editor --> cursar --> conquistas
    cursar --> projeto
    cursar --> supervisao
```

### Renderização

`VTX.shell()` monta a moldura em volta de `#main`; `render()` reescreve o `innerHTML`; ouvintes delegados
no `document` leem `data-*`, mudam `state`, chamam `save()` e renderizam de novo. O caminho preserva a
rolagem, e Normal/Gamificada troca só por CSS (`data-modo`, `.so-normal`/`.so-game`) para não perder o
formulário. Temas usam `data-theme` e `data-palette` (sem tema, segue o sistema).

| Evento | Origem | Efeito |
|---|---|---|
| `vtx:change` | chave de IA ou outra aba | telas com `render()` se redesenham |
| `vtx:sync` | outra aba | telas sem `render()`, ou com trilha excluída, recarregam |
| `vtx:modo` | alternador | caminho rola ao step atual |

## Dados e persistência

Modelo (os campos principais):

- **Trilha:** `kind` (disciplina, extensao, livre), `visibility` (publica, privada, turma), `status`
  (rascunho, publicada), `owner`, `finalProject`, `prereqs`, `look`, `steps[]`.
- **Step:** `delivery` (arquivo, link, texto, quiz), `grading` (manual, quiz, ia, pares), `iaPayer`
  (criador, participante), `doc` (markdown), `materials[]`, `quiz[]`, `final`.
- **Material:** `type` (texto, video, link, arquivo), `url`, `dataUrl` (até 600 KB).
- **Matrícula:** `status` por step, `attempts`, `feedback`, `preview`, `project`, `doneAt`.

Chaves do `localStorage`: `vtx-trilhas-demo-v5` (estado em JSON), `vtx-theme` e `vtx-palette`. Trilhas
**de terceiros** vêm sempre do código; as **próprias** são copiadas para `state.ownTrails` e só voltam à
semente com Reiniciar demo. Mudança incompatível de formato exige subir a versão da chave; não há migração.

| Estado | Conteúdo | Escrito por |
|---|---|---|
| `ownTrails` | trilhas próprias | criar, editor, trilha |
| `enrollments` | matrículas por trilha | trilha, cursar, supervisao, editor |
| `submissions`, `drafts`, `corrections`, `tasks`, `privacyAck` | entregas, rascunhos, fila, prazos, aviso aceito | cursar (supervisao resolve a fila) |
| `participants`, `removed`, `banned`, `links`, `requests` | acesso, por trilha | supervisao, trilha |
| `questions` | dúvidas por step | cursar, supervisao |
| `peerQueue`, `peerDone` | revisões entre pares | cursar |
| `remixIn`, `remixOut`, `recommendations`, `reports` | remix, recomendações, denúncias | trilha, supervisao, moderacao |
| `messages`, `hours`, `frontRequests`, `aiKey` | avisos, horas, frentes, chave simulada | supervisao, conquistas, colecao, painel |

`aiKey` é só um booleano; nenhuma chave real é pedida ou guardada, e deve continuar assim.

**Várias abas:** antes de gravar e a cada evento `storage`, `app.js` faz uma junção de três vias (última
versão vista, memória e armazenamento). Listas são unidas por `id`; no mesmo campo, vence quem grava. Os
objetos mudam no lugar, pois as páginas guardam referências. O que foi digitado é preservado; tela com
arquivo escolhido não é redesenhada; reiniciar a demo recarrega as outras abas.

## Regras de domínio

```mermaid
stateDiagram-v2
    [*] --> bloqueado
    bloqueado --> atual : anterior aprovado ou IA pendente
    atual --> aprovado : quiz correto
    atual --> reprovado : quiz errado
    atual --> aguardando : manual ou pares
    atual --> ia_pendente : IA
    aguardando --> aprovado : dono ou maioria aprova
    aguardando --> reprovado : dono reprova
    ia_pendente --> aprovado : IA responde
    reprovado --> atual : nova tentativa
```

`bloqueado` e `atual` não são gravados: `stepStates()` os calcula.

1. Um step abre quando os anteriores estão `aprovado` ou `ia-pendente` (RF-048, RF-049).
2. A trilha só conclui com o último step aprovado.
3. Progresso, XP, certificados e insígnias são derivados; só `doneAt` é gravado, uma vez. `ia-pendente`
   libera o caminho, mas não soma progresso nem XP.
4. Dono e professor usam matrícula `preview`, ignorada por `realEnrollment()`.
5. Acesso: dono, pública publicada, turma da qual participa ou já matriculado.
6. Catálogo: publicadas, não privadas, com acesso e não ocultadas pela moderação.
7. O último step é sempre o Projeto Final; conteúdo de IA exige aceite (RF-045).

**Entrega:** a primeira em trilha alheia exige o aceite do aviso de supervisão. Quiz corrige na hora; IA
responde em 1,8 s (simulado) ou, sem chave do participante, fica pendente; manual e pares aguardam. Em
trilhas alheias, quem decide é o Painel da demo.

**Links** (`?convite=código`): `convite` entra direto, `pedido` exige aprovação, e ambos podem ser
cancelados. Remover guarda o progresso; banir o apaga e impede a volta. Em trilhas de terceiros sem
links, qualquer código vale.

## Segurança e qualidade

- Texto de usuário passa por `esc()`; `md()` escapa antes de formatar; `isUrl()` só aceita `http(s)`.
  **Com dados compartilhados isso não basta:** `coverImg` não é escapado, `materialView()` não revalida a
  URL e há toasts que dependem do chamador.
- Não há autorização: as regras rodam no cliente e apenas documentam a intenção.
- O portfólio público mostra só o que foi concluído; o aviso de supervisão cumpre RNF-007.
- Estados têm texto e ícone além da cor; modais têm nome, prendem o foco e fecham com Escape.
- Cota cheia e `id` inválido são tratados, mas um erro de renderização deixa a tela em branco.

## Decisões

| Decisão | Motivo | Custo aceito |
|---|---|---|
| Sem build nem bibliotecas | Duplo clique e envio em zip | Sem componentes ou tipos |
| Globais em IIFE | ES modules não rodam em `file://` | A ordem dos scripts é um contrato |
| Uma página por tela, estado na URL | Espelha as rotas do app | Shell remontado a cada página |
| `localStorage` separado da semente | Atualizar conteúdo sem apagar o criado | Sem migração; junção de abas própria |
| Estado derivado | Progresso nunca diverge | Recálculo a cada render |
| Pré-visualização como matrícula marcada | Reusa a execução | Consumidores precisam filtrar |
| Gamificada só como apresentação | Não duplicar regras | Preferência não persiste |
| Simulações no Painel da demo | Interface avaliada limpa | É preciso conhecer o painel |
| Tokens copiados do app | Fidelidade visual | Sincronização manual |
| Semente em camadas | Evoluir sem trocar `id`s | Trilha final espalhada |

## Limitações

- Sem testes automatizados; comece pelas regras de domínio e pela junção de abas, que não é transacional.
- Scripts inline grandes (`editor`, `supervisao`) e regras repetidas (filtro do catálogo, construtores de
  steps).
- IA, Canvas, Mensagens e Tarefas simulados: links não expiram, `messages` não tem tela e o prazo só
  aparece como selo no step.
- Arquivos acima de cerca de 600 KB guardam só o nome. Jogos educativos e envio de vídeo estão fora do brief.
- Em aberto: Q-006 (moderação), Q-007 (selo após o semestre), Q-008 (validade dos links), Q-012 (metas e
  prazos) e Q-016 (critério de "mais popular").

## Do protótipo ao produto

O comportamento atravessa; o código não.

| Protótipo | Vértice (Next.js + Supabase) |
|---|---|
| `localStorage` e semente | Postgres com RLS e autoria; Realtime onde houver colaboração |
| `enrollments.status` | Entregas e tentativas; estado do step derivado |
| Regras e acesso no cliente | Servidor com testes, RLS e papéis vindos do Canvas |
| `aiKey` | Chave no Vault, **write-only**; correção assíncrona no servidor |
| `dataUrl` | Armazenamento de arquivos com validação no servidor |
| `md()`, `esc()` | Biblioteca mantida de sanitização |
| Painel da demo | Não existe |

O repositório principal é orientado a specs e ainda não tem uma de Trilhas: escreva
`specs/capabilities/trilhas.md`, atualize `specs/contracts/supabase-schema.md` e registre em ADR
conclusão, concorrência e moderação **antes do código**.

## Como evoluir

- **Tela:** copie `moderacao.html`, mantenha a ordem dos scripts, chame `VTX.shell()` e inclua em `subnav()`.
- **Regra ou estado:** escreva em `app.js`, prefira derivar; campo novo entra em `seed()`.
- **Trilha:** edite `catalogo.js` sem trocar `id` de step, pois há progresso salvo nele.
- **Cor:** use um token; novos tokens nascem no design system do app.
- **Antes de entregar:** claro e escuro, 375 px, teclado, console, `file://`, servidor local e duas abas.

## Glossário

- **Coleção:** trilhas de uma disciplina ou de um projeto de extensão.
- **Frente:** subequipe da WebTech com trilhas obrigatórias para entrada.
- **Remix:** cópia editável de uma trilha, com permissão e crédito ao autor.
- **Pré-visualização:** teste por dono ou professor, sem contar como participante.
