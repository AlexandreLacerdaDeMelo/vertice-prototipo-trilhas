# Vértice · Protótipo do módulo Trilhas

Site estático (HTML, CSS e JavaScript puros) que simula o módulo **Trilhas** do Vértice com o Design
System **Bento verde** da branch `feat/cursos-aluno-design-system`, seguindo o Product Brief 1.0 do Iago
(UC-013 a UC-021, US-018 a US-027, RF-043 a RF-060).

Uma **trilha** é uma sequência de **steps**. Cada step pede uma **entrega**, e o último é o **Projeto
Final**. Todos os dados são fictícios, e o que você cria fica salvo só no seu navegador.

Este é o documento único do protótipo:

- **Para usar:** [como abrir](#como-abrir), [roteiro de demonstração](#roteiro-de-demonstração),
  [o que dá para fazer](#o-que-dá-para-fazer), [trilha gamificada](#trilha-gamificada),
  [painel da demo](#painel-da-demo) e [limites](#limites-da-demo).
- **Para entender e evoluir:** [visão geral](#1-visão-geral), [módulos](#4-estrutura-de-módulos),
  [telas](#5-mapa-de-telas), [dados](#6-modelo-de-dados), [regras](#7-regras-de-domínio),
  [decisões](#10-decisões-de-arquitetura), [riscos](#11-limitações-e-dívida-técnica) e
  [caminho para o produto](#12-do-protótipo-ao-produto).

## Como abrir

Dê duplo clique em `index.html`. Não precisa instalar nada nem rodar servidor. Se preferir servir
localmente:

```
python -m http.server 5517
```

e acesse http://localhost:5517.

Para recomeçar com os dados de exemplo, use **Painel da demo → Reiniciar demo**.

## Quem é você na demo

A pessoa logada é sempre **Alexandre Lacerda**, que é **professor** em AED II e **aluno** em outras duas
turmas. Assim dá para ver os dois papéis sem trocar de conta. Duas trilhas são dela: a de AED II e
"Fotografia com celular".

## Roteiro de demonstração

1. **Minhas Trilhas**: continue de onde parou em "Backend + Banco de Dados".
2. **Cursar**: envie uma entrega e use o **Painel da demo** para aprovar ou reprovar.
3. **Gamificada**: ligue no alternador e suba a trilha até o certificado.
4. **Criar trilha**: preencha o briefing, monte os steps no editor e publique.
5. **Pré-visualizar** a sua trilha, envie uma entrega e corrija-a na **Supervisão**.
6. **Explorar** o catálogo, abra a coleção da WebTech e veja as frentes e pré-requisitos.
7. **Conquistas**: abra um certificado e o portfólio público.

## O que dá para fazer

### Como criador

- **Criar trilha** (`criar.html`): briefing com o lugar onde ela mora (disciplina, com turma do Canvas
  opcional, projeto de extensão ou tema livre), capa (seis padrões ou imagem enviada), objetivo,
  Projeto Final, perguntas de enriquecimento, visibilidade e modo do copiloto de IA. A trilha nasce
  como **rascunho**.
- **Editor** (`editor.html`), para cada step:
  - título, resumo e ordem; adicionar, mover e excluir;
  - **documentação** com barra de formatação e alternância Escrever/Visualizar;
  - **materiais**: textos formatados, **vídeo por link** (o YouTube aparece embutido), links e
    **upload de arquivos** (arrastar e soltar; vídeo é recusado), além de uma biblioteca para
    reaproveitar materiais;
  - **entrega**: arquivo, link, texto ou quiz, com instruções;
  - **correção**: manual, por IA (chave do criador ou do participante, com critérios), **quiz com
    gabarito** ou **revisão entre pares** (2 ou 3 colegas);
  - **copiloto de IA**: propor steps, redigir a documentação, roteiro de vídeo, gerar questões e
    sugerir critérios. Cada sugestão só entra depois que você aceita.
- **Configurações**: briefing, visibilidade, vínculo, coautores, horas de extensão, pedidos de remix,
  voltar para rascunho e excluir.
- **Publicar** confere com uma checklist o que falta.
- **Pré-visualizar**: cursar a própria trilha; as entregas manuais caem na sua fila de correção.
- **Supervisão**:
  - participantes: step, progresso, entregas, tentativas, reprovações, último acesso e envio de aviso;
  - correções com retorno, que vai para Mensagens;
  - dúvidas por step e análise (funil e onde as pessoas travam);
  - acesso: links de convite ou com pedido, aprovação de pedidos, pedidos de remix, remover e banir.

### Como participante

- **Explorar** o catálogo com busca (tecla `/`), filtros e destaques, em três fluxos: *Disciplinas do
  campus* (10 disciplinas), *Extensão universitária* (WebTech, Robótica nas Escolas, Inclusão Digital
  60+ e Dados Abertos) e *Tema livre*.
- **Coleções** (`colecao.html?disc=…` ou `?ext=…`): as trilhas de uma disciplina ou projeto. A da
  **WebTech** tem caminho sugerido e **frentes** com trilhas obrigatórias e pedido de entrada.
- **Iniciar** uma trilha, com a opção de criar um projeto a partir dela (`projeto.html`). Algumas
  trilhas têm **pré-requisitos**.
- **Cursar** (`cursar.html`): progresso, documentação, materiais e entrega por step; aviso de
  supervisão antes do primeiro envio; reprovar e refazer sem limite; correção por IA pendente que não
  trava o avanço; dúvidas, rascunho salvo enquanto escreve, meta semanal com lembrete, prazo em
  Tarefas e revisão das entregas de colegas.
- **Remix**: só com permissão do autor; a cópia guarda o crédito ao original.
- **Denunciar** uma trilha pública. A fila de **Moderação** é uma proposta (Q-006 em aberto).

### Conquistas

Certificado de cada trilha concluída, com a data da conclusão, link para o Projeto Final e versão para
salvar em PDF; insígnias; horas de extensão para enviar à coordenação; portfólio público.

### Professores

Em disciplinas em que você leciona, trilhas de outros autores abrem só em **pré-visualização como
professor**: dá para testar, mas não entram em Cursando. Professores podem **recomendar** trilhas à
turma. O selo "Feita pelo professor" indica quem **criou** a trilha.

## Tela de cursar

- Ocupa a largura toda, como um leitor de curso: steps à esquerda e conteúdo do step ao lado.
- No computador, o menu de módulos já vem aberto e **empurra** a página; a seta fecha e o botão ☰
  reabre. No celular ele é uma gaveta que começa fechada.

## Trilha gamificada

- **Alternador "Normal | Gamificada"** no Cursar e em "Plano da trilha". **Toda trilha abre em
  Normal**; a escolha não fica salva. Trocar não recarrega a página nem perde o que foi preenchido.
- **O caminho é uma subida**: começa em "Início", na base da montanha, e sobe step a step até o Projeto
  Final e o **prêmio no topo, o certificado**. A janela rola e se centra no step atual; o botão "Ir ao
  step atual" volta para ele.
- O número ou ícone do step fica no centro do nó e o estado (check, relógio, brilho, x, cadeado) em um
  selo no canto. Clicar em um nó abre um cartão com o resumo; um nó bloqueado explica o que falta.
- **XP**: 10 por step aprovado e 30 no Projeto Final. Não há vidas, ranking, ofensiva nem punição.
- **Aparência** (opcional, em Criar trilha e em Editor › Configurações): tema, cenário, formato e
  mensagem de conclusão, com prévia ao vivo. O **ícone de cada step** é escolhido no editor.
- A comemoração aparece quando a aprovação acontece no Cursar. Com `prefers-reduced-motion`, não há
  animações.
- Na pré-visualização de dono e professor o certificado não é emitido.
- As trilhas têm de 1 a 10 steps; 3 e 4 são os tamanhos mais comuns.

## Painel da demo

O botão **Painel da demo** concentra tudo o que é simulação, para a interface avaliada ficar limpa.
Ele pisca quando há algo para simular na tela.

| Controle | Para quê |
|---|---|
| Tenho chave de IA | Liga o copiloto e a correção por IA |
| Paleta Clássico | Troca o verde pelo azul e laranja |
| Dono aprova ou reprova a entrega | Corrige em trilhas de outras pessoas |
| Um colega revisa a entrega | Avança a revisão entre pares |
| Um convidado entra por este link | Testa os links de acesso |
| O autor responde, aprova ou recusa remix | Completa fluxos que dependem de outra pessoa |
| Liderança aceita, coordenação valida horas | Fecha os fluxos de extensão |
| Reiniciar demo | Volta aos dados de exemplo |

## Limites da demo

- Arquivos acima de cerca de 600 KB guardam só o nome; o navegador tem pouco espaço.
- A IA é simulada, com textos-modelo. Canvas, Mensagens e Tarefas também.
- Jogos educativos e envio de vídeo ficam fora, como manda o brief.
- Pontos marcados "a definir": Q-006 (moderação), Q-007 (selo após o semestre), Q-008 (validades dos
  links), Q-012 (metas que vêm da trilha) e Q-016 (critério de "mais popular").

---

# Arquitetura

Como o protótipo é feito, por que e o que muda no produto real. As contagens de linhas valem para
dezembro de 2026. Quando o documento e o código divergirem, o código manda: corrija o documento no
mesmo commit.

## 1. Visão geral

O protótipo simula o módulo **Trilhas**: cada trilha é uma sequência de **steps**, cada step pede uma
**entrega**, e o último é o **Projeto Final**. Ele existe para **validar o produto** (Product Brief 1.0,
UC-013 a UC-021) antes de qualquer código no Vértice real.

É um site de 12 páginas em HTML, CSS e JavaScript sem bibliotecas, sem build e sem servidor. O
navegador é o único ambiente de execução e o `localStorage` é o único banco.

**Não é** um MVP nem a base do código de produção. Não há autenticação, autorização, Canvas, IA nem
rede própria: tudo isso é simulado.

## 2. Restrições e atributos de qualidade

| # | Restrição ou meta | Consequência no código |
|---|---|---|
| R1 | Abrir por duplo clique (`file://`) | Sem ES modules, sem `fetch`, scripts clássicos em ordem fixa |
| R2 | Sem dependências nem build | Templates em string, ícones SVG embutidos, markdown próprio |
| R3 | Parecer o Vértice (Design System Bento) | `assets/tokens.css` é cópia de `src/app/design-system.css`; **não editar à mão** |
| R4 | Temas claro, escuro e paleta Clássico | Cores só por variáveis `--ds-*` e `--b-*` |
| R5 | Usável no celular (RF-062) | Quebras de layout entre 640 e 1100 px; no celular as tabelas viram cartões |
| R6 | Acessibilidade | Alternativa textual aos estados por cor, teclado, `prefers-reduced-motion` |
| R7 | Dados fictícios | Aviso "Protótipo · dados fictícios" no topo de todas as telas |

Prioridade entre atributos: **fidelidade da experiência** > facilidade de mudar > desempenho >
robustez. Segurança e concorrência ficam deliberadamente fora (ver [9](#9-preocupações-transversais)).

## 3. Contexto

```mermaid
flowchart LR
    U(["Pessoa avaliando<br/>(dono do produto, time)"])
    subgraph B["Navegador"]
        P["Protótipo Trilhas<br/>HTML + CSS + JS"]
        LS[("localStorage")]
    end
    GF["Google Fonts"]
    YT["youtube-nocookie.com"]
    SIM["Canvas · IA · Mensagens ·<br/>Tarefas · autenticação"]

    U -->|usa| P
    P <-->|lê e grava| LS
    P -.->|fontes; sem rede usa fontes do sistema| GF
    P -.->|vídeo embutido em materiais| YT
    P -. "simulados, sem integração" .- SIM
```

Há uma única pessoa logada, fixa: **Alexandre Lacerda**. Ela é **professor** em AED II e **aluno** em
duas turmas, o que permite demonstrar os dois papéis sem troca de conta. Os demais participantes são
registros de dados, não usuários.

## 4. Estrutura de módulos

### 4.1 Camadas e ordem de carga

```mermaid
flowchart TD
    D["assets/data.js<br/>semente base · window.VTX_DATA"]
    C["assets/catalogo.js<br/>disciplinas, extensão e ajustes na semente"]
    A["assets/app.js<br/>núcleo · window.VTX"]
    G["assets/caminho.js<br/>modo gamificado · VTX.caminho"]
    P["script inline de cada página<br/>renderização e eventos"]
    D --> C --> A --> G --> P
    A --> P
```

A dependência é de mão única: a semente não conhece o núcleo, o núcleo não conhece as páginas.
`caminho.js` só é carregado por `criar`, `cursar`, `editor` e `trilha`.

### 4.2 Responsabilidades

| Arquivo | Linhas | Responsabilidade |
|---|---:|---|
| `assets/data.js` | 188 | Dados fictícios base: pessoa, turmas, trilhas, matrículas, correções, links |
| `assets/catalogo.js` | 346 | 10 disciplinas, 4 projetos de extensão e **mutações em sequência** sobre a semente (v3 a v5) |
| `assets/app.js` | 640 | Estado, persistência, sincronização entre abas, regras de domínio, componentes, shell, painel da demo |
| `assets/caminho.js` | 264 | Alternador, caminho em SVG, XP, prêmio, aparência |
| `assets/tokens.css` | 245 | Tokens Bento (cópia do app) |
| `assets/app.css` | 1851 | Componentes e layout |
| `assets/caminho.css` | 334 | Modo gamificado e temas do caminho |
| `assets/cursar.css` | 80 | Layout de leitor de curso, só em `cursar.html` (escopo `body.cursar`) |

No total, o catálogo tem **26 trilhas e 123 steps** (11 de disciplina, 10 de extensão, 5 de tema
livre); duas trilhas pertencem à pessoa logada (`aed2-biblioteca`, `foto`).

### 4.3 Interface pública do núcleo (`window.VTX`)

| Grupo | Funções |
|---|---|
| Estado | `state`, `save()`, `allTrails()`, `trailById()`, `ownTrail()`, `normalizeStep()` |
| Domínio | `stepStates()`, `currentStepIndex()`, `progress()`, `isDone()`, `missingPrereqs()`, `certificates()`, `insignias()`, `realEnrollment()` |
| Acesso | `hasAccess()`, `isTeacherOf()`, `isBanned()`, `course()`, `discipline()`, `extension()`, `contextOf()` |
| Componentes | `shell()`, `hero()`, `subnav()`, `trailCard()`, `badges()`, `cover()`, `bar()`, `materialView()`, `modal()`, `toast()`, `notFound()` |
| Utilidades | `esc()`, `md()`, `isUrl()`, `youtubeId()`, `readFile()`, `fmtSize()`, `icon()`, `param()`, `uid()`, `clone()`, `$`, `$$` |
| Demo | `demoAction(rótulo, ação, quando)`, `refreshDemo()` |

## 5. Mapa de telas

| Página | Papel | Parâmetros | Grava no estado | Requisitos |
|---|---|---|---|---|
| `index.html` | Minhas Trilhas | — | — | RF-054, US-022 |
| `explorar.html` | Catálogo, busca e filtros | `tipo` | — | UC-017, RF-055, RF-056 |
| `colecao.html` | Trilhas de uma disciplina ou projeto | `disc` ou `ext` | `frontRequests` | RF-051 |
| `trilha.html` | Detalhe, iniciar, convite, remix, denúncia | `id`, `convite` | `enrollments`, `requests`, `participants`, `reports`, `remixOut`, `recommendations`, `ownTrails` | UC-017, UC-019, RF-058 |
| `cursar.html` | Executar steps e entregar | `id`, `step`, `novo` | `enrollments`, `submissions`, `drafts`, `questions`, `corrections`, `tasks` | UC-014, RF-048 a RF-050, RNF-007 |
| `criar.html` | Briefing da trilha | `disc` ou `ext` | `ownTrails` | UC-013, RF-043 |
| `editor.html` | Steps, materiais, correção, publicação | `id`, `tab`, `step`, `nova`, `propor` | `ownTrails` | RF-044 a RF-046 |
| `supervisao.html` | Participantes, correções, dúvidas, análise, acesso | `id`, `tab` | `participants`, `corrections`, `links`, `requests`, `banned`, `removed`, `messages`, `questions`, `remixIn` | UC-015, UC-016, UC-018 |
| `conquistas.html` | Certificados, insígnias, horas, portfólio | `cert`, `publico` | `hours` | extensão além do brief |
| `moderacao.html` | Fila de denúncias (proposta) | — | `reports` | UC-019, Q-006 |
| `projeto.html` | Projeto criado a partir da trilha | `id` | — | UC-020, RF-060 |
| `widget.html` | Widget no dashboard | — | — | US-027, RF-018 |

### Navegação principal

```mermaid
flowchart LR
    W[widget] --> I[index]
    I --> E[explorar] --> CO[colecao] --> T[trilha]
    E --> T
    I --> CR[criar] --> ED[editor]
    I --> CU[cursar]
    T --> CU
    T --> ED
    ED --> CU
    ED --> S[supervisao]
    CU --> S
    CU --> PR[projeto]
    CU --> CQ[conquistas]
    S --> T
    M[moderacao] --> T
```

A identidade da tela vem da URL (`?id=`, `?tab=`), então qualquer estado navegável pode ser
compartilhado como link local. Um `id` desconhecido cai em `VTX.notFound()`.

## 6. Modelo de dados

### 6.1 Entidades

```mermaid
erDiagram
    TRILHA ||--o{ STEP : "ordena"
    STEP ||--o{ MATERIAL : "tem"
    STEP ||--o{ QUESTAO : "quiz"
    TRILHA ||--o| MATRICULA : "da pessoa logada"
    TRILHA ||--o{ PARTICIPANTE : "das trilhas próprias"
    TRILHA ||--o{ CORRECAO : "pendente"
    TRILHA ||--o{ LINK : "acesso"
    TRILHA ||--o{ PEDIDO : "acesso"
    TRILHA ||--o{ DENUNCIA : "moderação"
    STEP ||--o{ DUVIDA : "tem"

    TRILHA {
        string id
        string kind "disciplina | extensao | livre"
        string visibility "publica | privada | turma"
        string status "rascunho | publicada"
        boolean owner "é da pessoa logada"
        string finalProject
        object look "aparência gamificada, opcional"
        array prereqs
    }
    STEP {
        string id
        string delivery "arquivo | link | texto | quiz"
        string grading "manual | quiz | ia | pares"
        string iaPayer "criador | participante"
        string doc "markdown"
        boolean final
    }
    MATERIAL {
        string type "texto | video | link | arquivo"
        string url
        string dataUrl "até 600 KB"
    }
    MATRICULA {
        map status "stepId para estado"
        map attempts
        map feedback
        boolean preview
        boolean project
        string doneAt
    }
```

### 6.2 Persistência

| Chave do `localStorage` | Conteúdo |
|---|---|
| `vtx-trilhas-demo-v5` | Objeto de estado inteiro, em JSON |
| `vtx-theme` | `light` ou `dark`; sem ela, segue o sistema |
| `vtx-palette` | `classico` quando ligada |

O modo Normal/Gamificada **não** é persistido: toda página abre em Normal.

A regra central de persistência é a **separação entre semente e estado**:

- **Trilhas de terceiros** vêm sempre do código. Editar `data.js` ou `catalogo.js` aparece no próximo
  carregamento.
- **Trilhas próprias** são copiadas para `state.ownTrails` na primeira execução e passam a ser
  donas de si. Mudanças na semente delas só aparecem depois de **Reiniciar demo**.
- O sufixo `-v5` é a única forma de migração: ao mudar o formato do estado de modo incompatível,
  suba a versão. Os dados antigos são abandonados, não convertidos.

`save()` grava o objeto inteiro e avisa com um toast se a cota estourar.

### 6.2.1 Várias abas

Cada aba mantém o estado na memória. Para uma não apagar o que a outra gravou, `app.js` faz uma
**junção de três vias** entre a última versão vista (`base`), a memória (`mine`) e o armazenamento
(`theirs`), antes de cada gravação e a cada evento `storage`:

- quem mudou um valor vence; se as duas abas mudaram o **mesmo** campo, vence quem está gravando;
- listas de registros são unidas por `id` (ou trilha e step), preservando inclusões e exclusões;
- os objetos são alterados **no lugar**, porque as páginas guardam referências a eles.

Depois da junção, as telas com `render()` se redesenham sem perder o que foi digitado, e as demais
recarregam. Uma tela com arquivo já escolhido não é redesenhada. **Reiniciar demo** em uma aba
recarrega as outras.

### 6.3 Chaves do estado

| Chave | Forma | Escrita por |
|---|---|---|
| `ownTrails` | `Trilha[]` | criar, editor, trilha (remix) |
| `enrollments` | `{trailId: Matrícula}` | trilha, cursar, supervisao (correção de pré-visualização), editor (exclusão) |
| `submissions` | `{trailId: {stepId: resumo}}` | cursar |
| `drafts` | `{"trailId:stepId": texto}` | cursar |
| `corrections` | `Correção[]` | cursar (cria), supervisao (resolve) |
| `participants`, `removed`, `banned` | `{trailId: Participante[]}` | supervisao, trilha (entrada por convite) |
| `links`, `requests` | `{trailId: []}` | supervisao, trilha |
| `questions` | `{trailId: {stepId: Dúvida[]}}` | cursar, supervisao |
| `peerQueue`, `peerDone` | `Revisão[]`, `number` | cursar |
| `remixIn`, `remixOut` | pedidos recebidos e enviados | supervisao, trilha |
| `recommendations` | `[]` | trilha (professor) |
| `reports` | `Denúncia[]` | trilha, moderacao |
| `tasks`, `messages` | `[]` | cursar; supervisao (ninguém lê `messages`) |
| `hours`, `frontRequests` | `{id: situação}` | conquistas; colecao |
| `privacyAck`, `aiKey` | `{trailId: true}`, `boolean` | cursar; painel da demo |

`aiKey` é um **booleano** que simula "há chave cadastrada". Nenhuma chave real é pedida nem guardada,
e isso deve continuar assim.

## 7. Regras de domínio

### 7.1 Estados de um step

```mermaid
stateDiagram-v2
    [*] --> bloqueado
    bloqueado --> atual : step anterior aprovado ou IA pendente
    atual --> aprovado : quiz correto
    atual --> reprovado : quiz errado
    atual --> aguardando : entrega manual ou por pares
    atual --> ia_pendente : entrega corrigida por IA
    aguardando --> aprovado : dono ou maioria dos pares aprova
    aguardando --> reprovado : dono reprova
    ia_pendente --> aprovado : IA responde
    reprovado --> aprovado : nova tentativa
    reprovado --> aguardando : nova tentativa
    reprovado --> ia_pendente : nova tentativa
    aprovado --> [*]
```

`ia_pendente` corresponde a `'ia-pendente'` no código. Os estados `bloqueado` e `atual` nunca são
gravados: `stepStates(t)` os **calcula** a partir de `enrollment.status`.

### 7.2 Invariantes

1. **Avanço:** um step abre quando todos os anteriores estão `aprovado` ou `ia-pendente`
   (RF-048, RF-049).
2. **Conclusão:** a trilha só conclui com o **último** step `aprovado`. IA pendente não conclui.
3. **Derivar, não armazenar:** progresso, step atual, XP (10 por step, 30 no final), certificados e
   insígnias são recalculados a cada renderização. Não há contador que possa dessincronizar. A única
   exceção é a **data de conclusão** (`doneAt`), registrada uma vez quando a matrícula é gravada concluída.
4. **Progresso só conta aprovação:** `ia-pendente` libera o caminho, mas não soma em `progress()` nem em XP.
5. **Pré-visualização não é cursar:** dono e professor da disciplina recebem uma matrícula marcada
   `preview`, ignorada por `realEnrollment()`. Não entra em Cursando, certificados nem participantes.
6. **Professor:** quem leciona uma turma da disciplina só pré-visualiza trilha alheia daquela disciplina.
7. **Acesso** (`hasAccess`): dono, pública e publicada, turma da qual participa, ou já matriculado.
8. **Catálogo:** publicadas, não privadas, com acesso e sem denúncia decidida como `ocultar`.
9. **Projeto Final:** o editor mantém a marca `final` sempre no último step.
10. **IA é opt-in:** nada gerado entra na trilha sem "Aceitar" (RF-045).

### 7.3 Fluxo de entrega

```mermaid
sequenceDiagram
    actor P as Participante
    participant C as cursar.html
    participant N as app.js
    participant S as Supervisão
    P->>C: envia entrega
    C->>C: valida o tipo (arquivo, link, texto, quiz)
    opt primeiro envio em trilha alheia
        C->>P: aviso de supervisão (RNF-007)
        P->>C: aceita
    end
    C->>N: grava tentativa e resumo, save()
    alt quiz
        C->>C: compara com o gabarito
        C-->>P: aprovado ou reprovado na hora
    else IA com chave disponível
        C->>C: temporizador de 1,8 s (simulado)
        C-->>P: aprovado com retorno
    else IA sem chave
        C-->>P: pendente, próximo step liberado
    else manual
        C-->>P: aguardando correção
        S->>N: aprova ou reprova
    else pares
        C-->>P: aguardando 2 ou 3 revisões
    end
```

Em trilhas de terceiros não existe dono real para corrigir: a decisão vem do **Painel da demo**.

### 7.4 Controle de acesso por link

Um link (`trilha.html?id=…&convite=código`) é do tipo `convite` (entra direto) ou `pedido` (o dono
aprova). Cancelar desativa o link. **Remover** guarda o progresso em `removed`; **banir** zera e
bloqueia o retorno. Em trilhas de terceiros, que não têm links cadastrados, qualquer código vale.

## 8. Apresentação

### 8.1 Padrão de renderização

Cada página segue o mesmo ciclo:

1. `VTX.shell(módulo)` monta topo, menu lateral, fundo e painel da demo em volta de `#main`.
2. `render()` reconstrói o HTML da tela em string e atribui a `#main.innerHTML`.
3. Ouvintes **delegados no `document`**, registrados uma única vez, leem atributos `data-*`.
4. Uma ação muda `state`, chama `save()` e chama `render()` de novo.

É um fluxo unidirecional (estado → tela → evento → estado) sem DOM virtual. O custo é perder foco e
rolagem a cada render; por isso o caminho gamificado usa `keepScroll()`/`restoreScroll()` e a troca
Normal/Gamificada é feita **só por CSS**, sem renderizar, para não apagar o formulário preenchido.

Eventos entre módulos:

| Evento | Emitido por | Efeito |
|---|---|---|
| `vtx:change` | painel da demo (chave de IA) e sincronização entre abas | telas com `render()` se redesenham; o painel se atualiza |
| `vtx:sync` | sincronização entre abas | telas sem `render()` recarregam; editor e supervisão recarregam se a trilha foi excluída |
| `vtx:modo` | alternador | caminho rola até o step atual |

### 8.2 Modo gamificado

É **somente apresentação**: lê `stepStates()` e `currentStepIndex()` e não grava progresso. O atributo
`data-modo` no `<html>` alterna `.so-normal` e `.so-game`. A aparência opcional fica em `trail.look`
(tema, cenário, formato, mensagem) e `step.icon`; valores desconhecidos caem no padrão.

### 8.3 Temas e layout

`data-theme` e `data-palette` no `<html>` trocam os tokens; sem `data-theme`, vale
`prefers-color-scheme`. A ordem das folhas é `tokens → app → caminho → cursar`, da mais genérica para
a mais específica.

`cursar.html` usa um layout próprio: largura total e menu de módulos que **empurra** o conteúdo.
No computador (≥ 901 px) ele abre por padrão, com uma seta para fechar. No celular é uma gaveta fechada.

## 9. Preocupações transversais

**Segurança.** Todo texto de usuário passa por `esc()` antes de entrar no HTML, e `md()` escapa
primeiro e formata depois. URLs digitadas são validadas por `isUrl()` (só `http` e `https`). Como os
dados nunca saem do navegador de quem os criou, o risco atual é baixo. **Isso deixa de valer no
primeiro dado compartilhado:** `cover()` interpola `coverImg` sem escapar, `materialView()` não
revalida o esquema da URL e há toasts que dependem de o chamador escapar.

**Autorização.** Não existe. Qualquer pessoa abre `moderacao.html`, e as regras de acesso rodam no
cliente. Elas documentam a **intenção**, não a protegem.

**Privacidade.** O aviso de supervisão antes do primeiro envio (RNF-007) está implementado. O
portfólio público (`?publico=1`) mostra só o que foi concluído.

**Acessibilidade.** Estados têm texto e ícone além da cor, há `aria-current`, `aria-pressed` e
`role="progressbar"`, e as animações respeitam `prefers-reduced-motion`. Os modais têm nome acessível, prendem o foco e fecham com Escape.

**Erros.** Cota cheia e `id` desconhecido são tratados. Não há tratamento global de exceção: um erro
de renderização deixa a tela em branco.

**Desempenho.** O volume de dados é pequeno e o render completo é imperceptível. O ponto caro é o
fundo de pontos, que só anima enquanto o ponteiro se move.

## 10. Decisões de arquitetura

| # | Decisão | Motivo | Custo aceito |
|---|---|---|---|
| D01 | Site estático sem build nem bibliotecas | Abrir por duplo clique e enviar em zip | Sem componentes nem tipos; strings grandes |
| D02 | Globais em IIFE (`VTX`, `VTX_DATA`) | ES modules não funcionam em `file://` | Ordem de `<script>` é contrato implícito |
| D03 | Uma página por tela, estado na URL | Espelha as rotas do app e permite link direto | Shell repetido a cada navegação |
| D04 | `localStorage` com semente separada | Atualizar conteúdo sem apagar o que foi criado | Sem migração; junção entre abas escrita à mão |
| D05 | Estado derivado, nunca gravado | Elimina inconsistência entre progresso e steps | Recalcula a cada render |
| D06 | Pré-visualização é uma matrícula marcada | Reusa toda a execução para dono e professor | Cada consumidor precisa usar `realEnrollment()` |
| D07 | Gamificada é só apresentação, padrão Normal | Não duplicar regras; pedido do produto | A preferência se perde ao recarregar |
| D08 | Simulações no Painel da demo | Não poluir a interface que está sendo avaliada | Quem avalia precisa conhecer o painel |
| D09 | `tokens.css` é cópia fiel do app | Divergência visual fica detectável | Sincronização manual |
| D10 | `catalogo.js` altera a semente em camadas | Evoluir (v3 a v5) sem reescrever nem trocar `id`s | A trilha final não está escrita em lugar único |
| D11 | Layout de cursar escopado em `body.cursar` | Mudar uma tela sem afetar as demais | Mais uma folha de estilo |

## 11. Limitações e dívida técnica

- **Sem testes automatizados.** As regras de [7](#7-regras-de-domínio) são o primeiro candidato: são
  funções quase puras e o resto depende delas. A junção entre abas vem logo depois.
- **Junção entre abas não é transação:** dois campos iguais editados ao mesmo tempo ficam com o da aba
  que gravou por último. No produto, quem resolve isso é o banco.
- **Páginas com script inline grande** (`editor.html` e `supervisao.html`), difíceis de revisar.
- **Regras repetidas:** o filtro de visibilidade do catálogo existe em `explorar.html` e
  `colecao.html`; `data.js`/`catalogo.js` repetem construtores de steps.
- **Simulações incompletas:** a validade do link é gravada, mas nunca expira; `messages` não tem
  tela; a tarefa criada no cursar não aparece em lugar nenhum além do selo no step.
- **Cópia manual dos tokens** pode divergir do app sem aviso.

## 12. Do protótipo ao produto

O protótipo valida comportamento; o código não deve ser portado. O que atravessa:

| No protótipo | No Vértice (Next.js + Supabase) |
|---|---|
| `localStorage` | Postgres com RLS; Realtime onde houver colaboração |
| `state.ownTrails` e semente | Tabelas de trilha, step, material, com autoria |
| `enrollments.status` | Tabela de entregas e tentativas; o estado do step continua **derivado** |
| `stepStates()`, `isDone()` | Regra no servidor, com testes; o cliente só apresenta |
| `hasAccess()`, `isTeacherOf()` | Políticas RLS e checagem no servidor, com papéis vindos do Canvas |
| `state.aiKey` | Chave no Vault, **write-only**; correção por IA como trabalho assíncrono no servidor |
| `dataUrl` de arquivo | Armazenamento de arquivos com validação de tipo e tamanho no servidor |
| `isUrl()`, `md()`, `esc()` | Sanitização de markdown por biblioteca mantida; nada de HTML montado à mão |
| Painel da demo | Não existe |

Pelo fluxo orientado a specs do repositório principal, o primeiro passo **não é código**: ainda não há
spec de Trilhas em `specs/`. A ordem sugerida é:

1. `specs/capabilities/trilhas.md`, usando as invariantes de [7.2](#72-invariantes) como ponto de partida.
2. Atualizar `specs/contracts/supabase-schema.md` com o modelo de [6](#6-modelo-de-dados).
3. ADR para o que aqui foi simplificado: conclusão com data, concorrência e moderação.

### Perguntas em aberto que travam o desenho

| Pergunta | Impacto na arquitetura |
|---|---|
| Q-006: quem modera e o que acontece com a trilha | Papel novo, estados da trilha, auditoria |
| Q-007: selo de professor após o semestre | Selo gravado na publicação ou calculado pelo vínculo atual |
| Q-008: validades do link | Coluna de expiração e checagem no servidor |
| Q-012: metas vindas da trilha e prazo | Acoplamento com Tarefas e Projetos |
| Q-016: critério de "mais popular" | Consulta agregada ou métrica materializada |

## 13. Como evoluir este protótipo

- **Nova tela:** copie o esqueleto de uma página simples (`moderacao.html`), mantenha a ordem dos
  scripts e chame `VTX.shell()`. Para aparecer nas abas, inclua em `subnav()`.
- **Nova regra:** escreva em `app.js`, exponha em `window.VTX` e derive em vez de gravar.
- **Novo campo no estado:** inclua em `seed()`. Se quebrar estados já salvos, suba a versão da chave.
- **Nova trilha:** `catalogo.js`; nunca troque o `id` de um step existente, há progresso salvo nele.
- **Nova cor:** use um token; se não existir, o lugar de criá-lo é o design system do app.
- **Antes de entregar:** confira claro e escuro, 375 px de largura, teclado e console sem erros, por
  `file://` e por servidor local; se mexeu em estado, teste também com duas abas abertas.

## Glossário

| Termo | Significado |
|---|---|
| Trilha | Sequência ordenada de steps que leva a um Projeto Final |
| Step | Unidade com documentação, materiais e uma entrega corrigida |
| Projeto Final | O último step; sua aprovação conclui a trilha |
| Coleção | Trilhas de uma disciplina ou de um projeto de extensão |
| Frente | Subequipe da WebTech com trilhas obrigatórias para entrada |
| Remix | Cópia editável de uma trilha, com permissão e crédito ao autor |
| Pré-visualização | Execução de teste por dono ou professor, sem contar como participante |
