/* Núcleo do protótipo: estado local, shell, ícones, componentes e regras de step. */
(function () {
  const DATA = window.VTX_DATA;
  const KEY = 'vtx-trilhas-demo-v5';
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const uid = (p = 'x') => p + Math.random().toString(36).slice(2, 8);

  // ---------- Estado ----------
  // Trilhas de terceiros vêm de data.js; as da pessoa ("ownTrails") vivem no estado e são editáveis.
  function normalizeStep(s) {
    s.doc = s.doc || ''; s.summary = s.summary || ''; s.deliveryInstructions = s.deliveryInstructions || '';
    s.criteria = s.criteria || ''; s.iaPayer = s.iaPayer || 'criador'; s.quiz = s.quiz || [];
    s.materials = (s.materials || []).map((m) => ({ id: m.id || uid('m'), ...m }));
    return s;
  }
  function seed() {
    const d = clone(DATA);
    return {
      ownTrails: d.trails.filter((t) => t.owner).map((t) => ({ ...t, status: 'publicada', steps: t.steps.map(normalizeStep) })),
      enrollments: d.enrollments, corrections: d.corrections, links: d.links, requests: d.requests,
      participants: d.participants,
      // v4: certificados, pares, dúvidas, remix, recomendações, tarefas, horas, rascunhos
      submissions: d.submissions || {}, peerQueue: d.peerQueue || [], peerDone: 0, questions: d.questions || {},
      remixIn: d.remixIn || {}, remixOut: {}, recommendations: d.recommendations || [], tasks: [], hours: {}, drafts: {}, frontRequests: {},
      reports: [{ id: 'd1', trailId: 'ux-pesquisa', reason: 'Spam ou propaganda', details: 'O step 2 manda comprar um curso pago fora do Vértice.', at: '15/12/2026', by: 'Usuário anônimo' }], banned: {}, removed: {}, aiKey: false, privacyAck: {}, messages: [],
    };
  }
  let state, lastRaw = null;
  try { lastRaw = localStorage.getItem(KEY); state = JSON.parse(lastRaw) || seed(); } catch (e) { lastRaw = null; state = seed(); }
  let base = clone(state); // como o armazenamento estava na última vez que esta aba o viu

  // ---------- Várias abas ----------
  // Cada aba tem o estado na memória. Antes de gravar, junta o que outra aba gravou, comparando três versões:
  // base (última vista), mine (memória) e theirs (armazenamento). Os objetos de mine são alterados no lugar,
  // porque as páginas guardam referências a eles (matrícula, trilha em edição).
  const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
  const stable = (v) => JSON.stringify(v, (k, x) => (isObj(x) ? Object.fromEntries(Object.keys(x).sort().map((y) => [y, x[y]])) : x));
  const same = (a, b) => stable(a) === stable(b);
  function merge(b, mine, theirs) {
    if (same(mine, theirs)) return mine;
    if (isObj(mine) && isObj(theirs)) return mergeObject(isObj(b) ? b : {}, mine, theirs);
    if (Array.isArray(mine) && Array.isArray(theirs) && mine.concat(theirs).every(isObj)) return mergeList(Array.isArray(b) ? b : [], mine, theirs);
    return same(mine, b) ? theirs : mine; // valor simples: vence quem mudou; se os dois mudaram, esta aba
  }
  function mergeObject(b, mine, theirs) {
    new Set([...Object.keys(mine), ...Object.keys(theirs)]).forEach((k) => {
      if (mine[k] === undefined) { if (b[k] === undefined || !same(b[k], theirs[k])) mine[k] = theirs[k]; }
      else if (theirs[k] === undefined) { if (b[k] !== undefined && same(b[k], mine[k])) delete mine[k]; }
      else mine[k] = merge(b[k], mine[k], theirs[k]);
    });
    return mine;
  }
  // Listas de registros: identifica cada item pelo id (ou trilha + step; sem nenhum dos dois, pelo conteúdo)
  function keyed(list) {
    const seen = {};
    return new Map(list.map((x) => {
      const k = x.id || (x.trailId && x.stepId ? `${x.trailId}:${x.stepId}` : stable(x));
      seen[k] = (seen[k] || 0) + 1;
      return [`${k}#${seen[k]}`, x];
    }));
  }
  function mergeList(b, mine, theirs) {
    const B = keyed(b), M = keyed(mine), T = keyed(theirs);
    const reordered = [...M.keys()].join() !== [...B.keys()].join();
    const order = new Set(reordered ? [...M.keys(), ...T.keys()] : [...T.keys(), ...M.keys()]);
    const out = [];
    order.forEach((k) => {
      const m = M.get(k), t = T.get(k);
      if (m && t) out.push(merge(B.get(k), m, t));
      else if (!B.has(k) || !same(B.get(k), m || t)) out.push(m || t); // novo ou alterado; senão, foi excluído
    });
    mine.splice(0, mine.length, ...out);
    return mine;
  }
  function pull(raw) {
    const theirs = JSON.parse(raw);
    merge(base, state, clone(theirs));
    base = theirs; lastRaw = raw;
  }

  const save = () => {
    try {
      const disk = localStorage.getItem(KEY);
      if (disk === null && lastRaw !== null) { location.reload(); return false; } // demo reiniciada em outra aba
      if (disk !== null && disk !== lastRaw) pull(disk);
      stampDone();
      const raw = JSON.stringify(state);
      localStorage.setItem(KEY, raw);
      lastRaw = raw; base = JSON.parse(raw);
      return true;
    } catch (e) { toast('O armazenamento do navegador encheu. Remova arquivos grandes da demo.', 'alert'); return false; }
  };

  // Redesenha a tela sem perder o que foi digitado ou marcado e ainda não está no estado
  function keepingFields(redraw) {
    const main = document.getElementById('main');
    if (!main || $$('input[type=file]', main).some((f) => f.files.length)) return; // arquivo escolhido não se restaura
    const fields = () => $$('input, textarea, select', main);
    const keyOf = (f) => (/radio|checkbox/.test(f.type) ? `${f.name || f.id}|${f.value}` : f.id || f.name);
    const initial = (f) => (/radio|checkbox/.test(f.type) ? f.defaultChecked
      : f.options ? (Array.from(f.options).find((o) => o.defaultSelected) || f.options[0] || {}).value : f.defaultValue);
    const current = (f) => (/radio|checkbox/.test(f.type) ? f.checked : f.value);
    const typed = new Map(fields().filter((f) => keyOf(f) && current(f) !== initial(f)).map((f) => [keyOf(f), { was: initial(f), now: current(f) }]));
    redraw();
    fields().forEach((f) => {
      const x = typed.get(keyOf(f));
      if (!x || initial(f) !== x.was) return; // o dado mudou na outra aba: mostra o novo
      if (/radio|checkbox/.test(f.type)) f.checked = x.now; else f.value = x.now;
    });
  }
  window.addEventListener('storage', (e) => {
    if (e.key !== KEY && e.key !== null) return;
    if (localStorage.getItem(KEY) === null) { if (lastRaw !== null) location.reload(); return; }
    if (e.newValue === null || localStorage.getItem(KEY) === lastRaw) return;
    pull(localStorage.getItem(KEY));
    keepingFields(() => {
      document.dispatchEvent(new Event('vtx:sync'));
      document.dispatchEvent(new Event('vtx:change'));
    });
  });
  const reset = () => { localStorage.removeItem(KEY); location.href = 'index.html'; };
  const othersTrails = DATA.trails.filter((t) => !t.owner).map((t) => ({ ...t, status: 'publicada', steps: t.steps.map(normalizeStep) }));

  // ---------- Tema ----------
  const root = document.documentElement;
  root.dataset.theme = localStorage.getItem('vtx-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  if (localStorage.getItem('vtx-palette') === 'classico') root.dataset.palette = 'classico';

  // ---------- Utilidades ----------
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
  const param = (k) => new URLSearchParams(location.search).get(k);
  const fmtSize = (n) => (n > 1048576 ? `${(n / 1048576).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
  const isUrl = (u) => /^https?:\/\/[^\s.]+\.[^\s]+$/i.test(String(u || '').trim());
  function youtubeId(u) {
    const m = String(u || '').match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
    return m ? m[1] : null;
  }
  // Lê arquivo enviado. Guarda o conteúdo (data URL) só se for pequeno, para caber no localStorage.
  function readFile(file, keep = 600 * 1024) {
    return new Promise((resolve) => {
      const meta = { fileName: file.name, size: file.size, mime: file.type || '' };
      if (file.size > keep) return resolve(meta);
      const r = new FileReader();
      r.onload = () => resolve({ ...meta, dataUrl: r.result });
      r.onerror = () => resolve(meta);
      r.readAsDataURL(file);
    });
  }

  // Markdown simples e seguro: escapa tudo antes e só então aplica a formatação.
  function inline(s) {
    // Código e URLs saem do texto antes da ênfase: um * dentro deles não vira <em>
    const kept = [];
    const hold = (html) => `\u0000${kept.push(html) - 1}\u0000`;
    return s
      .replace(/\u0000/g, '')
      .replace(/`([^`]+)`/g, (m, c) => hold(`<code>${c}</code>`))
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (m, label, url) => `${hold(`<a href="${url}" target="_blank" rel="noopener">`)}${label}${hold('</a>')}`)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>')
      .replace(/\u0000(\d+)\u0000/g, (m, i) => kept[i]);
  }
  function md(src) {
    const lines = esc(src || '').split(/\r?\n/);
    const out = []; let list = null, code = null, para = [];
    const flushP = () => { if (para.length) { out.push(`<p>${inline(para.join(' '))}</p>`); para = []; } };
    const flushL = () => { if (list) { out.push(`</${list}>`); list = null; } };
    for (const raw of lines) {
      const line = raw.trimEnd();
      if (line.startsWith('```')) {
        if (code) { out.push(`<pre><code>${code.join('\n')}</code></pre>`); code = null; } else { flushP(); flushL(); code = []; }
        continue;
      }
      if (code) { code.push(raw); continue; }
      let m;
      if (!line.trim()) { flushP(); flushL(); continue; }
      if ((m = line.match(/^(#{1,3})\s+(.*)/))) { flushP(); flushL(); const h = m[1].length === 1 ? 'h3' : m[1].length === 2 ? 'h4' : 'h5'; out.push(`<${h}>${inline(m[2])}</${h}>`); continue; }
      if ((m = line.match(/^\s*[-*]\s+(.*)/))) { flushP(); if (list !== 'ul') { flushL(); out.push('<ul>'); list = 'ul'; } out.push(`<li>${inline(m[1])}</li>`); continue; }
      if ((m = line.match(/^\s*\d+[.)]\s+(.*)/))) { flushP(); if (list !== 'ol') { flushL(); out.push('<ol>'); list = 'ol'; } out.push(`<li>${inline(m[1])}</li>`); continue; }
      if ((m = line.match(/^&gt;\s?(.*)/))) { flushP(); flushL(); out.push(`<blockquote>${inline(m[1])}</blockquote>`); continue; }
      flushL(); para.push(line.trim());
    }
    if (code) out.push(`<pre><code>${code.join('\n')}</code></pre>`);
    flushP(); flushL();
    return `<div class="md">${out.join('')}</div>`;
  }

  const P = {
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
    compass: '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    video: '<path d="m22 8-6 4 6 4z"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    text: '<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
    sparkles: '<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/><path d="M19 3v4M21 5h-4"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    layout: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
    grad: '<path d="M22 10 12 5 2 10l10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    kanban: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 7v7M12 7v4M16 7v9"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    arrowRight: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    arrowLeft: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
    up: '<path d="m18 15-6-6-6 6"/>', down: '<path d="m6 9 6 6 6-6"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    alert: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    play: '<path d="m6 3 14 9-14 9z"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    ban: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
    flask: '<path d="M9 3h6M10 3v6L4 20a1 1 0 0 0 .9 1.5h14.2A1 1 0 0 0 20 20l-6-11V3"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    bold: '<path d="M6 4h8a4 4 0 0 1 0 8H6zM6 12h9a4 4 0 0 1 0 8H6z"/>',
    italic: '<path d="M19 4h-9M14 20H5M15 4 9 20"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    listOl: '<path d="M10 6h11M10 12h11M10 18h11M4 6h1v4M4 10h2M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>',
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    heading: '<path d="M6 12h12M6 20V4M18 20V4"/>',
    quote: '<path d="M3 21c3 0 7-1 7-8V5H3v7h4c0 3-1 5-4 5zM14 21c3 0 7-1 7-8V5h-7v7h4c0 3-1 5-4 5z"/>',
    send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    trophy: '<path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H3v1a4 4 0 0 0 4 4M17 6h4v1a4 4 0 0 1-4 4M12 15v4M8 21h8M10 19h4"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    remix: '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 16v-4M12 16V8M17 16v-7"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  };
  const icon = (name, cls = '') => `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[name] || ''}</svg>`;

  // ---------- Dados derivados ----------
  const allTrails = () => othersTrails.concat(state.ownTrails);
  const trailById = (id) => allTrails().find((t) => t.id === id);
  const ownTrail = (id) => state.ownTrails.find((t) => t.id === id);
  const course = (id) => DATA.courses.find((c) => c.id === id);
  const discipline = (id) => (DATA.disciplines || []).find((d) => d.id === id);
  const extension = (id) => (DATA.extensions || []).find((x) => x.id === id);
  // Professor da disciplina (em alguma turma dela) não "cursa" trilha alheia dessa disciplina: só pré-visualiza.
  const isTeacherOf = (t) => !t.owner && t.kind === 'disciplina' && t.status !== 'rascunho'
    && (t.visibility === 'publica' || (t.visibility === 'turma' && !!course(t.courseId)))
    && DATA.courses.some((c) => c.role === 'professor' && (c.disciplineId === t.disciplineId || c.id === t.courseId));
  // Matrícula de verdade (pré-visualização de dono/professor não conta como "cursar")
  const realEnrollment = (t) => { const en = state.enrollments[t.id]; return en && !en.preview ? en : null; };
  function contextOf(t) {
    if (t.kind === 'disciplina') { const d = discipline(t.disciplineId); return { type: 'disc', icon: 'book', cls: 'badge--info', short: d ? d.name : 'Disciplina', label: d ? `${d.code} · ${d.name}` : 'Disciplina', href: d ? `colecao.html?disc=${d.id}` : 'explorar.html' }; }
    if (t.kind === 'extensao') { const x = extension(t.extensionId); return { type: 'ext', icon: 'users', cls: 'badge--ext', short: x ? x.name : 'Extensão', label: x ? `Extensão · ${x.name}` : 'Extensão', href: x ? `colecao.html?ext=${x.id}` : 'explorar.html' }; }
    return { type: 'livre', icon: 'compass', cls: '', short: t.theme ? `Tema livre · ${t.theme}` : 'Tema livre', label: t.theme ? `Tema livre · ${t.theme}` : 'Tema livre', href: 'explorar.html?tipo=livre' };
  }
  const isBanned = (t) => (state.banned[t.id] || []).some((p) => p.name === DATA.me.name);
  const hasAccess = (t) => t.owner || ((t.visibility === 'publica' && t.status === 'publicada') || (t.visibility === 'turma' && course(t.courseId)) || !!realEnrollment(t));

  const LABEL = {
    delivery: { arquivo: 'Arquivo', link: 'Link', texto: 'Texto', quiz: 'Quiz' },
    grading: { manual: 'Correção manual', quiz: 'Gabarito automático', ia: 'Correção por IA', pares: 'Revisão entre pares' },
    visibility: { publica: 'Pública', privada: 'Privada · por link', turma: 'Turma do Canvas' },
    material: { texto: 'Texto', video: 'Vídeo por link', link: 'Link', arquivo: 'Arquivo' },
    state: {
      aprovado: 'Aprovado', atual: 'Step atual', aguardando: 'Aguardando correção', 'ia-pendente': 'Correção por IA pendente',
      reprovado: 'Reprovado · refaça', bloqueado: 'Bloqueado',
    },
  };

  // RF-048/049: o próximo step só abre com o atual aprovado, exceto pendência de IA.
  function stepStates(t) {
    const en = state.enrollments[t.id];
    let open = !!en;
    return t.steps.map((s) => {
      const st = en && en.status[s.id];
      let v;
      if (st) v = st; else if (open) v = 'atual'; else v = 'bloqueado';
      if (!st && open) open = false;
      else if (st && !(st === 'aprovado' || st === 'ia-pendente')) open = false;
      return v;
    });
  }
  function progress(t) {
    const en = state.enrollments[t.id];
    if (!en || !t.steps.length) return 0;
    return Math.round((t.steps.filter((s) => en.status[s.id] === 'aprovado').length / t.steps.length) * 100);
  }
  function currentStepIndex(t) {
    const i = stepStates(t).findIndex((v) => v !== 'aprovado' && v !== 'ia-pendente');
    return i === -1 ? t.steps.length - 1 : i;
  }
  const isDone = (t) => { const en = state.enrollments[t.id]; const f = t.steps[t.steps.length - 1]; return !!en && !!f && en.status[f.id] === 'aprovado'; };
  // Data de conclusão: registrada uma vez, quando o Projeto Final aparece aprovado numa matrícula real
  function stampDone() {
    allTrails().forEach((t) => {
      const en = state.enrollments[t.id];
      if (en && !en.preview && !en.doneAt && isDone(t)) en.doneAt = new Date().toLocaleDateString('pt-BR');
    });
  }
  stampDone(); // matrículas concluídas antes deste registro existir
  // Pré-requisitos: trilhas que precisam estar concluídas antes de iniciar esta
  const missingPrereqs = (t) => (t.prereqs || []).map(trailById).filter((p) => p && !(realEnrollment(p) && isDone(p)));
  // Certificados: trilhas concluídas de verdade (não conta pré-visualização nem trilha própria)
  function certificates() {
    return allTrails().filter((t) => !t.owner && realEnrollment(t) && isDone(t)).map((t) => {
      const en = realEnrollment(t), f = t.steps[t.steps.length - 1];
      return { t, code: 'VTX-' + (t.id.replace(/[^a-z0-9]/gi, '').slice(0, 4) + t.steps.length + t.id.length).toUpperCase(), date: en.doneAt,
        hours: t.kind === 'extensao' ? (t.hours || 20) : 0, final: (state.submissions[t.id] || {})[f.id] || '' };
    });
  }
  // Insígnias: conquistas calculadas a partir do que a pessoa fez
  function insignias() {
    const certs = certificates();
    const ext = certs.filter((c) => c.hours).reduce((a, c) => a + c.hours, 0);
    const published = state.ownTrails.filter((t) => t.status === 'publicada').length;
    return [
      { id: 'primeira', glyph: '1', name: 'Primeira trilha', desc: 'Concluiu a primeira trilha.', got: certs.length >= 1 },
      { id: 'cinco', glyph: '5', name: 'Maratonista', desc: 'Concluiu 5 trilhas.', got: certs.length >= 5, prog: `${Math.min(certs.length, 5)}/5` },
      { id: 'webtech', glyph: 'W', name: 'Membro WebTech', desc: 'Concluiu o Onboarding WebTech.', got: certs.some((c) => c.t.id === 'wt-onboarding') },
      { id: 'pares', glyph: '⇄', name: 'Revisor de pares', desc: 'Revisou a entrega de 3 colegas.', got: state.peerDone >= 3, prog: `${Math.min(state.peerDone, 3)}/3` },
      { id: 'criador', glyph: '✎', name: 'Criador de trilhas', desc: 'Publicou uma trilha.', got: published >= 1 },
      { id: 'extensao', glyph: 'h', name: 'Extensionista', desc: '40 horas de extensão em trilhas.', got: ext >= 40, prog: `${Math.min(ext, 40)}/40 h` },
    ];
  }
  // Ações de simulação da demo: ficam no Painel da demo, fora da interface "real"
  const demoActions = [];
  function demoAction(label, fn, when = () => true) { demoActions.push({ label, fn, when }); refreshDemo(); }
  function refreshDemo() {
    const box = document.querySelector('[data-demo-actions]'); if (!box) return;
    const list = demoActions.filter((a) => a.when());
    box.innerHTML = list.length ? `<span class="eyebrow">Simular nesta tela</span>${list.map((a) => `<button class="btn btn-secondary btn-sm" type="button" data-demo-act="${demoActions.indexOf(a)}">${esc(a.label)}</button>`).join('')}` : '';
    const fab = document.querySelector('.demo-fab'); if (fab) fab.classList.toggle('has-actions', list.length > 0);
  }
  const pendingFor = (trailId) => state.corrections.filter((c) => c.trailId === trailId).length;

  // ---------- Componentes ----------
  function badges(t, opts = {}) {
    const b = [];
    if (opts.status && t.status === 'rascunho') b.push(`<span class="badge badge--warning">${icon('edit')}Rascunho</span>`);
    const cx = contextOf(t);
    b.push(`<span class="badge ${cx.cls}" title="${esc(cx.label)}">${icon(cx.icon)}${esc(cx.short.length > 30 ? cx.short.slice(0, 28) + '…' : cx.short)}</span>`);
    if (isTeacherOf(t)) b.push(`<span class="badge badge--teacher">${icon('grad')}Você leciona esta disciplina</span>`);
    else if (t.author.teacherBadge && !t.owner) b.push(`<span class="badge badge--success" title="Criada por quem leciona a disciplina vinculada">${icon('grad')}Feita pelo professor</span>`);
    else if (t.author.teacherBadge && t.owner) b.push(`<span class="badge badge--success" title="Selo de professor da disciplina">${icon('grad')}Selo de professor</span>`);
    if (opts.visibility !== false) {
      const v = { publica: 'globe', privada: 'lock', turma: 'users' }[t.visibility];
      b.push(`<span class="badge">${icon(v)}${LABEL.visibility[t.visibility]}</span>`);
    }
    return `<div class="badges">${b.join('')}</div>`;
  }
  const cover = (t, cls = '') => t.coverImg
    ? `<div class="cover cover--img ${cls}" aria-hidden="true" style="background-image:url('${t.coverImg}')"></div>`
    : `<div class="cover cover--${esc(t.cover)} ${cls}" aria-hidden="true">${t.area ? `<span class="cover-tag">${esc(t.area)}</span>` : ''}<span class="cover-glyph">${esc(t.glyph)}</span></div>`;
  const bar = (p, lg) => `<div class="progress"><div class="bar ${lg ? 'bar-lg' : ''}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}" aria-label="Progresso"><span style="--p:${p}%"></span></div><span class="progress-val">${p}%</span></div>`;

  function trailCard(t, i = 0, mode = 'explore') {
    const en = state.enrollments[t.id];
    let foot = '';
    if (mode === 'enrolled') {
      const idx = currentStepIndex(t);
      foot = `${bar(progress(t))}<div class="tcard-meta"><span>${isDone(t) ? 'Concluída' : `Step ${idx + 1} de ${t.steps.length} · ${esc(t.steps[idx].title)}`}</span></div>`;
    } else if (mode === 'owned') {
      const n = pendingFor(t.id);
      const ps = (state.participants[t.id] || []).length;
      foot = `<div class="tcard-meta"><span>${icon('users', 'icon-sm')} ${ps} participante${ps === 1 ? '' : 's'} · ${t.steps.length} steps</span>${t.status === 'rascunho' ? '' : n ? `<span class="badge badge--warning">${n} a corrigir</span>` : '<span class="badge badge--success">Em dia</span>'}</div>`;
    } else {
      foot = `<div class="tcard-meta"><span>${icon('users', 'icon-sm')} ${t.participants}</span><span>${t.steps.length} steps · ${esc(t.duration)}</span></div>${en && !en.preview ? `<div class="tcard-meta"><span class="badge badge--success">${icon('check')}${isDone(t) ? 'Concluída' : `Você cursa · ${progress(t)}%`}</span></div>` : ''}${isTeacherOf(t) ? `<div class="tcard-meta"><span class="soft" style="font-size:12px">${icon('eye', 'icon-sm')} Para você: só pré-visualização</span></div>` : ''}${t.owner ? `<div class="tcard-meta"><span class="badge badge--teacher">Sua trilha</span></div>` : ''}`;
    }
    const href = mode === 'owned' ? `editor.html?id=${t.id}` : mode === 'enrolled' ? `cursar.html?id=${t.id}` : `trilha.html?id=${t.id}`;
    const byLine = t.owner ? '' : `<p class="tcard-by"><span class="tcard-by-av" aria-hidden="true">${esc(t.author.initials || '?')}</span><span>${esc(t.author.name)}${t.author.role ? ` · ${esc(t.author.role)}` : ''}</span></p>`;
    return `<a class="tcard" href="${href}" style="--i:${i}">${cover(t)}<div class="tcard-body">${badges(t, { visibility: mode !== 'explore', status: mode === 'owned' })}<h3 class="tcard-title">${esc(t.title)}</h3>${byLine}<p class="tcard-final"><span class="eyebrow">${icon('target', 'icon-sm')} Projeto Final</span><br><b>${esc(t.finalProject)}</b></p><div class="tcard-foot">${foot}</div></div></a>`;
  }

  function hero({ eyebrow, title, sub, actions = '' }) {
    return `<header class="hero"><span class="hero-decor" aria-hidden="true"></span><div class="hero-text"><span class="eyebrow">${eyebrow}</span><h1>${title}</h1>${sub ? `<p class="hero-sub">${sub}</p>` : ''}</div>${actions ? `<div class="hero-actions">${actions}</div>` : ''}</header>`;
  }
  function subnav(active) {
    const n = state.corrections.length;
    const r = state.reports.filter((x) => !x.decision).length;
    const items = [
      ['minhas', 'index.html', 'route', 'Minhas Trilhas', ''],
      ['explorar', 'explorar.html', 'compass', 'Explorar', ''],
      ['conquistas', 'conquistas.html', 'award', 'Conquistas', ''],
      ['supervisao', 'supervisao.html', 'users', 'Supervisão', n ? `<span class="count" aria-label="${n} correções pendentes">${n}</span>` : ''],
      ['moderacao', 'moderacao.html', 'flag', 'Moderação', r ? `<span class="count" aria-label="${r} denúncias">${r}</span>` : ''],
    ];
    return `<nav class="tabs" aria-label="Seções de Trilhas">${items.map(([k, href, ic, label, extra]) => `<a class="tab ${k === active ? 'active' : ''}" href="${href}" ${k === active ? 'aria-current="page"' : ''}>${icon(ic)}${label}${extra}</a>`).join('')}</nav>`;
  }

  // Bloco de material para quem cursa (texto, vídeo, link, arquivo)
  function materialView(m) {
    if (m.type === 'texto') {
      return `<details class="card mat-card"><summary class="material"><span class="material-ico">${icon('text')}</span><span><span class="material-title">${esc(m.title)}</span><br><span class="material-meta">${esc(m.meta || 'Leitura')}</span></span><span class="soft">${icon('down')}</span></summary><div class="reading">${md(m.body)}</div></details>`;
    }
    if (m.type === 'video') {
      const id = youtubeId(m.url);
      return `<div class="card mat-card"><div class="material" style="border:0"><span class="material-ico">${icon('video')}</span><span><span class="material-title">${esc(m.title)}</span><br><span class="material-meta">${esc(m.meta || 'Vídeo por link')}</span></span>${m.url ? `<a class="btn btn-ghost btn-sm" href="${esc(m.url)}" target="_blank" rel="noopener">Abrir</a>` : `<button class="btn btn-ghost btn-sm" type="button" data-ext>Abrir</button>`}</div>
        ${id ? `<div class="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${esc(m.title)}" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>` : ''}</div>`;
    }
    if (m.type === 'link') {
      return `<div class="material"><span class="material-ico">${icon('link')}</span><span><span class="material-title">${esc(m.title)}</span><br><span class="material-meta">${esc(m.url || m.meta || 'Link externo')}</span></span>${m.url ? `<a class="btn btn-ghost btn-sm" href="${esc(m.url)}" target="_blank" rel="noopener">Abrir</a>` : `<button class="btn btn-ghost btn-sm" type="button" data-ext>Abrir</button>`}</div>`;
    }
    const isImg = (m.mime || '').startsWith('image/') && m.dataUrl;
    return `<div class="card mat-card"><div class="material" style="border:0"><span class="material-ico">${icon(isImg ? 'image' : 'file')}</span><span><span class="material-title">${esc(m.title || m.fileName)}</span><br><span class="material-meta">${esc(m.meta || (m.size ? fmtSize(m.size) : 'Arquivo'))}</span></span>${m.dataUrl ? `<a class="btn btn-ghost btn-sm" href="${m.dataUrl}" download="${esc(m.fileName || m.title)}">${icon('download', 'icon-sm')} Baixar</a>` : `<button class="btn btn-ghost btn-sm" type="button" data-ext>Baixar</button>`}</div>${isImg ? `<img class="mat-img" src="${m.dataUrl}" alt="${esc(m.title)}">` : ''}</div>`;
  }

  // ---------- Modal e toast ----------
  let modalSeq = 0;
  function modal(html, onMount, opts = {}) {
    const wrap = document.createElement('div');
    wrap.className = 'modal-backdrop';
    wrap.innerHTML = `<div class="modal ${opts.wide ? 'modal-wide' : ''}" role="dialog" aria-modal="true" tabindex="-1">${html}</div>`;
    const dialog = wrap.firstElementChild;
    const heading = dialog.querySelector('h2');
    if (heading) { heading.id = heading.id || `modal-title-${++modalSeq}`; dialog.setAttribute('aria-labelledby', heading.id); }
    else dialog.setAttribute('aria-label', dialog.textContent.trim() || 'Aviso');
    const prev = document.activeElement;
    const close = () => { wrap.remove(); document.removeEventListener('keydown', onKey); prev && prev.focus && prev.focus(); };
    const onKey = (e) => {
      const all = $$('.modal-backdrop');
      if (all[all.length - 1] !== wrap) return; // só o modal do topo responde
      if (e.key === 'Escape') return close();
      if (e.key !== 'Tab') return;
      const items = $$('a[href], button, input, select, textarea, summary, iframe, [tabindex="0"]', dialog).filter((x) => !x.disabled && x.getClientRects().length);
      if (!items.length) { e.preventDefault(); return dialog.focus(); }
      const first = items[0], last = items[items.length - 1], at = document.activeElement;
      if (!dialog.contains(at) || (e.shiftKey && (at === first || at === dialog))) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
      else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus(); }
    };
    wrap.addEventListener('click', (e) => { if (e.target === wrap || e.target.closest('[data-close]')) close(); });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(wrap);
    const first = wrap.querySelector('input:not([type=hidden]), textarea, select') || wrap.querySelector('button:not([data-close])') || wrap.querySelector('button');
    (first || dialog).focus();
    onMount && onMount(wrap.firstElementChild, close);
    return close;
  }
  function toast(msg, ic = 'check') {
    let box = $('.toasts');
    if (!box) { box = document.createElement('div'); box.className = 'toasts'; box.setAttribute('role', 'status'); document.body.appendChild(box); }
    const t = document.createElement('div');
    t.className = 'toast'; t.innerHTML = `${icon(ic)}<span>${msg}</span>`;
    box.appendChild(t);
    setTimeout(() => t.remove(), 3400);
  }

  // ---------- Shell ----------
  function shell(activeNav = 'trilhas') {
    const main = $('#main');
    const nav = [
      ['dashboard', 'widget.html', 'layout', 'Dashboard'],
      ['cursos', '#', 'grad', 'Cursos'],
      ['tarefas', '#', 'kanban', 'Tarefas e Projetos'],
      ['mensagens', '#', 'mail', 'Mensagens'],
      ['trilhas', 'index.html', 'route', 'Trilhas'],
      ['tutorial', '#', 'help', 'Tutorial'],
    ];
    const activeLabel = (nav.find(([k]) => k === activeNav) || nav[4])[3];
    const firstName = DATA.me.name.split(' ')[0];
    const wrap = document.createElement('div');
    wrap.className = 'shell';
    wrap.innerHTML = `
      <header class="topbar">
        <button class="icon-btn menu-btn" type="button" aria-label="Abrir menu" data-menu>${icon('menu')}</button>
        <a class="topbar-logo" href="index.html" title="Início"><img class="logo-light" src="assets/logo-claro.png" alt="Vértice"><img class="logo-dark" src="assets/logo-escuro.png" alt="Vértice"></a>
        <span class="topbar-sep" aria-hidden="true"></span>
        <span class="topbar-mod">${esc(activeLabel)}</span>
        <span class="proto-tag">Protótipo · dados fictícios</span>
        <span class="topbar-spacer"></span>
        <button class="icon-btn" type="button" data-theme-toggle aria-label="Alternar tema claro/escuro">${icon(root.dataset.theme === 'dark' ? 'sun' : 'moon')}</button>
        <span class="user-chip" title="${esc(DATA.me.name)}"><span class="avatar">${DATA.me.initials}</span><span class="user-chip-name">${esc(firstName)}</span></span>
      </header>
      <div class="shell-backdrop" data-menu-close aria-hidden="true"></div>
      <nav class="sidebar" aria-label="Módulos">
        <span class="sidebar-label">Ecossistema Vértice</span>
        ${nav.map(([k, href, ic, label]) => `<a class="nav-item ${k === activeNav ? 'active' : ''} ${href === '#' ? 'muted' : ''}" href="${href}" ${href === '#' ? 'data-out' : ''} ${k === activeNav ? 'aria-current="page"' : ''}>${icon(ic)}${label}</a>`).join('')}
        <div class="sidebar-foot">
          <span class="sidebar-campus-dot">Canvas integrado</span>
          <b>PUC Minas · TI</b>
          <span>Ambiente acadêmico</span>
        </div>
      </nav>`;
    main.parentNode.insertBefore(wrap, main);
    // Tabelas: cada célula recebe o nome da coluna (vira rótulo no celular)
    const labelTables = () => $$('table.table').forEach((tb) => {
      const heads = $$('thead th', tb).map((th) => th.textContent.trim());
      if (heads.length) $$('tbody tr', tb).forEach((tr) => Array.from(tr.children).forEach((td, i) => { if (!td.dataset.label) td.dataset.label = heads[i] || ''; }));
    });
    new MutationObserver(labelTables).observe(main, { childList: true, subtree: true });
    wrap.appendChild(main);
    main.classList.add('main');

    wrap.addEventListener('click', (e) => {
      if (e.target.closest('[data-out]')) { e.preventDefault(); toast('Fora do protótipo: só o módulo Trilhas foi simulado.', 'info'); }
      if (e.target.closest('[data-menu]')) wrap.classList.toggle('nav-open');
      if (e.target.closest('[data-menu-close]')) wrap.classList.remove('nav-open');
      const tt = e.target.closest('[data-theme-toggle]');
      if (tt) {
        root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        localStorage.setItem('vtx-theme', root.dataset.theme);
        tt.innerHTML = icon(root.dataset.theme === 'dark' ? 'sun' : 'moon');
      }
    });
    document.addEventListener('click', (e) => { if (e.target.closest('[data-ext]')) toast('Material de exemplo: no Vértice real, abre o link ou baixa o arquivo.', 'link'); });
    initBgDots();
    demoPanel();
  }

  // Grade de pontinhos de fundo com deformação leve ao passar o mouse
  function initBgDots() {
    if ($('.bg-dots')) return;
    const canvas = document.createElement('canvas');
    canvas.className = 'bg-dots';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    const GAP = 26, RADIUS = 150, STRENGTH = 11;
    let w = 0, h = 0, dpr = 1, color = '';
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    let raf = 0;

    function readColor() {
      const div = getComputedStyle(root).getPropertyValue('--ds-divider').trim() || '#b9c4b8';
      ctx.fillStyle = div;
      color = ctx.fillStyle;
    }

    function draw() {
      raf = 0;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      ctx.globalAlpha = root.dataset.theme === 'dark' ? 0.34 : 0.42;

      mouse.x += (mouse.tx - mouse.x) * 0.14;
      mouse.y += (mouse.ty - mouse.y) * 0.14;

      const r2 = RADIUS * RADIUS;
      const startX = GAP / 2, startY = GAP / 2;
      for (let y = startY; y < h; y += GAP) {
        for (let x = startX; x < w; x += GAP) {
          let px = x, py = y, sz = 1.05;
          if (!calm() && mouse.x > -9000) {
            const dx = x - mouse.x, dy = y - mouse.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < r2 && d2 > 0.01) {
              const d = Math.sqrt(d2);
              const t = 1 - d / RADIUS;
              const push = t * t * STRENGTH;
              px += (dx / d) * push;
              py += (dy / d) * push;
              sz = 1.05 + t * 0.55;
            }
          }
          ctx.beginPath();
          ctx.arc(px, py, sz, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const moved = Math.abs(mouse.tx - mouse.x) > 0.25 || Math.abs(mouse.ty - mouse.y) > 0.25;
      if (!calm() && moved) raf = requestAnimationFrame(draw);
    }

    const schedule = () => { if (!raf) raf = requestAnimationFrame(draw); };
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      readColor();
      schedule();
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    if (!calm()) {
      window.addEventListener('pointermove', (e) => {
        mouse.tx = e.clientX;
        mouse.ty = e.clientY;
        schedule();
      }, { passive: true });
      document.addEventListener('pointerleave', () => {
        mouse.tx = -9999;
        mouse.ty = -9999;
        schedule();
      });
    }
    new MutationObserver(() => { readColor(); schedule(); }).observe(root, { attributes: true, attributeFilter: ['data-theme', 'data-palette'] });
  }

  function demoPanel() {
    const fab = document.createElement('button');
    fab.className = 'demo-fab'; fab.type = 'button'; fab.innerHTML = `${icon('flask', 'icon-sm')}Painel da demo`;
    fab.setAttribute('aria-expanded', 'false');
    const panel = document.createElement('div');
    panel.className = 'demo-panel'; panel.hidden = true;
    panel.innerHTML = `
      <span class="eyebrow">Controles da demonstração</span>
      <label class="switch"><span>Tenho chave de IA cadastrada em /perfil</span><input type="checkbox" data-ai ${state.aiKey ? 'checked' : ''}></label>
      <label class="switch"><span>Paleta Clássico (azul/laranja)</span><input type="checkbox" data-pal ${root.dataset.palette === 'classico' ? 'checked' : ''}></label>
      <p class="soft" style="font-size:12px">Tudo o que você cria fica salvo neste navegador. Reiniciar volta aos dados de exemplo.</p>
      <div class="stack" style="gap:6px" data-demo-actions></div>
      <button class="btn btn-ghost btn-sm" type="button" data-reset>Reiniciar demo</button>`;
    document.body.append(fab, panel);
    fab.addEventListener('click', () => { panel.hidden = !panel.hidden; fab.setAttribute('aria-expanded', String(!panel.hidden)); });
    $('[data-ai]', panel).addEventListener('change', (e) => { state.aiKey = e.target.checked; save(); toast(state.aiKey ? 'Chave de IA ativa na demo.' : 'Sem chave de IA: correções por IA vão aguardar.', 'sparkles'); document.dispatchEvent(new Event('vtx:change')); });
    $('[data-pal]', panel).addEventListener('change', (e) => {
      if (e.target.checked) { root.dataset.palette = 'classico'; localStorage.setItem('vtx-palette', 'classico'); }
      else { delete root.dataset.palette; localStorage.removeItem('vtx-palette'); }
    });
    panel.addEventListener('click', (e) => { const b = e.target.closest('[data-demo-act]'); if (b) { demoActions[Number(b.dataset.demoAct)].fn(); refreshDemo(); } });
    document.addEventListener('vtx:change', refreshDemo);
    refreshDemo();
    $('[data-reset]', panel).addEventListener('click', () => { if (confirm('Apagar tudo o que foi criado na demo e voltar aos dados de exemplo?')) reset(); });
  }

  // Página "não encontrada" para ?id inválido (sem cair em outra trilha)
  function notFound(what = 'Trilha') { $('#main').innerHTML = `<div class="empty"><h3>${what} não encontrada</h3><p>O link pode estar errado ou a trilha foi excluída.</p><a class="btn btn-secondary" href="explorar.html">Ir para o catálogo</a></div>`; }
  window.VTX = { realEnrollment, missingPrereqs, certificates, insignias, demoAction, refreshDemo, notFound, discipline, extension, isTeacherOf, contextOf, DATA, state, save, esc, $, $$, param, uid, clone, icon, icons: P, md, youtubeId, readFile, fmtSize, isUrl, normalizeStep, allTrails, trailById, ownTrail, course, hasAccess, isBanned, LABEL, stepStates, progress, currentStepIndex, isDone, pendingFor, badges, cover, bar, trailCard, hero, subnav, materialView, modal, toast, shell };
})();
