/* Modo "Trilha gamificada": alternador, caminho de nós, cartão do step, XP e aparência.
   Só apresentação: o progresso vem sempre de VTX.stepStates() e VTX.currentStepIndex(). */
(function () {
  const V = window.VTX;
  const { icon, icons, esc, modal, LABEL, $, $$ } = V;
  const root = document.documentElement;
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Alternador Normal | Gamificada ----------
  // Toda trilha abre em Normal; a Gamificada só liga quando a pessoa clica no alternador (não fica salva)
  let current = 'normal';
  root.dataset.modo = current;
  const mode = () => current;
  const toggle = () => `<div class="modo" role="group" aria-label="Visualização da trilha">
    ${[['normal', 'list', 'Normal'], ['gamificada', 'route', 'Gamificada']].map(([k, ic, l]) => `<button type="button" data-modo-btn="${k}" aria-pressed="${mode() === k}">${icon(ic, 'icon-sm')}${l}</button>`).join('')}</div>`;
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-modo-btn]');
    if (!b || b.dataset.modoBtn === mode()) return;
    current = root.dataset.modo = b.dataset.modoBtn;
    $$('[data-modo-btn]').forEach((x) => x.setAttribute('aria-pressed', x.dataset.modoBtn === current));
    document.dispatchEvent(new CustomEvent('vtx:modo'));
  });

  // ---------- Aparência (campo opcional `look` da trilha) ----------
  const THEMES = [['petroleo', 'Petróleo'], ['lima', 'Lima'], ['musgo', 'Musgo'], ['areia', 'Areia'], ['ameixa', 'Ameixa'], ['argila', 'Argila']];
  const SCENES = [['nenhum', 'Nenhum', 'Só a montanha.'], ['formas', 'Formas', 'Cristais e arcos.'], ['codigo', 'Código', 'Telas e servidores.'], ['livros', 'Livros', 'Pilhas e lápis.'], ['natureza', 'Natureza', 'Árvores e barracas.']];
  const SHAPES = [['zigue', 'Zigue-zague', 'De um lado para o outro.'], ['curvas', 'Curvas suaves', 'Um traçado ondulado.'], ['reta', 'Linha reta', 'Direto até o topo.']];
  const has = (list, v) => list.some((x) => x[0] === v);
  function look(t) {
    const l = t.look || {};
    const cover = !t.coverImg && has(THEMES, t.cover) ? t.cover : 'petroleo';
    return {
      theme: has(THEMES, l.theme) ? l.theme : cover,
      scenery: has(SCENES, l.scenery) ? l.scenery : 'formas',
      shape: has(SHAPES, l.shape) ? l.shape : 'zigue',
      doneMsg: (l.doneMsg || '').trim(),
    };
  }
  const STEP_ICONS = { book: 'Livro', text: 'Texto', edit: 'Lápis', file: 'Arquivo', image: 'Imagem', video: 'Vídeo', link: 'Link', code: 'Código', layout: 'Layout', kanban: 'Quadro', settings: 'Engrenagem', flask: 'Experimento', chart: 'Gráfico', search: 'Busca', compass: 'Bússola', route: 'Rota', target: 'Alvo', flag: 'Bandeira', users: 'Pessoas', chat: 'Conversa', grad: 'Formatura', briefcase: 'Maleta', globe: 'Globo', shield: 'Escudo', send: 'Envio', calendar: 'Calendário', award: 'Medalha', sun: 'Sol' };

  // ---------- Paisagem: a trilha é uma subida, da base (Início) até o certificado, no topo ----------
  /* Enfeites com a base em (0,0). Classes: i1/i2/i3 cores do tema, pp papel, dk tinta, sh sombra */
  const ITEMS = {
    formas: [
      '<path class="i1" d="M0-92 25-60 15 0H-15L-25-60z"/><path class="sh" d="M0-92 25-60 15 0H0z"/><path class="pp" opacity=".5" d="M0-92-25-60H0z"/>',
      '<path class="i2" d="M0-74 46 0H-46z"/><path class="sh" d="M0-74 46 0H0z"/>',
      '<path class="i3" d="M-38 0V-38a38 38 0 0 1 76 0V0H18V-38a18 18 0 0 0-36 0V0z"/><path class="sh" d="M0-76a38 38 0 0 1 38 38V0H18V-38A18 18 0 0 0 0-56z"/>',
      '<path class="i2" d="M-22-40H22V0H-22z"/><path class="sh" d="M0-40H22V0H0z"/><circle class="i3" cy="-60" r="20"/><path class="sh" d="M0-80a20 20 0 0 1 0 40z"/>',
    ],
    codigo: [
      '<path class="i2" d="M-6-22H6V-4H20V0H-20V-4H-6z"/><rect class="dk" x="-46" y="-82" width="92" height="62" rx="6"/><path class="l1" d="M-34-68h20M-24-56h34M-24-44h22"/><path class="l3" d="M-6-68h24M4-44h20M-34-32h14"/>',
      '<rect class="i2" x="-24" y="-90" width="48" height="90" rx="5"/><path class="dk" d="M-17-81h34v14h-34zM-17-60h34v14h-34zM-17-39h34v14h-34z"/><path class="i3" d="M7-76h5v4H7zM7-55h5v4H7zM7-34h5v4H7z"/>',
      '<path class="i2" d="M-3-30H3V0H-3z"/><rect class="i1" x="-36" y="-78" width="72" height="50" rx="6"/><path class="ld" d="M-10-66-20-53l10 13M10-66 20-53 10-40M3-68-3-38"/>',
      '<path class="l2" d="M0 0V-46M0-22-24-46M0-32 22-58M0-46V-78"/><circle class="i1" cx="-26" cy="-50" r="11"/><circle class="i3" cx="24" cy="-62" r="11"/><circle class="i1" cy="-84" r="13"/>',
    ],
    livros: [
      '<rect class="i2" x="-42" y="-18" width="84" height="18" rx="3"/><rect class="pp" x="-34" y="-14" width="76" height="10"/><rect class="i1" x="-34" y="-36" width="72" height="18" rx="3"/><rect class="pp" x="-34" y="-32" width="64" height="10"/><rect class="i3" x="-38" y="-54" width="64" height="18" rx="3"/><rect class="pp" x="-30" y="-50" width="56" height="10"/>',
      '<path class="i3" d="M-10-14H10V-74H-10z"/><path class="sh" d="M0-14H10V-74H0z"/><path class="pp" d="M-10-74 0-100 10-74z"/><path class="dk" d="M-4-90 0-100 4-90z"/><path class="i2" d="M-10-14H10V0H-10z"/>',
      '<path class="i2" d="M-48-40 0-30 48-40V-4L0 4-48-4z"/><path class="pp" d="M-43-46Q-20-50 0-36 20-50 43-46V-10Q20-12 0-2-20-12-43-10z"/><path class="ld" opacity=".45" d="M0-36V-4M-34-36q14-1 24 5M-34-26q14-1 24 5M34-36q-14-1-24 5M34-26q-14-1-24 5"/>',
      '<path class="i1" d="M-36-72h16V0h-16z"/><path class="i3" d="M-20-60H-6V0h-14z"/><path class="i2" d="M-6-82h18V0H-6z"/><path class="i1" d="M14-62 28-66 44-2 30 1z"/><path class="pp" opacity=".7" d="M-32-60h8v4h-8zM-2-68H8v4H-2z"/>',
    ],
    natureza: [
      '<path class="dk" opacity=".55" d="M-4-20H4V0H-4z"/><path class="i1" d="M0-108 26-64H-26zM0-84 32-40H-32zM0-58 38-14H-38z"/><path class="sh" d="M0-108 26-64H15L32-40H20L38-14H0z"/>',
      '<path class="dk" opacity=".55" d="M-5-32H5V0H-5z"/><circle class="i2" cy="-54" r="31"/><path class="sh" d="M0-85a31 31 0 0 1 0 62 40 40 0 0 0 0-62z"/>',
      '<path class="i3" d="M0-60 44 0H-44z"/><path class="sh" d="M0-60 44 0H16z"/><path class="dk" opacity=".7" d="M0-34 16 0H-16z"/>',
      '<path class="i2" d="M-40 0-26-26 4-36 30-18 40 0z"/><path class="sh" d="M4-36 30-18 40 0H8z"/><path class="l1" d="M-46 0q-2-12-8-18M-46 0q2-14 8-20"/>',
    ],
  };
  const CX = 600; // centro da cena, em px: a estrada e os nós usam a mesma origem
  function scene(kind, H) {
    const cloud = (x, y, s) => `<g class="cam-cloud" transform="translate(${x} ${y}) scale(${s})"><path d="M-60 14a16 16 0 0 1 4-31 26 26 0 0 1 48-10A21 21 0 0 1 32-15 15 15 0 0 1 40 14z"/></g>`;
    let out = `<g class="cam-stars">${Array.from({ length: 34 }, (_, i) => `<circle cx="${(i * 197 + 60) % 1200}" cy="${(i * 83) % 270 + 12}" r="${1 + (i % 3) * 0.6}"/>`).join('')}</g>
      <circle class="cam-sun" cx="${CX}" cy="120" r="190" opacity=".16"/><circle class="cam-sun" cx="${CX}" cy="120" r="135" opacity=".28"/>
      ${cloud(372, 92, 1.1)}${cloud(850, 66, 0.9)}${cloud(196, 190, 0.8)}${cloud(1020, 176, 1.2)}
      <path class="cam-peak" opacity=".55" d="M40 460 300 236 420 330 560 460zM660 460 800 300 930 222 1190 460z"/>
      <path class="cam-peak" d="M250 470 ${CX} 176 950 470z"/><path class="sh" d="M${CX} 176 950 470H640L668 380 622 300z"/>
      <path class="pp" d="M${CX} 176 744 297 704 318 672 292 636 326 ${CX} 296 566 328 530 294 498 316 458 295z"/>`;
    const rows = Math.ceil((H - 372) / 108) + 1, set = ITEMS[kind];
    for (let r = 0, k = 0; r < rows; r++) {
      const base = 384 + r * 108, y = (x) => Math.round(base + 17 * Math.sin(x / 150 + r * 2.1) + 7 * Math.sin(x / 57 + r));
      const pts = []; for (let x = 0; x <= 1200; x += 24) pts.push(`${x} ${y(x)}`);
      out += `<path class="cam-hill" style="--p:${Math.round((r / Math.max(1, rows - 1)) * 100)}%" d="M${pts.join('L')}V${H + 40}H0z"/>`;
      if (set) [[-1, 206], [1, 292], [-1, 384], [1, 470], [1, 204], [-1, 296], [1, 388], [-1, 474]].forEach(([side, d], i) => {
        if ((r % 2) !== (i > 3 ? 1 : 0)) return; // lados alternados, para a paisagem respirar
        const x = CX + side * (d + ((r * 37 + i * 19) % 44)), s = 0.72 + ((r * 5 + i * 3) % 4) * 0.12;
        out += `<g transform="translate(${x} ${y(x) + 5}) scale(${s.toFixed(2)})">${set[(k++ + (r >> 1)) % set.length]}</g>`;
      });
    }
    return `<svg class="cam-scene" viewBox="0 0 1200 ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${out}</svg>`;
  }

  // ---------- XP: sempre calculado, nunca gravado ----------
  const worth = (t, i) => (i === t.steps.length - 1 ? 30 : 10);
  const maxXp = (t) => t.steps.reduce((a, s, i) => a + worth(t, i), 0);
  function score(t) {
    const st = V.stepStates(t);
    return { xp: st.reduce((a, v, i) => a + (v === 'aprovado' ? worth(t, i) : 0), 0), done: st.filter((v) => v === 'aprovado').length };
  }
  const xpHead = (t, previa) => {
    const n = t.steps.length, s = previa ? null : score(t);
    return `<p class="cam-xp"><span class="cam-xp-val">${icon('award', 'icon-sm')} ${previa ? `até ${maxXp(t)} XP` : `${s.xp} XP`}</span><span>${previa ? `${n} step${n === 1 ? '' : 's'} no caminho` : `${s.done} de ${n} step${n === 1 ? '' : 's'}`}</span></p>`;
  };

  // ---------- O caminho (sobe: o step 1 fica embaixo e o prêmio, no topo) ----------
  const BADGE = { aprovado: 'check', aguardando: 'clock', 'ia-pendente': 'sparkles', reprovado: 'x', bloqueado: 'lock' };
  const BALLOON = { atual: 'Começar', reprovado: 'Tentar de novo' };
  const passed = (v) => v === 'aprovado' || v === 'ia-pendente';
  const TOP = 388, ROW = 146, BASE = 124, PRIZE_Y = 120, SWING = 88;

  // O prêmio é o certificado de Conquistas; aqui ele só é desenhado
  const certificate = `<svg viewBox="0 0 196 140" aria-hidden="true"><rect class="ct-paper" x="3" y="3" width="190" height="134" rx="6"/><rect class="ct-line" x="11" y="11" width="174" height="118" rx="3"/>
    <path class="ct-mark" d="M98 20 108 30 98 40 88 30z"/><text x="98" y="62" text-anchor="middle">Certificado</text><path class="ct-text" d="M48 76h100M62 88h72M34 112h44"/>
    <path class="ct-ribbon" d="M140 108l-8 30 14-7 14 7-8-30z"/><circle class="ct-seal" cx="146" cy="102" r="17"/><path class="ct-check" d="m138 102 6 6 11-12"/></svg>`;
  function prize(t, states, opts) {
    const demo = opts.previa || opts.states, won = !demo && V.isDone(t), left = states.filter((v) => !passed(v)).length;
    const note = won ? look(t).doneMsg || 'Você chegou ao topo.' : demo ? 'O prêmio de quem chega ao topo' : `Falta${left === 1 ? '' : 'm'} ${left} step${left === 1 ? '' : 's'}`;
    const title = won ? 'Certificado conquistado' : 'Seu certificado';
    return `<div class="cam-prize ${won ? 'is-won' : ''}"><span class="cam-rays" aria-hidden="true"></span>
      <button class="cam-cert" type="button" data-premio="${esc(t.id || '')}" aria-label="${title}. ${esc(note)}">${certificate}${won || demo ? '' : `<span class="cam-badge">${icon('lock')}</span>`}</button>
      <span class="cam-prize-label" aria-hidden="true"><b>${title}</b><span>${esc(note)}</span></span></div>`;
  }

  /* opts.previa: ainda não iniciada (nós sem estado); opts.states: estados de exemplo, na prévia da aparência */
  function path(t, opts = {}) {
    const n = t.steps.length;
    if (!n) return `<div class="empty"><h3>O caminho ainda está vazio</h3><p>Os nós aparecem aqui quando a trilha tiver steps.</p></div>`;
    const lk = look(t), H = TOP + (n - 1) * ROW + BASE;
    const states = opts.states || (opts.previa ? t.steps.map(() => 'previa') : V.stepStates(t));
    // O Projeto Final fica no centro, logo abaixo do certificado
    const pts = states.map((v, i) => ({ dx: lk.shape === 'reta' || i === n - 1 ? 0 : i % 2 ? SWING : -SWING, y: H - BASE - i * ROW }));
    const bend = lk.shape === 'curvas' ? 92 : 34; // quanto a estrada sobe reta antes de virar
    const seg = (a, b) => `M${200 + a.dx} ${a.y}C${200 + a.dx} ${a.y - bend} ${200 + b.dx} ${b.y + bend} ${200 + b.dx} ${b.y}`;
    const all = [{ dx: pts[0].dx, y: H + 20 }, ...pts, { dx: 0, y: PRIZE_Y + 60 }];
    const segs = all.slice(1).map((p, i) => ({ d: seg(all[i], p), on: !opts.previa && (i === 0 || passed(states[i - 1])) }));
    const road = ['cam-road-edge', 'cam-road'].map((c) => segs.map((s) => `<path class="${c}" d="${s.d}"/>`).join('')).join('')
      + segs.filter((s) => s.on).map((s) => `<path class="cam-road-on" d="${s.d}"/>`).join('') + segs.map((s) => `<path class="cam-road-dash" d="${s.d}"/>`).join('');
    const nodes = t.steps.map((s, i) => {
      const v = states[i], last = i === n - 1, label = v === 'previa' ? (last ? 'Projeto Final' : `Step ${i + 1}`) : LABEL.state[v];
      const face = icons[s.icon] ? icon(s.icon) : last ? icon('trophy') : `<span class="cam-num">${i + 1}</span>`;
      const side = pts[i].dx > 0 || (!pts[i].dx && i % 2) ? 'is-left' : ''; // rótulo do lado de dentro da curva
      return `<li class="cam-item is-${v} ${last ? 'is-final' : ''} ${side} ${pts[i].dx ? '' : 'is-mid'}" style="left:calc(50% + ${pts[i].dx}px);top:${pts[i].y}px">
        <button class="cam-node" type="button" data-no="${i}" ${v === 'atual' ? 'aria-current="step"' : ''} aria-label="${last ? 'Projeto Final' : `Step ${i + 1} de ${n}`}: ${esc(s.title || 'Sem título')}${v === 'previa' ? '' : `. ${label}`}">
          ${BALLOON[v] ? `<span class="cam-balloon">${BALLOON[v]}</span>` : ''}<span class="cam-face">${face}</span>
          ${BADGE[v] ? `<span class="cam-badge">${icon(BADGE[v])}</span>` : ''}</button>
        <span class="cam-label" aria-hidden="true"><b>${esc(s.title || 'Sem título')}</b><span>${label}</span></span></li>`;
    }).join('');
    return `<div class="cam cam--${lk.theme}" style="height:${H}px">${scene(lk.scenery, H)}
      <svg class="cam-line" width="400" height="${H}" viewBox="0 0 400 ${H}" aria-hidden="true">${road}</svg>
      <span class="cam-start" style="left:calc(50% + ${pts[0].dx}px)">${icon('flag', 'icon-sm')} Início</span>
      <ol class="cam-nodes">${nodes}</ol>${prize(t, states, opts)}</div>`;
  }

  const prizeArt = (t) => `<div class="cam-prize-card cam--${look(t).theme}">${certificate}</div>`;
  // Cartão do prêmio
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-premio]'); if (!b) return;
    const t = V.trailById(b.dataset.premio); if (!t) return;
    const tester = t.owner || V.isTeacherOf(t), en = V.realEnrollment(t), won = !tester && en && V.isDone(t);
    const msg = tester ? 'Quem conclui esta trilha recebe o certificado aqui. Na pré-visualização ele não é emitido.'
      : won ? `${esc(look(t).doneMsg || 'Você chegou ao topo.')} O certificado está em Conquistas, com o link do seu Projeto Final.`
      : en ? `Ele é liberado quando o Projeto Final for aprovado. ${missing(t)}` : 'Inicie a trilha e conclua o Projeto Final para receber este certificado.';
    modal(`${prizeArt(t)}<span class="eyebrow">Prêmio da trilha</span>
      <h2>${won ? 'Certificado conquistado' : 'Certificado de conclusão'}</h2><p class="soft">${esc(t.title)}</p><p style="margin-top:10px">${msg}</p>
      <div class="modal-actions"><button class="btn ${won ? 'btn-ghost' : 'btn-primary'}" type="button" data-close>Fechar</button>${won ? `<a class="btn btn-primary" href="conquistas.html?cert=${encodeURIComponent(t.id)}">Ver certificado ${icon('arrowRight')}</a>` : ''}</div>`);
  });

  // ---------- Cartão do nó ----------
  const OPEN_LABEL = { atual: 'Começar', reprovado: 'Tentar de novo', aprovado: 'Rever step', aguardando: 'Ver entrega', 'ia-pendente': 'Ver step' };
  function missing(t) {
    const i = V.currentStepIndex(t), v = V.stepStates(t)[i], name = `<b>${esc(t.steps[i].title || `Step ${i + 1}`)}</b>`;
    if (v === 'aguardando') return `Falta a aprovação de ${name}, que já foi enviado e aguarda correção.`;
    if (v === 'reprovado') return `Falta refazer ${name}. Não há limite de tentativas.`;
    return `Falta concluir ${name}. Quando a entrega dele for aprovada, o caminho avança.`;
  }
  /* opts.previa: texto mostrado no lugar do botão de abrir; opts.onOpen(i): abre o step */
  function card(t, i, opts) {
    const s = t.steps[i]; if (!s) return;
    const v = opts.previa ? 'previa' : V.stepStates(t)[i], locked = v === 'bloqueado';
    modal(`<span class="eyebrow">${i === t.steps.length - 1 ? '◆ Projeto Final' : `Step ${i + 1} de ${t.steps.length}`} · ${worth(t, i)} XP</span>
      <h2>${esc(s.title || 'Sem título')}</h2>${s.summary ? `<p class="soft">${esc(s.summary)}</p>` : ''}
      <div class="badges" style="margin-top:12px"><span class="badge">Entrega: ${LABEL.delivery[s.delivery]}</span><span class="badge ${s.grading === 'ia' ? 'badge--info' : ''}">${LABEL.grading[s.grading]}</span></div>
      ${v === 'previa' ? `<div class="alert alert--info" style="margin-top:14px">${icon('info')}<span>${opts.previa}</span></div>`
        : locked ? `<div class="alert alert--info" style="margin-top:14px">${icon('lock')}<span><b>Ainda bloqueado.</b> ${missing(t)}</span></div>`
        : `<p class="cam-state">${BADGE[v] ? icon(BADGE[v], 'icon-sm') : icon('play', 'icon-sm')} ${LABEL.state[v]}</p>`}
      <div class="modal-actions"><button class="btn ${OPEN_LABEL[v] ? 'btn-ghost' : 'btn-primary'}" type="button" data-close>Fechar</button>${OPEN_LABEL[v] ? `<button class="btn btn-primary" type="button" data-abrir>${OPEN_LABEL[v]} ${icon('arrowRight')}</button>` : ''}</div>`,
      (m, close) => { const b = $('[data-abrir]', m); if (b) b.addEventListener('click', () => { close(); opts.onOpen(i); }); });
  }

  // ---------- Rolagem: o caminho fica numa janela que rola e se centra no step atual ----------
  function scrollToNode(i, smooth, scope) {
    const node = (scope || document).querySelector(`.cam-node[data-no="${i}"]`), view = node && node.closest('[data-cam-view]');
    if (!view || !view.clientHeight) return null; // escondida (modo Normal): não há o que rolar
    const v = view.getBoundingClientRect(), n = node.getBoundingClientRect();
    const top = n.top - v.top + view.scrollTop + n.height / 2 - view.clientHeight / 2;
    view.scrollTo({ top: Math.max(0, top), behavior: smooth && !calm() ? 'smooth' : 'auto' });
    return node;
  }
  // Ao ligar a Gamificada, cada caminho desliza até o seu step atual
  document.addEventListener('vtx:modo', () => {
    if (mode() !== 'gamificada') return;
    $$('[data-cam-view]').forEach((view) => { if (view.dataset.focus !== '') scrollToNode(Number(view.dataset.focus), true, view); });
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-cam-here]'); if (!b) return;
    const view = b.closest('.cam-wrap').querySelector('[data-cam-view]'); scrollToNode(Number(view.dataset.focus), true, view);
  });
  // A tela de cursar se redesenha a cada mudança; estes dois guardam a posição da rolagem
  const keepScroll = () => { const v = $('[data-cam-view]'); return v ? v.scrollTop : null; };
  const restoreScroll = (top) => { const v = $('[data-cam-view]'); if (v && top) v.scrollTop = top; };
  /* A janela do caminho. opts como em path(); centra no step atual (ou no 1º, na prévia) */
  function map(t, opts = {}) {
    const n = t.steps.length; if (!n) return path(t, opts);
    const focus = opts.previa ? 0 : V.currentStepIndex(t);
    return `<div class="cam-wrap"><div class="cam-view" data-cam-view data-focus="${focus}" tabindex="0" role="region" aria-label="Caminho da trilha. Role para ver os outros steps.">${path(t, opts)}</div>
      <button class="btn btn-secondary btn-sm cam-here" type="button" data-cam-here>${icon('target', 'icon-sm')} ${opts.previa ? 'Ir ao step 1' : 'Ir ao step atual'}</button></div>`;
  }

  function party(i) {
    const el = $(`.cam-node[data-no="${i}"]`); if (!el || calm()) return;
    el.parentElement.classList.add('just-done');
    const next = $(`.cam-node[data-no="${i + 1}"]`);
    if (next && next.parentElement.classList.contains('is-atual')) next.parentElement.classList.add('just-open');
    const box = document.createElement('span');
    box.className = 'cam-party'; box.setAttribute('aria-hidden', 'true');
    box.innerHTML = Array.from({ length: 14 }, (_, k) => { const a = (k / 14) * Math.PI * 2, r = 58 + (k % 3) * 16; return `<i style="--dx:${Math.round(Math.cos(a) * r)}px;--dy:${Math.round(Math.sin(a) * r)}px"></i>`; }).join('');
    el.appendChild(box);
    setTimeout(() => { box.remove(); $$('.just-done, .just-open').forEach((x) => x.classList.remove('just-done', 'just-open')); }, 1300);
  }

  // ---------- Formulário "Aparência gamificada" (criar e editor) ----------
  const SAMPLE = ['Primeiro passo', 'Praticar', 'Aprofundar', 'Projeto Final'].map((title, i) => ({ id: `ex${i}`, title }));
  /* getTrail(): trilha (ou rascunho dela) com capa, steps e look; onChange(look): grava a escolha */
  function mountLook(el, getTrail, onChange) {
    const chosen = { ...(getTrail().look || {}) };
    const lk = look(getTrail());
    const opts = (name, list, val) => list.map(([k, l, d]) => `<label class="choice"><input type="radio" name="look-${name}" value="${k}" ${val === k ? 'checked' : ''}><b>${l}</b><span>${d}</span></label>`).join('');
    const swatch = (k, l) => `<label class="cam-swatch"><input type="radio" name="look-theme" value="${k}" ${(has(THEMES, chosen.theme) ? chosen.theme : '') === k ? 'checked' : ''}><span class="cam-dot ${k ? `cam--${k}` : ''}" ${k ? '' : 'data-auto'} aria-hidden="true"></span><span>${l}</span></label>`;
    el.innerHTML = `<div class="cam-form"><div class="stack" style="gap:var(--ds-space-4)">
        <fieldset class="cam-set"><legend>Tema do caminho</legend><div class="cam-swatches">${swatch('', 'Igual à capa')}${THEMES.map(([k, l]) => swatch(k, l)).join('')}</div></fieldset>
        <fieldset class="cam-set"><legend>Cenário</legend><div class="choices">${opts('scenery', SCENES, lk.scenery)}</div></fieldset>
        <fieldset class="cam-set"><legend>Formato</legend><div class="choices">${opts('shape', SHAPES, lk.shape)}</div></fieldset>
        <div class="field"><label for="look-msg">Mensagem de conclusão</label><input id="look-msg" class="input" maxlength="140" value="${esc(chosen.doneMsg || '')}" placeholder="Ex.: Agora publique e mostre para alguém!"><span class="hint">Aparece para quem termina a trilha no modo gamificado. Até 140 caracteres.</span></div>
      </div><div class="cam-preview"><span class="eyebrow">Prévia ao vivo</span><div data-look-preview inert></div><p class="soft cam-preview-msg" data-look-msg></p></div></div>`;
    function refresh() {
      const t = { ...getTrail(), look: chosen };
      const real = t.steps || [];
      const steps = real.length > 4 ? real.slice(0, 3).concat(real[real.length - 1]) : real.length ? real : SAMPLE;
      const states = steps.map((s, i) => (steps.length > 1 && i === 0 ? 'aprovado' : i === (steps.length > 1 ? 1 : 0) ? 'atual' : 'bloqueado'));
      $('[data-look-preview]', el).innerHTML = path({ ...t, steps }, { states });
      $('[data-auto]', el).className = `cam-dot cam--${look({ ...t, look: {} }).theme}`;
      $('[data-look-msg]', el).textContent = `Ao concluir: “${look(t).doneMsg || 'Você chegou ao topo.'}”`;
    }
    const set = (k, v) => { if (v) chosen[k] = v; else delete chosen[k]; onChange({ ...chosen }); refresh(); };
    el.addEventListener('change', (e) => { const m = /^look-(theme|scenery|shape)$/.exec(e.target.name || ''); if (m) set(m[1], e.target.value); });
    el.addEventListener('input', (e) => { if (e.target.id === 'look-msg') set('doneMsg', e.target.value); });
    refresh();
    return refresh;
  }
  const iconPicker = (s) => `<details class="cam-icons" ${icons[s.icon] ? 'open' : ''}><summary>Ícone no caminho gamificado <span class="soft">(opcional)</span></summary>
    <div class="cam-icon-grid" role="radiogroup" aria-label="Ícone do step no caminho">${[['', 'Número']].concat(Object.entries(STEP_ICONS)).map(([k, l]) => `<label title="${l}"><input type="radio" name="stepicon" value="${k}" aria-label="${l}" ${(STEP_ICONS[s.icon] ? s.icon : '') === k ? 'checked' : ''}><span>${k ? icon(k) : '1'}</span></label>`).join('')}</div>
    <span class="soft" style="font-size:12px">Sem escolha, o nó mostra o número do step; o Projeto Final mostra um troféu.</span></details>`;

  V.caminho = { mode, toggle, look, path, card, xpHead, score, maxXp, scrollToNode, party, prizeArt, map, keepScroll, restoreScroll, mountLook, iconPicker };
})();
