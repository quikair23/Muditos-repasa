/* =====================================================================
   MOTOR  ·  (no hace falta tocar nada de aquí para hacer un tema nuevo)
   ===================================================================== */
const ROUND = CONFIG.ronda || 6, EXAM_SIZE = 15, K = CONFIG.clave;
const $ = s => document.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const frac = (a, b) => `<span class="fr"><span class="fr-n">${a}</span><span class="fr-d">${b}</span></span>`;
/* Texto → HTML con fracciones apiladas */
function fx(s){
  let h = esc(s);
  h = h.replace(/\{([^|{}]*)\|([^{}]*)\}/g, (m, a, b) => frac(a, b));
  h = h.replace(/(\d+)\/(\d+)/g, (m, a, b) => frac(a, b));
  return h.replace(/\*([^*]+)\*/g, '<b>$1</b>');
}
/* Línea con huecos [..] → HTML. mode: 'input' (botones), 'answer' (solución) o 'user' (valores dados) */
function lineHTML(line, mode, store, vals){
  const toks = [];
  let h = line.replace(/\[([^\]]*)\]/g, (m, a) => { toks.push(a); return '\u0001' + (toks.length - 1) + '\u0002'; });
  h = fx(h);
  const base = store ? store.length : 0;
  toks.forEach(t => store && store.push(t.split('|')));
  return h.replace(/\u0001(\d+)\u0002/g, (m, k) => {
    k = +k; const alts = toks[k].split('|');
    if (mode === 'input') return `<button type="button" class="blank" data-k="${base + k}">&nbsp;</button>`;
    if (mode === 'answer') return `<b class="bv">${fx(alts[0])}</b>`;
    const v = vals ? vals[base + k] : ''; return `<b class="bv">${v ? fx(v) : '—'}</b>`;
  });
}
const norm = s => String(s).replace(/\s+/g, '').replace(/\./g, ',').replace(/[−–]/g, '-').toLowerCase();
function numOk(v, alts){
  const n = norm(v), re = /^-?\d+(,\d+)?$/;
  return alts.some(a => { const b = norm(a); if (n === b) return true;
    return re.test(n) && re.test(b) && parseFloat(n.replace(',', '.')) === parseFloat(b.replace(',', '.')); });
}
/* Respuestas escritas: sin distinguir mayúsculas, espacios de más ni punto final. Las tildes se perdonan (salvo exact:true) */
const plain = s => String(s).trim().replace(/\s+/g, ' ').replace(/\.+$/, '').toLowerCase();
const noTilde = s => s.replace(/ñ/g, '\u0001').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\u0001/g, 'ñ');
function wordOk(v, alts, exact){
  if (!String(v).trim()) return false;
  if (exact) return alts.some(a => String(v).trim().replace(/\s+/g, ' ') === a);
  const p = noTilde(plain(v));
  return alts.some(a => noTilde(plain(a)) === p) || numOk(v, alts);
}
const wordExact = (v, alts) => alts.some(a => plain(a) === plain(v)) || numOk(v, alts);
const peso = u => u.peso ?? 1;

/* ---------- Almacenamiento (en este dispositivo + copia en la cuenta del alumno) ---------- */
const MEM = {};
function store(key, val){
  try {
    if (val === undefined){ const v = localStorage.getItem(key); return v ? JSON.parse(v) : (MEM[key] ?? null); }
    localStorage.setItem(key, JSON.stringify(val));
  } catch(e){ if (val === undefined) return MEM[key] ?? null; }
  if (val !== undefined) MEM[key] = val;
}
const PKEY = K + '_perfiles', GKEY = K + '_partidas', TKEY = 'rep6_modo';
const loadGames = () => { const g = store(GKEY); return Array.isArray(g) ? g : []; };
const nube = () => { if (window.REP6API) REP6API.programarSubida(K); };
const saveGames = g => { store(GKEY, g); nube(); };
const pausedGame = uid => loadGames().find(g => !g.done && g.name === S.name && g.unitId === uid);
function prof(name = S.name){ const all = store(PKEY) || {}; return Object.assign({xp:0, badges:[], seen:{}, best:{}, done:{}}, all[name] || {}); }
function saveProf(p, name = S.name){ const all = store(PKEY) || {}; all[name] = p; store(PKEY, all); nube(); }

/* ---------- Modo claro / oscuro ---------- */
const effTheme = () => document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
function paintThemeBtns(){ const d = effTheme() === 'dark'; document.querySelectorAll('.theme-btn').forEach(b => { b.textContent = d ? '☀️' : '🌙'; b.title = d ? 'Modo claro' : 'Modo oscuro'; }); }
(() => { const t = store(TKEY); if (t === 'dark' || t === 'light') document.documentElement.dataset.theme = t; paintThemeBtns(); })();
document.addEventListener('click', e => { const b = e.target.closest('.theme-btn'); if (!b) return;
  const t = effTheme() === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = t; store(TKEY, t); paintThemeBtns(); });
try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paintThemeBtns); } catch(e){}

/* ---------- Niveles e insignias ---------- */
const LEVELS = ['Novato','Aprendiz','Explorador','Avanzado','Experto','Maestro','Crack','Leyenda'];
const needXP = L => 50 * L * (L - 1);
function levelOf(xp){ let L = 1; while (xp >= needXP(L + 1)) L++; return {L, name:LEVELS[Math.min(L, LEVELS.length) - 1], from:needXP(L), to:needXP(L + 1)}; }
const BADGES = [
  {id:'racha5',   ic:'🔥', name:'En racha',       desc:'5 aciertos seguidos'},
  {id:'racha10',  ic:'⚡', name:'Imparable',      desc:'10 aciertos seguidos'},
  {id:'perfecta', ic:'🎯', name:'Ronda perfecta', desc:'Una práctica entera a la primera'},
  {id:'examen9',  ic:'🏅', name:'Sobresaliente',  desc:'Un 9 o más en un examen'},
  {id:'todos',    ic:'🧭', name:'Explorador',     desc:'Has practicado todos los apartados'},
  {id:'completo', ic:'📚', name:'Lo has visto todo', desc:'Has visto todas las preguntas de un apartado'},
];
function award(id){ const p = prof(); if (p.badges.includes(id)) return; p.badges.push(id); saveProf(p);
  const b = BADGES.find(x => x.id === id); S.newBadges.push(id); toast(`${b.ic} Insignia nueva: ${b.name}`); }

/* ---------- Avisos ---------- */
let toastT;
function toast(msg){ const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600); }
function ask({title, text = '', yes, no, danger}){
  return new Promise(res => {
    $('#mTitle').textContent = title; $('#mText').textContent = text; $('#mText').hidden = !text;
    const y = $('#mYes'), n = $('#mNo'); y.textContent = yes; n.textContent = no; y.className = 'btn' + (danger ? ' danger' : '');
    const m = $('#modal'); m.hidden = false; y.focus();
    const done = v => { m.hidden = true; y.onclick = n.onclick = m.onclick = null; res(v); };
    y.onclick = () => done(true); n.onclick = () => done(false); m.onclick = e => { if (e.target === m) done(null); };
  });
}
function show(id){ document.querySelectorAll('.screen').forEach(s => s.classList.remove('active')); $(id).classList.add('active'); window.scrollTo(0, 0); }
const fmtN = n => String(Math.round(n * 10) / 10).replace('.', ',');
const gradeCls = n => n >= 7 ? 'good' : n >= 5 ? 'warn' : 'bad';

/* ---------- Registro de preguntas, exámenes y fichas ---------- */
const QBYID = {};
/* Las preguntas propias de examen de un apartado (exam:[…] en el tema) se pasan a «examQs»:
   en el motor, «exam» solo marca las unidades que SON exámenes (si no, el apartado se jugaba como examen). */
UNITS.forEach(u => { u.label = 'Apartado ' + u.num; u.questions.forEach((q, i) => { q.id = u.id + '-' + i; q._u = u; QBYID[q.id] = q; });
  u.examQs = Array.isArray(u.exam) ? u.exam : []; delete u.exam;
  u.examQs.forEach((q, i) => { q.id = u.id + '-e' + i; q._u = u; QBYID[q.id] = q; }); });
/* Preguntas para los exámenes: las propias del apartado (exam:[…]) si las tiene; si no, las de práctica */
const exPool = u => u.examQs.length ? u.examQs : u.questions;
const MIX = {id:'mezcla', label:'Todo el tema', title:'Mezcla rápida', mix:true, get questions(){ return UNITS.flatMap(u => u.questions); }};
function seeded(seed){ return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
/* Exámenes: cada apartado aporta preguntas según su peso (peso 1 por defecto; los apartados
   secundarios pueden llevar peso:0.4, por ejemplo). Son fijos: siempre salen las mismas preguntas. */
const EXAMS = (() => {
  const rnd = seeded(2026), sh = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pesoEx = u => u.sinExamen ? 0 : peso(u);   // sinExamen:true → el apartado no entra en los exámenes
  const len = UNITS.map(u => u.sinExamen ? 0 : exPool(u).length);
  const total = len.reduce((a, b) => a + b, 0);
  const n = Math.min(CONFIG.examenes || 5, Math.floor(total / EXAM_SIZE));
  const P = UNITS.reduce((s, u) => s + pesoEx(u), 0);
  const raw = UNITS.map(u => EXAM_SIZE * pesoEx(u) / P);
  const cupo = raw.map((r, i) => Math.min(Math.floor(r), len[i]));
  let falta = EXAM_SIZE - cupo.reduce((a, b) => a + b, 0);
  const orden = raw.map((r, i) => ({i, d: r - Math.floor(r), t: rnd()})).sort((a, b) => b.d - a.d || a.t - b.t);
  while (falta > 0 && orden.some(o => cupo[o.i] < len[o.i])){
    for (const o of orden){ if (falta > 0 && cupo[o.i] < len[o.i]){ cupo[o.i]++; falta--; } }
  }
  const pools = UNITS.map(u => ({qs: sh(exPool(u)), k: 0}));
  const take = p => { if (p.k >= p.qs.length){ p.qs = sh(p.qs); p.k = 0; } return p.qs[p.k++]; };
  return Array.from({length:n}, (_, e) => {
    const qs = [];
    UNITS.forEach((u, i) => { for (let c = 0; c < cupo[i]; c++){ let q; do q = take(pools[i]); while (qs.includes(q)); qs.push(q); } });
    return {id:'examen' + (e + 1), label:'Examen', title:'Examen ' + (e + 1), exam:true, questions: sh(qs)};
  });
})();
const FICHAS = FICHAS_DATA.map((qs, fi) => {
  const f = {id:'ficha' + (fi + 1), label:'Ficha de clase', title:'Ficha ' + (fi + 1), ficha:true, questions:[]};
  qs.forEach((q, i) => { const x = {...q, id:f.id + '-' + i, _u:UNITS.find(u => u.id === q.sec) || UNITS[0]}; f.questions.push(x); QBYID[x.id] = x; });
  return f;
});
const FALLOS = {id:'fallos', label:'Repaso', title:'Repaso de fallos', virtual:true};

/* =====================================================================
   CÁLCULO MENTAL (solo en el tema que lleva CONFIG.calculoMental:true: «mat-mental»)
   Adaptativo: 8 niveles. Cada serie trae 10 cálculos (8 de su nivel y 2 de
   repaso de niveles anteriores), cada uno con su barra de tiempo. Con 8 o más
   aciertos sube de nivel; con menos de 5 baja; si no, se queda. El nivel es
   común a todos los temas de Mate (clave «rep6_mental», guardada en la cuenta).
   ===================================================================== */
const MENTAL_ON = CONFIG.calculoMental === true;
const MENTAL_N = 10, MENTAL_TIME = [15, 20, 25, 30, 20, 25, 30, 30], MKEY = 'rep6_mental';
const MENTAL_NOMBRES = ['Sumas, restas, multiplicaciones y divisiones básicas','Las cuatro operaciones con dos cifras','Operaciones combinadas sin paréntesis',
  'Operaciones combinadas con paréntesis','Por 10, 100 y 1 000, y trucos','Decimales','Fracciones','Mezcla de todo'];
const MENTALU = {id:'mental', label:'Cálculo mental', title:'Serie de cálculo mental', mental:true, questions:[]};
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pickOne = a => a[Math.floor(Math.random() * a.length)];
const rd = (a, b) => { let v; do v = ri(a, b); while (v % 10 === 0); return v; };   // sin ceros al final (para que el decimal no quede «entero»)
const gcd = (a, b) => b ? gcd(b, a % b) : a;
/* Entero v con «dec» cifras decimales → texto: nf(345, 2) = '3,45' · miles con espacio: nf(4700) = '4 700' */
function nf(v, dec = 0){
  const s = String(Math.abs(v)).padStart(dec + 1, '0');
  let ent = dec ? s.slice(0, -dec) : s; const fr = dec ? s.slice(-dec).replace(/0+$/, '') : '';
  if (ent.length > 3) ent = ent.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return (v < 0 ? '−' : '') + ent + (fr ? ',' + fr : '');
}
/* Cada generador devuelve [cálculo, respuesta (o lista de válidas), truco opcional] */
/* Fracción p/q con su forma simplificada (y entera, si sale) como respuestas válidas */
const fracAlts = (p, q) => { const g = gcd(p, q), alts = [`${p}/${q}`]; if (g === q) alts.push(String(p / q)); else if (g > 1) alts.push(`${p / g}/${q / g}`); return alts; };
const JERAR = 'Primero las multiplicaciones y divisiones; después, las sumas y restas.', PAREN = 'Primero lo que está dentro del paréntesis.';
const MENTAL_GEN = [
  [ // 1 · Básicas
    () => { const a = ri(2, 9), b = ri(2, 9); return [`${a} + ${b}`, a + b]; },
    () => { const a = ri(1, 9) * 10, b = ri(1, 9) * 10; return [`${a} + ${b}`, a + b, 'Suma las decenas: es como sumar unidades y añadir un cero.']; },
    () => { const a = ri(10, 18), b = ri(2, 9); return [`${a} − ${b}`, a - b]; },
    () => { const a = ri(3, 9), b = ri(1, a - 1); return [`${a} − ${b}`, a - b]; },
    () => { const a = ri(2, 9), b = ri(2, 9); return [`${a} × ${b}`, a * b, `Tabla del ${a}.`]; },
    () => { const b = ri(2, 9), c = ri(2, 9); return [`${b * c} : ${b}`, c, `Piensa en la tabla del ${b}: ${b} × ? = ${b * c}.`]; },
  ],
  [ // 2 · Las cuatro operaciones con dos cifras
    () => { const a = ri(11, 69), b = ri(11, 29); return [`${a} + ${b}`, a + b, 'Suma primero las decenas y luego las unidades.']; },
    () => { const a = ri(41, 99), b = ri(12, a - 11); return [`${a} − ${b}`, a - b]; },
    () => { const a = ri(12, 49), b = ri(2, 9), d = Math.floor(a / 10) * 10; return [`${a} × ${b}`, a * b, `Descompón: ${d} × ${b} + ${a - d} × ${b} = ${d * b} + ${(a - d) * b}.`]; },
    () => { const b = ri(2, 9), c = ri(11, 25); return [`${b * c} : ${b}`, c, `Reparte por partes: ¿cuántas veces cabe ${b} en ${b * c}?`]; },
    () => { const a = ri(11, 89); return [`100 − ${a}`, 100 - a, 'Piensa cuánto le falta para llegar a 100.']; },
  ],
  [ // 3 · Combinadas sin paréntesis
    () => { const a = ri(2, 20), b = ri(2, 9), c = ri(2, 9); return [`${a} + ${b} × ${c}`, a + b * c, JERAR]; },
    () => { const a = ri(2, 9), b = ri(2, 9), c = ri(1, Math.min(20, a * b - 1)); return [`${a} × ${b} − ${c}`, a * b - c, JERAR]; },
    () => { const k = ri(2, 9), c = ri(2, 9), a = ri(k + 1, k + 20); return [`${a} − ${c * k} : ${c}`, a - k, JERAR]; },
    () => { const k = ri(2, 9), c = ri(2, 9), a = ri(2, 20); return [`${a} + ${c * k} : ${c}`, a + k, JERAR]; },
    () => { const a = ri(2, 6), b = ri(2, 6), c = ri(2, 6), d = ri(2, 6); return [`${a} × ${b} + ${c} × ${d}`, a * b + c * d, JERAR]; },
  ],
  [ // 4 · Combinadas con paréntesis
    () => { const a = ri(2, 9), b = ri(2, 9), c = ri(2, 6); return [`(${a} + ${b}) × ${c}`, (a + b) * c, PAREN]; },
    () => { const a = ri(10, 20), b = ri(2, a - 2), c = ri(2, 5); return [`(${a} − ${b}) × ${c}`, (a - b) * c, PAREN]; },
    () => { const a = ri(2, 6), b = ri(2, 9), c = ri(2, 9); return [`${a} × (${b} + ${c})`, a * (b + c), PAREN]; },
    () => { const b = ri(1, 5), c = ri(1, 5), k = ri(2, 9); return [`${(b + c) * k} : (${b} + ${c})`, k, PAREN]; },
    () => { const c = ri(2, 9), k = ri(2, 9), s = c * k, a = ri(1, s - 1); return [`(${a} + ${s - a}) : ${c}`, k, PAREN]; },
    () => { const a = ri(20, 50), b = ri(2, 9), c = ri(2, 9); return [`${a} − (${b} + ${c})`, a - b - c, PAREN]; },
  ],
  [ // 5 · Por 10, 100, 1 000 y trucos
    () => { const a = ri(12, 99), p = pickOne([10, 100, 1000]); return [`${a} × ${nf(p)}`, a * p, `Por ${nf(p)}: añade ${p === 10 ? 'un cero' : p === 100 ? 'dos ceros' : 'tres ceros'}.`]; },
    () => { const a = ri(3, 99), p = pickOne([10, 100]); return [`${nf(a * p)} : ${p}`, a, `Entre ${p}: quita ${p === 10 ? 'un cero' : 'dos ceros'}.`]; },
    () => { const a = ri(12, 98); return [`${a} × 5`, a * 5, 'Truco: multiplica por 10 y divide entre 2.']; },
    () => { const a = ri(12, 45); return [`${a} × 11`, a * 11, 'Truco: multiplica por 10 y súmale el número otra vez.']; },
    () => { const a = ri(2, 12) * 4; return [`${a} × 25`, a * 25, 'Truco: por 25 es lo mismo que por 100 y entre 4.']; },
    () => { const a = ri(16, 249); return [`Doble de ${a}`, 2 * a]; },
    () => { const a = ri(26, 249) * 2; return [`Mitad de ${a}`, a / 2]; },
  ],
  [ // 6 · Decimales
    () => { const a = rd(11, 49), b = rd(11, 49); return [`${nf(a, 1)} + ${nf(b, 1)}`, nf(a + b, 1)]; },
    () => { const a = rd(21, 99), b = rd(11, a - 1); return [`${nf(a, 1)} − ${nf(b, 1)}`, nf(a - b, 1)]; },
    () => { if (Math.random() < .5){ const a = rd(11, 95); return [`10 − ${nf(a, 1)}`, nf(100 - a, 1)]; } const a = rd(5, 95); return [`1 − ${nf(a, 2)}`, nf(100 - a, 2)]; },
    () => { const d = pickOne([1, 2]), v = d === 1 ? rd(11, 99) : rd(101, 999), p = pickOne([10, 100, 1000]);
      return [`${nf(v, d)} × ${nf(p)}`, nf(v * p, d), 'Mueve la coma hacia la derecha tantos lugares como ceros.']; },
    () => { const v = rd(11, 999), p = pickOne([10, 100]); return [`${nf(v, 1)} : ${p}`, nf(v, p === 10 ? 2 : 3), 'Mueve la coma hacia la izquierda tantos lugares como ceros.']; },
    () => { const a = rd(101, 899), b = rd(11, 59); return [`${nf(a, 2)} + ${nf(b, 1)}`, nf(a + b * 10, 2), 'Suma primero las unidades y luego los decimales.']; },
  ],
  [ // 7 · Fracciones
    () => { const den = pickOne([2, 3, 4, 5, 6, 8, 10]), num = ri(1, den - 1), k = ri(3, 12); return [`${num}/${den} de ${den * k}`, num * k, `Divide entre ${den} y multiplica por ${num}.`]; },
    () => { const n = ri(2, 7), den = ri(3, 9), num = ri(1, den - 1);
      return [`${n} × ${num}/${den}`, fracAlts(n * num, den), 'Multiplica el número por el numerador; el denominador no cambia.']; },
    () => { const den = ri(3, 12), a = ri(1, den - 2), b = ri(1, den - 1 - a); return [`${a}/${den} + ${b}/${den}`, fracAlts(a + b, den), 'Mismo denominador: suma los numeradores.']; },
    () => { const den = ri(3, 12), a = ri(2, den - 1), b = ri(1, a - 1); return [`${a}/${den} − ${b}/${den}`, fracAlts(a - b, den), 'Mismo denominador: resta los numeradores.']; },
    () => { const [d1, d2] = pickOne([[2, 4], [2, 6], [3, 6], [2, 8], [4, 8], [2, 10], [5, 10], [3, 9]]), x = ri(1, d1 - 1), y = ri(1, d2 - 1), m = d2 / d1;
      if (Math.random() < .5 || x * m <= y) return [`${x}/${d1} + ${y}/${d2}`, fracAlts(x * m + y, d2), `Pasa ${x}/${d1} a denominador ${d2}: ${x}/${d1} = ${x * m}/${d2}.`];
      return [`${x}/${d1} − ${y}/${d2}`, fracAlts(x * m - y, d2), `Pasa ${x}/${d1} a denominador ${d2}: ${x}/${d1} = ${x * m}/${d2}.`]; },
  ],
  [ // 8 · Mezcla de todo (con algunos más difíciles)
    () => { const a = ri(11, 19), b = ri(11, 19); return [`${a} × ${b}`, a * b, `${a} × ${b} = ${a} × 10 + ${a} × ${b - 10} = ${a * 10} + ${a * (b - 10)}.`]; },
    () => { const a = ri(101, 899); return [`1 000 − ${a}`, 1000 - a, 'Piensa cuánto le falta para llegar a 1 000.']; },
    () => { const a = ri(3, 9), b = ri(3, 9), c = ri(2, 9), d = ri(2, 9); return [`${a} × ${b} + ${c} × ${d}`, a * b + c * d, JERAR]; },
    () => { const a = ri(5, 12), b = ri(2, 9), c = ri(6, 12), d = ri(1, c - 2); return [`(${a} + ${b}) × (${c} − ${d})`, (a + b) * (c - d), PAREN]; },
    () => { const den = ri(3, 9), num = ri(2, den - 1), k = ri(6, 15); return [`${num}/${den} de ${den * k}`, num * k, `${den * k} : ${den} = ${k} → ${k} × ${num} = ${num * k}.`]; },
    () => pickOne(MENTAL_GEN[ri(2, 6)])(),
    () => pickOne(MENTAL_GEN[ri(2, 6)])(),
  ],
];
/* Nivel del alumno: se guarda cada serie en «rep6_mental_partidas»; el nivel es el de la última */
function nivelMental(){
  const g = (store(MKEY + '_partidas') || []).filter(x => x && x.name === S.name).sort((a, b) => (a.updated || '').localeCompare(b.updated || ''));
  const n = g.length ? g[g.length - 1].nivelNuevo : 1; return Math.min(8, Math.max(1, n || 1));
}
function guardaNivel(nivel, aciertos, nuevo){
  const all = store(MKEY + '_partidas'), list = Array.isArray(all) ? all : [];
  list.push({id:newId(), name:S.name, updated:new Date().toISOString(), nivel, aciertos, nivelNuevo:nuevo, done:true});
  store(MKEY + '_partidas', list.slice(-300)); if (window.REP6API) REP6API.programarSubida(MKEY);
}
const siguienteNivel = (nivel, aciertos) => aciertos >= 8 ? Math.min(8, nivel + 1) : aciertos < 5 ? Math.max(1, nivel - 1) : nivel;
function genMental(nivel){
  const stamp = Date.now().toString(36);
  const plan = Array(nivel > 1 ? 8 : 10).fill(nivel - 1).concat(nivel > 1 ? [ri(0, nivel - 2), ri(0, nivel - 2)] : []);
  let bolsa = [];
  const qs = plan.map((lv, k) => {
    let gen;
    if (lv === nivel - 1){ if (!bolsa.length) bolsa = shuffle(MENTAL_GEN[lv].map((_, i) => i)); gen = MENTAL_GEN[lv][bolsa.pop()]; }
    else gen = pickOne(MENTAL_GEN[lv]);
    const [expr, ans, info] = gen();
    const alts = [].concat(ans).map(a => typeof a === 'number' ? nf(a) : a);
    const q = {t:'num', q:'Calcula mentalmente.', lines:[`${expr} = [${alts.join('|')}]`], info, time:MENTAL_TIME[lv], lv:lv + 1, gen:true, id:`mental-${stamp}-${k}`, _u:MENTALU};
    QBYID[q.id] = q; return q;
  });
  return shuffle(qs);
}
/* Barra de tiempo */
if (!$('#tbar')) $('#qtext').insertAdjacentHTML('afterend', '<div class="tbar" id="tbar" hidden><i></i></div>');
const TM = {iv:null, end:0, total:1, left:0, paused:false, q:null};
const timeFrac = () => Math.max(0, TM.end - Date.now()) / TM.total;
function stopTimer(){ clearInterval(TM.iv); TM.iv = null; TM.paused = false; }
function tickTimer(){ const f = timeFrac(); $('#tbar i').style.width = (f * 100) + '%'; $('#tbar').classList.toggle('low', f < .3); if (f <= 0){ stopTimer(); timeUp(); } }
function startTimer(sec){ stopTimer(); TM.total = sec * 1000; TM.end = Date.now() + TM.total; TM.q = S.q; tickTimer(); TM.iv = setInterval(tickTimer, 100); }
function pauseTimer(){ if (TM.iv){ TM.left = TM.end - Date.now(); clearInterval(TM.iv); TM.iv = null; TM.paused = true; } }
function resumeTimer(){ if (TM.paused){ TM.paused = false; TM.end = Date.now() + TM.left; TM.iv = setInterval(tickTimer, 100); } }
function timeUp(){
  if (S.mode !== 'mental' || S.dock !== 'answer' || S.q !== TM.q) return;
  const q = S.q, api = S.api; S.tries = 1; api.check(); const ans = '⏱ ' + api.ans(); api.reveal();
  S.streak = 0; resolve(q, 0, ans, 0);
  setDock('next', '⏱ ¡Se acabó el tiempo!', 'La respuesta era: ' + answerHTML(q) + (q.info ? '<br>💡 ' + fx(q.info) : ''), 'ko');
}

const findUnit = id => [...UNITS, MIX, ...EXAMS, ...FICHAS, MENTALU].find(u => u.id === id);

/* Preguntas por ronda de un apartado: «ronda» del apartado si la tiene; si no, 5 en los de menos peso,
   7 en los de banco grande (21 o más) y 6 en el resto */
function roundSize(u){
  if (u.ronda) return Math.min(u.ronda, u.questions.length);
  return Math.min(peso(u) < 1 ? 5 : u.questions.length >= 21 ? 7 : 6, u.questions.length);
}
/* Elegir preguntas de práctica: primero las no vistas, luego las falladas, luego las menos repetidas.
   Así no se repite ninguna hasta haber visto todo el banco del apartado. */
function pickRound(qs, n){
  const seen = prof().seen, g0 = [], g1 = [], g2 = [];
  shuffle(qs).forEach(q => { const s = seen[q.id]; if (!s) g0.push(q); else if (!s.ok) g1.push(q); else g2.push(q); });
  g1.sort((a, b) => seen[a.id].n - seen[b.id].n);
  g2.sort((a, b) => seen[a.id].n - seen[b.id].n);
  return shuffle([...g0, ...g1, ...g2].slice(0, n));
}
/* Mezcla: apartados elegidos al azar según su peso, como mucho 2 preguntas de cada uno */
function pickMix(){
  const cnt = UNITS.map(() => 0), MAX = Math.max(2, Math.ceil(ROUND / UNITS.length));
  for (let k = 0; k < ROUND; k++){
    const pool = UNITS.map((u, i) => i).filter(i => cnt[i] < Math.min(MAX, UNITS[i].questions.length));
    if (!pool.length) break;
    const P = pool.reduce((s, i) => s + peso(UNITS[i]), 0); let r = Math.random() * P, j = 0;
    while (j < pool.length - 1 && r >= peso(UNITS[pool[j]])){ r -= peso(UNITS[pool[j]]); j++; }
    cnt[pool[j]]++;
  }
  return shuffle(UNITS.flatMap((u, i) => cnt[i] ? pickRound(u.questions, cnt[i]) : []));
}

/* =====================================================================
   TIPOS DE PREGUNTA
   Cada uno devuelve: ready(), check() → {score 0..1, why}, markWrong(),
   reveal(), lock(), ans() (HTML de lo que ha respondido el alumno)
   ===================================================================== */
const R = {};
R.choice = (q, ctx, fixed) => {
  const opts = fixed ? [q.a, ...q.w] : shuffle([q.a, ...q.w]);
  const short = opts.every(o => String(o).replace(/\s/g, '').length <= 7);
  const box = el('div', 'opts' + (short ? ' short' : opts.length % 2 === 0 ? ' two' : '')); let sel = null; const bs = [];
  opts.forEach(o => { const b = el('button', 'opt', fx(o)); b.type = 'button'; b._v = o;
    b.onclick = () => { bs.forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = o; ctx.change(); };
    bs.push(b); box.appendChild(b); });
  ctx.area.appendChild(box);
  let last = null;
  return {
    ready: () => sel != null,
    check(){ last = sel; return {score: sel === q.a ? 1 : 0, why: q.why && q.why[sel]}; },
    markWrong(){ bs.forEach(b => { if (b._v === sel){ b.classList.remove('sel'); b.classList.add('bad', 'shake'); b.disabled = true; } }); sel = null; },
    reveal(){ bs.forEach(b => { b.disabled = true; b.classList.remove('sel'); if (b._v === q.a) b.classList.add('good'); else if (b._v === last) b.classList.add('bad'); }); },
    lock(){ bs.forEach(b => b.disabled = true); },
    ans: () => fx(last ?? sel ?? '—'),
  };
};
R.tf = (q, ctx) => R.choice({...q, a: q.a ? 'Verdadero' : 'Falso', w: [q.a ? 'Falso' : 'Verdadero']}, ctx, true);
R.multi = (q, ctx) => {
  const opts = shuffle([...q.a, ...q.w]); const box = el('div', 'opts' + (opts.length % 2 === 0 ? ' two' : '')); const set = new Set(); const bs = [];
  opts.forEach(o => { const b = el('button', 'opt multi', fx(o)); b.type = 'button'; b._v = o;
    b.onclick = () => { set.has(o) ? set.delete(o) : set.add(o); b.classList.toggle('sel', set.has(o)); ctx.change(); };
    bs.push(b); box.appendChild(b); });
  ctx.area.appendChild(box);
  let last = [];
  return {
    ready: () => set.size > 0,
    check(){ last = [...set]; const g = last.filter(v => q.a.includes(v)).length, b = last.length - g;
      const score = g === q.a.length && b === 0 ? 1 : Math.max(0, Math.min(.99, (g - b) / q.a.length));
      return {score, why: b ? 'Has marcado alguna que no es.' : 'Te falta alguna por marcar.'}; },
    markWrong(){ bs.forEach(b => { if (set.has(b._v) && !q.a.includes(b._v)){ set.delete(b._v); b.classList.remove('sel'); b.classList.add('bad'); b.disabled = true; } }); },
    reveal(){ bs.forEach(b => { b.disabled = true; b.classList.remove('sel'); const ok = q.a.includes(b._v), s = last.includes(b._v);
      if (ok) b.classList.add(s ? 'good' : 'miss'); else if (s) b.classList.add('bad'); }); },
    lock(){ bs.forEach(b => b.disabled = true); },
    ans: () => (last.length ? last : [...set]).map(fx).join(' · ') || '—',
  };
};
R.tflist = (q, ctx) => {
  const box = el('div', 'tfl'); const vals = q.rows.map(() => null); const rows = [];
  q.rows.forEach(([txt], k) => {
    const r = el('div', 'tfr'); r.innerHTML = `<div class="t">${fx(txt)}</div><div class="bs"><button type="button" class="tfb" data-v="1">V</button><button type="button" class="tfb" data-v="0">F</button></div>`;
    r.querySelectorAll('.tfb').forEach(b => b.onclick = () => { vals[k] = b.dataset.v === '1'; r.classList.remove('bad');
      r.querySelectorAll('.tfb').forEach(x => x.classList.toggle('sel', x === b)); ctx.change(); });
    rows.push(r); box.appendChild(r); });
  ctx.area.appendChild(box);
  let last = [];
  return {
    ready: () => vals.every(v => v !== null),
    check(){ last = vals.slice(); return {score: q.rows.filter(([, a], k) => vals[k] === a).length / q.rows.length}; },
    markWrong(){ q.rows.forEach(([, a], k) => { if (vals[k] !== a){ vals[k] = null; rows[k].classList.add('bad'); rows[k].querySelectorAll('.tfb').forEach(x => x.classList.remove('sel')); } }); },
    reveal(){ q.rows.forEach(([, a], k) => { const r = rows[k]; r.classList.remove('bad'); r.classList.add(last[k] === a ? 'good' : 'bad');
      r.querySelectorAll('.tfb').forEach(x => { x.disabled = true; x.classList.toggle('sel', (x.dataset.v === '1') === a); }); }); },
    lock(){ rows.forEach(r => r.querySelectorAll('.tfb').forEach(x => x.disabled = true)); },
    ans: () => '<ul>' + q.rows.map(([t], k) => `<li>${fx(t)} → <b>${last[k] == null ? '—' : last[k] ? 'V' : 'F'}</b></li>`).join('') + '</ul>',
  };
};
R.classify = (q, ctx) => {
  const items = shuffle(q.items.map(([txt, bin], i) => ({txt, bin, i, at:-1})));
  const tray = el('div', 'tray'), bins = el('div', 'bins'); let sel = null, locked = false;
  const binEls = q.bins.map((name, b) => { const d = el('div', 'bin'); d.setAttribute('role', 'button'); d.tabIndex = 0; d.innerHTML = `<div class="bh">${fx(name)}</div><div class="bc"></div>`;
    d.onclick = e => { if (locked || e.target.closest('.chipq') || !sel) return; sel.at = b; sel.el.classList.remove('wasbad'); sel = null; paint(); ctx.change(); };
    bins.appendChild(d); return d; });
  items.forEach(it => { const c = el('button', 'chipq', fx(it.txt)); c.type = 'button'; it.el = c;
    c.onclick = e => { e.stopPropagation(); if (locked) return;
      if (it.at >= 0){ it.at = -1; sel = null; } else sel = sel === it ? null : it; paint(); ctx.change(); }; });
  function paint(){ items.forEach(it => { (it.at < 0 ? tray : binEls[it.at].querySelector('.bc')).appendChild(it.el); it.el.classList.toggle('sel', sel === it); });
    bins.classList.toggle('ready', !!sel); }
  ctx.area.append(tray, bins); paint();
  let last = [];
  return {
    ready: () => items.every(it => it.at >= 0),
    check(){ last = items.map(it => ({...it})); return {score: items.filter(it => it.at === it.bin).length / items.length}; },
    markWrong(){ items.forEach(it => { if (it.at !== it.bin){ it.at = -1; it.el.classList.add('wasbad'); } }); paint(); },
    reveal(){ locked = true; items.forEach(it => { const was = last.find(x => x.i === it.i); it.el.classList.remove('wasbad', 'sel');
      it.el.classList.add(was && was.at === it.bin ? 'good' : 'bad'); it.at = it.bin; }); sel = null; paint(); },
    lock(){ locked = true; },
    ans: () => '<ul>' + q.bins.map((b, k) => `<li><b>${fx(b)}:</b> ${(last.length ? last : items).filter(it => it.at === k).map(it => fx(it.txt)).join(', ') || '—'}</li>`).join('') + '</ul>',
  };
};
R.match = (q, ctx) => {
  const n = q.pairs.length, L = shuffle([...Array(n).keys()]), Rr = shuffle([...Array(n).keys()]);
  const pairOf = {}, color = {}; let selL = null, selR = null, locked = false, nextC = 0;
  const box = el('div', 'match'), cl = el('div', 'mcol'), cr = el('div', 'mcol'); box.append(cl, cr);
  const le = {}, re = {};
  L.forEach(i => { const b = el('button', 'mc', fx(q.pairs[i][0])); b.type = 'button'; b.onclick = () => tap('L', i); le[i] = b; cl.appendChild(b); });
  Rr.forEach(j => { const b = el('button', 'mc', fx(q.pairs[j][1])); b.type = 'button'; b.onclick = () => tap('R', j); re[j] = b; cr.appendChild(b); });
  const rightTaken = j => Object.values(pairOf).includes(j);
  function tap(side, k){
    if (locked) return;
    if (side === 'L'){ if (pairOf[k] != null){ delete pairOf[k]; selL = null; } else selL = selL === k ? null : k; }
    else { const owner = Object.keys(pairOf).find(i => pairOf[i] === k); if (owner != null){ delete pairOf[owner]; selR = null; } else selR = selR === k ? null : k; }
    if (selL != null && selR != null){ pairOf[selL] = selR; color[selL] = nextC++ % 5; selL = selR = null; }
    paint(); ctx.change();
  }
  function paint(){
    Object.values(le).forEach(b => b.className = 'mc'); Object.values(re).forEach(b => b.className = 'mc');
    Object.keys(pairOf).forEach(i => { le[i].classList.add('p' + color[i]); re[pairOf[i]].classList.add('p' + color[i]); });
    if (selL != null) le[selL].classList.add('sel'); if (selR != null) re[selR].classList.add('sel');
  }
  ctx.area.appendChild(box);
  let last = {};
  return {
    ready: () => Object.keys(pairOf).length === n,
    check(){ last = {...pairOf}; return {score: Object.keys(pairOf).filter(i => pairOf[i] === +i).length / n}; },
    markWrong(){ Object.keys(pairOf).forEach(i => { if (pairOf[i] !== +i){ const b = le[i]; delete pairOf[i]; setTimeout(() => b.classList.add('shake'), 0); } }); paint(); },
    reveal(){ locked = true; for (let i = 0; i < n; i++){ pairOf[i] = i; color[i] = i % 5; } paint();
      for (let i = 0; i < n; i++) if (last[i] !== i){ le[i].className = 'mc bad'; re[i].className = 'mc bad'; } else { le[i].className = 'mc good'; re[i].className = 'mc good'; } },
    lock(){ locked = true; },
    ans: () => '<ul>' + Object.keys(last).map(i => `<li>${fx(q.pairs[i][0])} → ${fx(q.pairs[last[i]][1])}</li>`).join('') + '</ul>',
  };
};
R.order = (q, ctx) => {
  const n = q.steps.length; let idx = shuffle([...Array(n).keys()]); if (idx.every((v, k) => v === k)) idx = idx.reverse();
  const slots = Array(n).fill(null); let locked = false;
  const sw = el('div', 'slots' + (q.h ? ' h' : '')), pool = el('div', 'pool');
  const sEls = slots.map((_, k) => { const b = el('button', 'slot'); b.type = 'button'; b.onclick = () => { if (locked || slots[k] == null) return; slots[k] = null; paint(); ctx.change(); }; sw.appendChild(b); return b; });
  const pEls = {}; idx.forEach(i => { const b = el('button', 'chipq', fx(q.steps[i])); b.type = 'button';
    b.onclick = () => { if (locked) return; const k = slots.indexOf(null); if (k < 0) return; slots[k] = i; paint(); ctx.change(); }; pEls[i] = b; pool.appendChild(b); });
  function paint(){ sEls.forEach((b, k) => { const v = slots[k]; b.innerHTML = v == null ? '' : fx(q.steps[v]); b.classList.toggle('filled', v != null); });
    Object.keys(pEls).forEach(i => pEls[i].classList.toggle('used', slots.includes(+i))); }
  ctx.area.append(sw, pool); paint();
  let last = [];
  return {
    ready: () => slots.every(v => v != null),
    check(){ last = slots.slice(); return {score: slots.filter((v, k) => v === k).length / n}; },
    markWrong(){ slots.forEach((v, k) => { if (v !== k){ slots[k] = null; sEls[k].classList.add('bad'); setTimeout(() => sEls[k].classList.remove('bad'), 900); } }); paint(); },
    reveal(){ locked = true; for (let k = 0; k < n; k++) slots[k] = k; paint(); sEls.forEach((b, k) => b.classList.add(last[k] === k ? 'good' : 'bad')); },
    lock(){ locked = true; },
    ans: () => (last.length ? last : slots).map(v => v == null ? '—' : fx(q.steps[v])).join(' → '),
  };
};
R.fill = (q, ctx) => {
  const alts = []; const box = el('div', 'textbox'); box.innerHTML = `<p>${lineHTML(q.text, 'input', alts)}</p>`;
  const blanks = [...box.querySelectorAll('.blank')], vals = blanks.map(() => null); let cur = 0, locked = false;
  const words = shuffle([...alts.map(a => a[0]), ...(q.extra || [])]);
  const bank = el('div', 'bank'); const tiles = words.map((w, t) => { const b = el('button', 'chipq', fx(w)); b.type = 'button'; b._w = w;
    b.onclick = () => { if (locked || cur < 0) return; if (vals[cur] != null) return; vals[cur] = t; b.classList.add('used'); b.style.visibility = 'hidden';
      cur = vals.findIndex(v => v == null); paint(); ctx.change(); }; bank.appendChild(b); return b; });
  blanks.forEach((b, k) => b.onclick = () => { if (locked) return; if (vals[k] != null){ tiles[vals[k]].style.visibility = ''; vals[k] = null; } cur = k; b.classList.remove('bad'); paint(); ctx.change(); });
  function paint(){ blanks.forEach((b, k) => { b.innerHTML = vals[k] == null ? '&nbsp;' : fx(words[vals[k]]); b.classList.toggle('filled', vals[k] != null); b.classList.toggle('cur', k === cur && !locked); }); }
  ctx.area.append(box, bank); paint();
  const val = k => vals[k] == null ? '' : words[vals[k]];
  let last = [];
  return {
    ready: () => vals.every(v => v != null),
    check(){ last = blanks.map((_, k) => val(k)); return {score: blanks.filter((_, k) => alts[k].includes(val(k))).length / blanks.length}; },
    markWrong(){ blanks.forEach((b, k) => { if (!alts[k].includes(val(k))){ tiles[vals[k]].style.visibility = ''; vals[k] = null; b.classList.add('bad'); } }); cur = vals.findIndex(v => v == null); paint(); },
    reveal(){ locked = true; blanks.forEach((b, k) => { const ok = alts[k].includes(last[k]); b.classList.remove('bad', 'cur');
      b.innerHTML = ok ? fx(last[k]) : `<s>${esc(last[k] || '')}</s>${fx(alts[k][0])}`; b.classList.add(ok ? 'good' : 'bad'); b.disabled = true; }); bank.hidden = true; },
    lock(){ locked = true; },
    ans: () => lineHTML(q.text, 'user', [], last),
  };
};
R.num = (q, ctx) => {
  const alts = []; const box = el('div', 'textbox');
  q.lines.forEach(line => { const p = el('p', 'nline'); p.innerHTML = lineHTML(line, 'input', alts); box.appendChild(p); });
  const blanks = [...box.querySelectorAll('.blank')], vals = blanks.map(() => ''); let cur = 0, locked = false;
  blanks.forEach((b, k) => b.onclick = () => { if (locked) return; cur = k; paint(); });
  function paint(){ blanks.forEach((b, k) => { b.innerHTML = vals[k] ? fx(vals[k]) : '&nbsp;'; b.classList.toggle('filled', !!vals[k]); b.classList.toggle('cur', k === cur && !locked); }); }
  function press(key){
    if (locked) return;
    if (key === 'del'){ vals[cur] = vals[cur].slice(0, -1); }
    else if (key === 'next'){ cur = (cur + 1) % blanks.length; }
    else if (vals[cur].length < 9){ vals[cur] += key; blanks[cur].classList.remove('bad'); }
    paint(); ctx.change();
  }
  const pad = el('div', 'keypad');
  [['7'],['8'],['9'],['⌫','del','fn'],['4'],['5'],['6'],['/','/','fn'],['1'],['2'],['3'],[',',',','fn'],['0','0','w2'],['Siguiente hueco','next','fn w2']].forEach(([lab, v, cls]) => {
    const b = el('button', 'key' + (cls ? ' ' + cls : ''), lab); b.type = 'button'; b.onclick = () => press(v || lab); pad.appendChild(b); });
  if (blanks.length < 2){ pad.lastChild.remove(); pad.querySelector('.key.w2').style.gridColumn = 'span 4'; }
  ctx.area.append(box, pad); paint();
  ctx.keys(e => { if (/^[0-9]$/.test(e.key)) press(e.key); else if (e.key === '/' ) press('/'); else if (e.key === ',' || e.key === '.') press(',');
    else if (e.key === 'Backspace'){ e.preventDefault(); press('del'); } else if (e.key === 'Tab'){ e.preventDefault(); press('next'); } else return false; return true; });
  let last = [];
  return {
    ready: () => vals.every(v => v.trim() !== ''),
    check(){ last = vals.slice(); return {score: blanks.filter((_, k) => numOk(vals[k], alts[k])).length / blanks.length}; },
    markWrong(){ blanks.forEach((b, k) => { if (!numOk(vals[k], alts[k])){ vals[k] = ''; b.classList.add('bad'); } }); cur = Math.max(0, vals.findIndex(v => !v)); paint(); },
    reveal(){ locked = true; blanks.forEach((b, k) => { const ok = numOk(last[k], alts[k]); b.classList.remove('bad', 'cur'); b.disabled = true;
      b.innerHTML = ok ? fx(last[k]) : `<s>${esc(last[k] || '')}</s>${fx(alts[k][0])}`; b.classList.add(ok ? 'good' : 'bad'); }); pad.hidden = true; },
    lock(){ locked = true; },
    ans: () => q.lines.map((l, i) => { const st = []; q.lines.slice(0, i).forEach(x => lineHTML(x, 'answer', st)); return lineHTML(l, 'user', st, last); }).join('<br>'),
  };
};

/* Escribir la respuesta: {q, a:'palabra'|['palabra','otra válida']}  o  {q, lines:['El … es el [corazón|el corazón].']}
   exact:true → exige mayúsculas y tildes exactas (para ortografía) */
const wLines = q => q.lines || ['[' + [].concat(q.a).join('|') + ']'];
const linesAns = (lines, vals) => lines.map((l, i) => { const st = []; lines.slice(0, i).forEach(x => lineHTML(x, 'answer', st)); return lineHTML(l, 'user', st, vals); }).join('<br>');
R.write = (q, ctx) => {
  const lines = wLines(q), alts = [], box = el('div', 'textbox wbox');
  lines.forEach(line => { const p = el('p', 'nline'); p.innerHTML = lineHTML(line, 'input', alts); box.appendChild(p); });
  const inputs = [...box.querySelectorAll('.blank')].map((b, k) => {
    const i = document.createElement('input'); i.type = 'text'; i.className = 'blank winput';
    i.autocomplete = 'off'; i.spellcheck = false; i.setAttribute('autocapitalize', 'none'); i.setAttribute('autocorrect', 'off');
    i.setAttribute('aria-label', lines.length > 1 || alts.length > 1 ? 'Respuesta ' + (k + 1) : 'Respuesta');
    i.style.width = `calc(${Math.max(5, Math.max(...alts[k].map(a => a.length)) + 2)}ch + 22px)`;
    i.oninput = () => { i.classList.remove('bad'); ctx.change(); };
    b.replaceWith(i); return i; });
  ctx.area.appendChild(box);
  if (matchMedia('(pointer:fine)').matches) setTimeout(() => inputs[0] && inputs[0].focus({preventScroll:true}), 60);
  ctx.keys(e => { if (e.key !== 'Enter') return false;
    const empty = inputs.find(i => !i.value.trim() && !i.disabled);
    if (empty && empty !== document.activeElement){ e.preventDefault(); empty.focus(); return true; }
    return false; });
  let last = [], locked = false;
  return {
    ready: () => inputs.every(i => i.value.trim() !== ''),
    check(){ last = inputs.map(i => i.value.trim()); const oks = last.map((v, k) => wordOk(v, alts[k], q.exact));
      const tildes = last.map((v, k) => oks[k] && !q.exact && !wordExact(v, alts[k]) ? alts[k][0] : null).filter(Boolean);
      return {score: oks.filter(Boolean).length / inputs.length,
        note: tildes.length ? `Ojo con las tildes: se escribe «${tildes.join('», «')}».` : ''}; },
    markWrong(){ inputs.forEach((i, k) => { if (!wordOk(i.value, alts[k], q.exact)){ i.value = ''; i.classList.add('bad'); } });
      const f = inputs.find(i => !i.value); if (f && matchMedia('(pointer:fine)').matches) f.focus({preventScroll:true}); },
    reveal(){ locked = true; inputs.forEach((i, k) => { const ok = wordOk(last[k], alts[k], q.exact);
      const shown = q.exact ? last[k] : alts[k].find(a => noTilde(plain(a)) === noTilde(plain(last[k]))) || (ok ? last[k] : alts[k][0]);
      const s = el('span', 'blank ' + (ok ? 'good' : 'bad'), ok ? esc(shown) : `<s>${esc(last[k] || '')}</s>${esc(alts[k][0])}`); i.replaceWith(s); }); },
    lock(){ locked = true; inputs.forEach(i => i.disabled = true); },
    ans: () => linesAns(lines, last.length ? last : inputs.map(i => i.value.trim())),
  };
};

/* Tocar en un dibujo o mapa.
   {q, svg:'<svg>… <path data-z="ebro" aria-label="Ebro" …/> …</svg>', a:'ebro'}   (a:[…] → hay que marcar varias)
   o con una imagen: {q, img:'url', w:800, h:600, zones:[['id', x, y, ancho, alto, 'Nombre'], …], a:'id'} */
function spotSVG(q){
  if (q.svg) return q.svg;
  return `<svg viewBox="0 0 ${q.w} ${q.h}" width="${q.w}" role="group"><image href="${esc(q.img)}" width="${q.w}" height="${q.h}"/>` +
    q.zones.map(([id, x, y, w, h, n]) => `<rect class="hot" data-z="${esc(id)}" aria-label="${esc(n || id)}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`).join('') + '</svg>';
}
/* Con count:N (sin a) vale cualquier conjunto de N zonas: «colorea 3/4 de la barra» → tocar 3 de sus 4 partes */
R.spot = (q, ctx) => {
  if (q.count) return spotCount(q, ctx);
  const multi = Array.isArray(q.a), A = [].concat(q.a), box = el('div', 'spot');
  box.innerHTML = spotSVG(q);
  const zs = [...box.querySelectorAll('[data-z]')], set = new Set(); let locked = false;
  const nameOf = id => { const z = zs.find(x => x.dataset.z === id); return z && z.getAttribute('aria-label') || id; };
  const paint = () => zs.forEach(z => z.classList.toggle('sel', set.has(z.dataset.z)));
  zs.forEach(z => { z.setAttribute('tabindex', '0'); z.setAttribute('role', 'button');
    const tap = () => { if (locked || z.classList.contains('off')) return; const id = z.dataset.z;
      if (multi) set.has(id) ? set.delete(id) : set.add(id); else { set.clear(); set.add(id); }
      paint(); ctx.change(); };
    z.addEventListener('click', tap);
    z.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); e.stopPropagation(); tap(); } }); });
  ctx.area.appendChild(box);
  let last = [];
  return {
    ready: () => set.size > 0,
    check(){ last = [...set];
      if (!multi) return {score: A.includes(last[0]) ? 1 : 0, why: q.why && q.why[last[0]]};
      const g = last.filter(v => A.includes(v)).length, b = last.length - g;
      return {score: g === A.length && b === 0 ? 1 : Math.max(0, Math.min(.99, (g - b) / A.length)), why: b ? 'Has marcado alguna que no es.' : 'Te falta alguna por marcar.'}; },
    markWrong(){ zs.forEach(z => { const id = z.dataset.z; if (set.has(id) && !A.includes(id)){ z.classList.add('bad', 'off'); } });
      [...set].forEach(id => { if (!A.includes(id)) set.delete(id); }); paint(); },
    reveal(){ locked = true; zs.forEach(z => { const id = z.dataset.z, ok = A.includes(id), s = last.includes(id);
      z.classList.remove('sel', 'off', 'bad'); if (ok) z.classList.add(s || !multi ? 'good' : 'miss'); else if (s) z.classList.add('bad'); }); },
    lock(){ locked = true; },
    ans: () => (last.length ? last : [...set]).map(id => esc(nameOf(id))).join(' · ') || '—',
  };
};
function spotCount(q, ctx){
  const N = q.count, box = el('div', 'spot'); box.innerHTML = spotSVG(q);
  const zs = [...box.querySelectorAll('[data-z]')], set = new Set(); let locked = false, last = [];
  const paint = () => zs.forEach(z => z.classList.toggle('sel', set.has(z.dataset.z)));
  zs.forEach(z => { z.setAttribute('tabindex', '0'); z.setAttribute('role', 'button');
    const tap = () => { if (locked) return; const id = z.dataset.z; set.has(id) ? set.delete(id) : set.add(id); paint(); ctx.change(); };
    z.addEventListener('click', tap);
    z.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); e.stopPropagation(); tap(); } }); });
  ctx.area.appendChild(box);
  return {
    ready: () => set.size > 0,
    check(){ last = [...set]; const ok = set.size === N; return {score: ok ? 1 : 0, why: ok ? '' : `Has marcado ${set.size} ${set.size === 1 ? 'parte' : 'partes'} y tienen que ser ${N}.`}; },
    markWrong(){},
    reveal(){ locked = true; const ok = last.length === N;
      zs.forEach((z, i) => { z.classList.remove('sel', 'good', 'bad', 'miss');
        if (ok){ if (last.includes(z.dataset.z)) z.classList.add('sel', 'good'); } else if (i < N) z.classList.add('sel', 'miss'); }); },
    lock(){ locked = true; },
    ans: () => { const n = (last.length ? last : [...set]).length; return `${n} ${n === 1 ? 'parte marcada' : 'partes marcadas'}`; },
  };
}
function spotAnswer(q){
  const t = document.createElement('template'); t.innerHTML = spotSVG(q);
  if (q.count){ [...t.content.querySelectorAll('[data-z]')].slice(0, q.count).forEach(z => z.classList.add('sel', 'good'));
    return `Marcar ${q.count} partes (por ejemplo, así):<div class="spot mini">${t.innerHTML}</div>`; }
  const A = [].concat(q.a);
  const names = A.map(id => { const z = [...t.content.querySelectorAll('[data-z]')].find(x => x.dataset.z === id); return esc(z && z.getAttribute('aria-label') || id); });
  t.content.querySelectorAll('[data-z]').forEach(z => { if (A.includes(z.dataset.z)) z.classList.add('good'); });
  return names.join(' · ') + `<div class="spot mini">${t.innerHTML}</div>`;
}

/* Solución correcta en texto (para el repaso) */
function answerHTML(q){
  switch (q.t){
    case 'choice': return fx(q.a);
    case 'tf': return q.a ? 'Verdadero' : 'Falso';
    case 'multi': return q.a.map(fx).join(' · ');
    case 'tflist': return '<ul>' + q.rows.map(([t, a]) => `<li>${fx(t)} → <b>${a ? 'V' : 'F'}</b></li>`).join('') + '</ul>';
    case 'classify': return '<ul>' + q.bins.map((b, k) => `<li><b>${fx(b)}:</b> ${q.items.filter(i => i[1] === k).map(i => fx(i[0])).join(', ')}</li>`).join('') + '</ul>';
    case 'match': return '<ul>' + q.pairs.map(p => `<li>${fx(p[0])} → ${fx(p[1])}</li>`).join('') + '</ul>';
    case 'order': return q.steps.map(fx).join(' → ');
    case 'fill': return lineHTML(q.text, 'answer');
    case 'num': return q.lines.map(l => lineHTML(l, 'answer')).join('<br>');
    case 'write': return wLines(q).map(l => lineHTML(l, 'answer')).join('<br>');
    case 'spot': return spotAnswer(q);
  }
  return '';
}

/* =====================================================================
   PARTIDA
   ===================================================================== */
const S = {name:'', unit:null, mode:'practice', qs:[], i:0, res:[], xp:0, streak:0, best:0, gameId:null,
  tries:0, hint:false, api:null, q:null, dock:'answer', keyHandler:null, startXP:0, newBadges:[], firstAns:''};
const newId = () => 'g' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

function persist(done = false, extra = {}){
  if (!S.gameId) return;
  const games = loadGames(), now = new Date().toISOString();
  let g = games.find(x => x.id === S.gameId);
  if (!g){ if (!S.res.length && !done) return; g = {id:S.gameId, start:now}; games.push(g); }
  Object.assign(g, {name:S.name, unitId:S.unit.id, mode:S.mode, qs:S.qs.map(q => q.id), i:S.i, res:S.res, xp:S.xp, streak:S.streak, best:S.best, done, updated:now}, extra);
  saveGames(games.slice(-300));
}
function newGame(unit, qs, save = true){
  const p = pausedGame(unit.id); if (p) saveGames(loadGames().filter(g => g.id !== p.id));
  Object.assign(S, {unit, mode:unit.mental ? 'mental' : (unit.exam || unit.ficha) ? 'exam' : 'practice', qs, i:0, res:[], xp:0, streak:0, best:0,
    gameId: save ? newId() : null, startXP: prof().xp, newBadges:[]});
  show('#s-game'); renderQ();
}
function startUnit(u){ if (u.mental){ S.mentalNivel = nivelMental(); return newGame(u, genMental(S.mentalNivel), false); } newGame(u, (u.exam || u.ficha) ? u.questions.slice() : u.mix ? pickMix() : pickRound(u.questions, roundSize(u))); }
async function openUnit(u){
  const p = pausedGame(u.id); if (!p) return startUnit(u);
  const r = await ask({title:`Tienes «${u.title}» a medias`, text:`Llevas ${p.i} de ${p.qs.length} preguntas. ¿Sigues donde lo dejaste?`, yes:'Continuar', no:'Empezar de nuevo'});
  if (r === true) resumeGame(p); else if (r === false) startUnit(u);
}
function resumeGame(g){
  const unit = findUnit(g.unitId), qs = (g.qs || []).map(id => QBYID[id]).filter(Boolean);
  if (!unit || qs.length !== g.qs.length){ toast('Esta partida ya no se puede continuar.'); return; }
  Object.assign(S, {name:g.name, unit, mode:g.mode, qs, i:g.i, res:g.res || [], xp:g.xp || 0, streak:g.streak || 0, best:g.best || 0,
    gameId:g.id, startXP: prof(g.name).xp - (g.xp || 0), newBadges:[]});
  show('#s-game'); if (S.i >= qs.length) finish(); else renderQ();
}

function updateHud(gain){
  const x = $('#hudXP'), s = $('#hudStreak');
  x.textContent = `${S.xp} XP`; s.textContent = `🔥 ${S.streak}`; s.classList.toggle('dim', S.streak === 0);
  if (gain){ x.classList.remove('pop'); void x.offsetWidth; x.classList.add('pop'); }
}
function renderQ(){
  const q = S.q = S.qs[S.i]; S.tries = 0; S.hint = false; S.keyHandler = null; S.firstAns = '';
  $('#qcount').textContent = `Pregunta ${S.i + 1} de ${S.qs.length}`;
  $('#bar').style.width = (S.i / S.qs.length * 100) + '%';
  updateHud();
  const fh = $('#fhead'); fh.hidden = !S.unit.ficha;
  if (S.unit.ficha) fh.innerHTML = `<b>${esc(S.unit.title)}</b> · Nombre: <b>${esc(S.name)}</b> · Fecha: <b>${new Date().toLocaleDateString('es-ES')}</b>`;
  $('#qtag').textContent = S.unit.mental ? `Cálculo mental · Nivel ${S.mentalNivel} de 8` + (q.lv < S.mentalNivel ? ` · repaso del nivel ${q.lv}` : '') : S.unit.exam || S.unit.ficha ? `${S.unit.title} · ${q._u.title}` : `${q._u.label} · ${q._u.title}`;
  $('#qtext').innerHTML = fx(q.q);
  $('#qpaper').hidden = !q.paper;
  $('#qvis').innerHTML = q.vis || '';
  $('#qhintBox').hidden = true;
  const area = $('#qarea'); area.innerHTML = '';
  S.api = R[q.t](q, {area, change: dockState, keys: f => S.keyHandler = f});
  setDock('answer');
  window.scrollTo(0, 0);
  $('#tbar').hidden = !S.unit.mental;
  if (S.unit.mental) startTimer(q.time || 15); else stopTimer();
}
const hintOf = q => q.hint || q._u.hint;
function setDock(state, title = '', text = '', kind = ''){
  S.dock = state;
  const fb = $('#fb'); fb.hidden = !title; fb.className = 'fb ' + kind;
  $('#fbTitle').innerHTML = title; $('#fbText').innerHTML = text; $('#fbText').hidden = !text;
  $('#btnHint').hidden = !(state === 'answer' && S.mode === 'practice' && hintOf(S.q) && !S.hint && S.tries === 0);
  $('#btnMain').textContent = state === 'answer' ? (S.mode === 'exam' ? 'Responder' : 'Comprobar') : state === 'retry' ? 'Reintentar' : (S.i < S.qs.length ? 'Siguiente' : 'Ver resultado');
  dockState();
}
function dockState(){ $('#btnMain').disabled = S.dock === 'answer' && !S.api.ready(); }
$('#btnHint').onclick = () => { S.hint = true; const h = $('#qhintBox'); h.innerHTML = `<b>Pista:</b> ${fx(hintOf(S.q))}`; h.hidden = false; $('#btnHint').hidden = true; };
$('#btnMain').onclick = () => { if (S.dock === 'answer') check(); else if (S.dock === 'retry') setDock('answer'); else next(); };
document.addEventListener('keydown', e => {
  if (!$('#s-game').classList.contains('active') || !$('#modal').hidden) return;
  if (S.dock === 'answer' && S.keyHandler && S.keyHandler(e)) return;
  const ae = document.activeElement;   // Enter = botón principal (también si el foco está en una tecla del teclado de la pantalla)
  if (e.key === 'Enter' && !$('#btnMain').disabled && (!ae || ae.tagName !== 'BUTTON' || ae.closest('.keypad'))){ e.preventDefault(); $('#btnMain').click(); }
});

function check(){
  const q = S.q, api = S.api; S.tries++;
  const r = api.check(), ans = api.ans();
  if (S.mode === 'exam'){ api.lock(); resolve(q, r.score, ans); return next(); }
  if (S.mode === 'mental'){   // un solo intento; rápido (más de media barra) = +5
    const fast = timeFrac() > .5; stopTimer(); api.reveal();
    if (r.score === 1){
      S.streak++; const mult = S.streak >= 5 ? 3 : S.streak >= 3 ? 2 : 1, gain = (10 + (fast ? 5 : 0)) * mult;
      resolve(q, 1, ans, gain);
      setDock('next', `¡Correcto! +${gain} XP` + (fast ? '<span class="mult">⚡ rápido</span>' : '') + (mult > 1 ? `<span class="mult">racha x${mult}</span>` : ''), '', 'ok');
      setTimeout(() => { if (S.q === q && S.dock === 'next' && $('#s-game').classList.contains('active') && $('#modal').hidden) next(); }, 1100);
    } else {
      S.streak = 0; resolve(q, 0, ans, 0);
      setDock('next', 'No es correcto', 'La respuesta era: ' + answerHTML(q) + (q.info ? '<br>💡 ' + fx(q.info) : ''), 'ko');
    }
    return;
  }
  /* Práctica: un solo intento. Si falla, se marca lo que está mal y se enseña la respuesta correcta al momento */
  api.reveal();
  if (r.score === 1){
    S.streak++; const mult = S.streak >= 5 ? 3 : S.streak >= 3 ? 2 : 1;
    let gain = 10 * mult;
    if (S.hint) gain = Math.max(2, gain - 5);
    resolve(q, 1, ans, gain);
    setDock('next', `¡Correcto! +${gain} XP` + (mult > 1 ? `<span class="mult">racha x${mult}</span>` : ''), [r.note ? esc(r.note) : '', q.info ? fx(q.info) : ''].filter(Boolean).join('<br>'), 'ok');
  } else {
    S.streak = 0;
    resolve(q, r.score, ans, 0);
    const extra = [r.why ? fx(r.why) : '', q.info ? '💡 ' + fx(q.info) : ''].filter(Boolean).join('<br>');
    setDock('next', 'No es correcto', `<div class="fbans"><b>Respuesta correcta:</b> ${answerHTML(q)}</div>` + (extra ? `<div>${extra}</div>` : ''), 'ko');
  }
}
function resolve(q, score, ans, gain = 0){
  if (S.mode === 'exam'){ if (score === 1) S.streak++; else S.streak = 0; gain = score === 1 ? 10 : Math.round(score * 5); }
  S.best = Math.max(S.best, S.streak);
  S.res.push({id:q.id, score, tries:S.tries, hint:S.hint, ans, xp:gain});
  S.xp += gain;
  const p = prof(), before = levelOf(p.xp).L; p.xp += gain;
  if (!q.gen){ const s = p.seen[q.id] || {n:0}; s.n++; s.ok = score === 1 && S.tries === 1; p.seen[q.id] = s; }
  saveProf(p);
  const lv = levelOf(p.xp); if (lv.L > before) toast(`⬆️ Subes a nivel ${lv.L}: ${lv.name}`);
  if (S.streak >= 5) award('racha5'); if (S.streak >= 10) award('racha10');
  S.i++; $('#bar').style.width = (S.i / S.qs.length * 100) + '%';
  persist(); updateHud(gain);
}
function next(){ if (S.i >= S.qs.length) finish(); else renderQ(); }

$('#btnHome').onclick = async () => {
  if (S.i === 0 && S.dock === 'answer' && S.tries === 0) return showMenu();
  const saved = !!S.gameId; pauseTimer();
  const r = await ask({title:'¿Salir de la partida?', text: saved ? 'Se guarda lo que llevas. Puedes seguir otro día desde el menú o desde «Partidas».'
    : S.unit.mental ? 'Esta serie no se guarda. Puedes empezar otra cuando quieras.' : 'Este repaso de fallos no se guarda.', yes:'Salir', no:'Seguir jugando'});
  if (r) showMenu(); else resumeTimer();
};

/* ---------- Resultado ---------- */
function finish(){
  stopTimer();
  const n = S.res.length, sum = S.res.reduce((a, r) => a + r.score, 0);
  const first = S.res.filter(r => r.score === 1 && r.tries === 1).length;
  const nota = S.mode === 'exam' ? Math.round(sum / n * 100) / 10 : null;
  const p = prof();
  if (!S.unit.virtual){
    const v = S.mode === 'exam' ? nota : first, b = p.best[S.unit.id];
    if (b == null || v > b) p.best[S.unit.id] = v;
    if (!S.unit.exam && !S.unit.ficha && !S.unit.mix && !S.unit.mental) p.done[S.unit.id] = true;
  }
  S.mentalMsg = '';
  if (S.unit.mental){   // cálculo mental: sube, se queda o baja de nivel
    const niv = S.mentalNivel || 1, nuevo = siguienteNivel(niv, first);
    p.best['mental-n' + niv] = Math.max(p.best['mental-n' + niv] || 0, first);
    guardaNivel(niv, first, nuevo);
    S.mentalMsg = nuevo > niv ? `🚀 <b>¡Subes al nivel ${nuevo}!</b> ${esc(MENTAL_NOMBRES[nuevo - 1])}.`
      : nuevo < niv ? `💪 <b>Bajas al nivel ${nuevo}</b> para reforzar. ¡Con 8 aciertos volverás a subir!`
      : `Sigues en el <b>nivel ${niv}</b>. Con 8 aciertos o más subirás al siguiente.`;
  }
  saveProf(p);
  if (S.mode === 'practice' && n >= (S.unit.mix || S.unit.virtual ? ROUND : roundSize(S.unit)) && first === n) award('perfecta');
  if (S.unit.exam && nota >= 9) award('examen9');
  const p2 = prof();
  if (UNITS.length && UNITS.every(u => p2.done[u.id])) award('todos');
  if (UNITS.some(u => u.questions.every(q => p2.seen[q.id]))) award('completo');
  persist(true, {nota, first});
  $('#bar').style.width = '100%';
  showSummary({n, sum, first, nota});
}
function weakUnits(res){
  const by = {}; res.forEach(r => { const q = QBYID[r.id]; if (!q) return; const u = q._u; (by[u.id] = by[u.id] || {u, s:0, n:0}); by[u.id].s += (r.tries === 1 ? r.score : r.score * .5); by[u.id].n++; });
  return Object.values(by).filter(x => x.s / x.n < .7).map(x => x.u);
}
function showSummary({n, sum, first, nota}){
  const p = prof(), lv = levelOf(p.xp), lv0 = levelOf(S.startXP);
  const ratio = S.mode === 'exam' ? sum / n : first / n;
  const msg = ratio >= .9 ? 'Impecable. Lo dominas.' : ratio >= .7 ? 'Buen trabajo. Repasa los fallos y será perfecto.' : ratio >= .5 ? 'Vas por buen camino, pero conviene repasar.' : 'Toca repasar. Mira abajo los fallos con su explicación.';
  const fails = S.res.filter(r => !(r.score === 1 && r.tries === 1));
  const weak = weakUnits(S.res);
  $('#sumTitle').textContent = S.unit.title;
  const big = S.mode === 'exam'
    ? `<div class="bigscore"><b>${fmtN(nota)}</b><span>de nota · ${fmtN(sum)} de ${n} puntos</span></div>`
    : `<div class="bigscore"><b>${first}/${n}</b><span>${S.unit.mental ? 'aciertos' : 'a la primera'}</span></div>`;
  const tips = [];
  if (S.unit.mental && S.mentalMsg) tips.push(S.mentalMsg);
  else if (weak.length && (S.unit.exam || S.unit.ficha || S.unit.mix || S.unit.virtual)) tips.push(`Te conviene repasar: <b>${weak.map(u => esc(u.title)).join(', ')}</b>.`);
  else if (S.mode === 'practice' && first < n - 1) tips.push('Haz otra ronda de este apartado: saldrán preguntas nuevas. Con «Repasar los fallos» vuelves a las que has fallado.');
  const hints = S.res.filter(r => r.hint).length;
  const nb = S.newBadges.map(id => BADGES.find(b => b.id === id)).filter(Boolean);
  const body = $('#sumBody');
  body.innerHTML = `
    <div class="sumcard">
      <div class="eyebrow">${esc(S.name)} · ${esc(S.unit.label || '')}</div>
      ${big}
      <p class="summsg">${msg}</p>
      <div class="stats">
        <div class="stat"><small>XP ganada</small><b>+${S.xp}</b></div>
        <div class="stat"><small>Mejor racha</small><b>🔥 ${S.best}</b></div>
        <div class="stat"><small>Pistas usadas</small><b>${hints}</b></div>
        <div class="stat"><small>Nivel</small><b>${lv.L} · ${lv.name}</b></div>
      </div>
      <div class="lvl-main">
        <div class="lvl-top"><span class="lvl-next">${lv.L > lv0.L ? '<span class="chip xp">⬆️ ¡Has subido de nivel!</span>' : `Te faltan ${lv.to - p.xp} XP para el nivel ${lv.L + 1}`}</span><span class="lvl-xp">${p.xp} XP</span></div>
        <div class="meter" style="height:10px"><i style="width:${(p.xp - lv.from) / (lv.to - lv.from) * 100}%; background:var(--xp)"></i></div>
      </div>
      ${nb.length ? `<div class="badges">${nb.map(b => `<span class="bdg on">${b.ic} ${b.name}</span>`).join('')}</div>` : ''}
      ${tips.length ? `<div class="tips">${tips.join('<br>')}</div>` : ''}
      <div class="btnrow" id="sumBtns"></div>
    </div>
    ${fails.length ? `<div class="sec"><div class="sec-head"><h3>Para repasar</h3><p>${fails.length} ${fails.length === 1 ? 'pregunta' : 'preguntas'}</p></div><div class="rvlist">${fails.map((r, k) => reviewCard(r, S.res.indexOf(r))).join('')}</div></div>`
      : `<div class="empty">Sin fallos. 👏</div>`}`;
  const btns = $('#sumBtns');
  const add = (txt, cls, fn) => { const b = el('button', 'btn ' + cls, txt); b.type = 'button'; b.onclick = fn; btns.appendChild(b); };
  if (!S.unit.virtual) add(S.mode === 'exam' ? 'Repetir' : S.unit.mental ? 'Otra serie' : 'Otra ronda', '', () => startUnit(S.unit));
  if (fails.length) add('Repasar los fallos', S.unit.virtual ? '' : 'ghost', () => newGame(FALLOS, shuffle(fails.map(r => QBYID[r.id]).filter(Boolean)), false));
  add('Volver al menú', 'ghost', showMenu);
  show('#s-summary');
}
function reviewCard(r, k){
  const q = QBYID[r.id]; if (!q) return '';
  const ok = r.score === 1 && r.tries === 1, exam = r.tries === 1 && !ok && r.score > 0;
  const chip = ok ? '<span class="chip good">Bien</span>' : r.score === 1 ? '<span class="chip warn">Al 2.º intento</span>' : exam ? `<span class="chip warn">${Math.round(r.score * 100)} %</span>` : '<span class="chip bad">Fallo</span>';
  return `<article class="rv ${ok ? 'ok' : r.score > 0 ? 'mid' : ''}">
    <header><span class="n">${k + 1}</span><div class="rq">${fx(q.q)}</div>${chip}</header>
    ${q.vis ? `<div class="rvvis">${q.vis}</div>` : ''}
    ${ok ? '' : `<div class="rvbox u"><b>Tu respuesta</b>${r.ans || '—'}</div>`}
    <div class="rvbox c"><b>Respuesta correcta</b>${answerHTML(q)}</div>
    ${q.info ? `<div class="rvbox i">${fx(q.info)}</div>` : ''}
  </article>`;
}

/* =====================================================================
   PANTALLAS: inicio, menú, partidas, detalle
   ===================================================================== */
$('#heroMark').innerHTML = fx(CONFIG.hero);
$('#startEyebrow').textContent = `${CONFIG.asignatura} · ${CONFIG.curso}` + (CONFIG.tema != null ? ` · Tema ${CONFIG.tema}` : '');
$('#startTitle').textContent = CONFIG.titulo;
$('#startSub').textContent = CONFIG.sub;
$('#startFacts').innerHTML = [UNITS.length ? `${UNITS.length} apartados` : '', UNITS.length ? `${Object.keys(QBYID).length} ejercicios` : '', EXAMS.length ? `${EXAMS.length} exámenes` : '',
  MENTAL_ON ? '8 niveles · series con tiempo' : '', FICHAS.length ? `${FICHAS.length} ${FICHAS.length === 1 ? 'ficha' : 'fichas'}` : '']
  .filter(Boolean).map(t => `<span class="chip">${t}</span>`).join('');
document.title = `${CONFIG.titulo} · ${CONFIG.asignatura} 6º`;

/* El alumno ya ha entrado con su usuario y PIN (lo comprueba juego.html antes de cargar el motor) */
S.name = (window.REP6API && REP6API.sesion() || {}).usuario || 'invitado';
$('#whoName').textContent = S.name;
$('#btnStart').onclick = () => showMenu();
$('#btnHist').onclick = () => showHistory(S.name);
$('#btnHistStart').onclick = () => showHistory(S.name);
$('#btnHistBack').onclick = () => showMenu();

function unitCard(u){
  const p = prof(), paused = pausedGame(u.id), c = el('button', 'ucard' + (u.mix || u.mental ? ' mix' : '')); c.type = 'button';
  let meta, extra = '';
  if (u.exam || u.ficha){ const b = p.best[u.id]; meta = `${u.questions.length} preguntas · nota sobre 10`;
    if (b != null) extra = `<span class="chip ${gradeCls(b)}">Mejor nota: ${fmtN(b)}</span>`; }
  else if (u.mix){ meta = `${ROUND} preguntas al azar de todos los apartados`; }
  else if (u.mental){ const niv = nivelMental(), b = p.best['mental-n' + niv];
    meta = `Nivel ${niv} de 8: ${MENTAL_NOMBRES[niv - 1]}. Con 8 aciertos de ${MENTAL_N} subes de nivel.`;
    extra = `<div class="seen"><div class="meter"><i style="width:${niv / 8 * 100}%"></i></div><small>Nivel ${niv} de 8${b != null ? ` · récord en este nivel: ${b}/${MENTAL_N}` : ''}</small></div>`; }
  else { const seen = u.questions.filter(q => p.seen[q.id]).length;
    const rs = roundSize(u);
    meta = `Rondas de ${rs} preguntas: cada vez salen otras`;
    extra = `<div class="seen"><div class="meter"><i style="width:${seen / u.questions.length * 100}%"></i></div><small>Has visto ${seen} de ${u.questions.length}${p.best[u.id] != null ? ` · récord ${Math.min(p.best[u.id], rs)}/${rs}` : ''}</small></div>`; }
  c.innerHTML = `<span class="eyebrow">${esc(u.label)}</span><span class="ctitle">${fx(u.title)}</span><span class="cmeta">${meta}</span>
    <span class="chips">${paused ? `<span class="chip warn">A medias · ${paused.i}/${paused.qs.length}</span>` : ''}</span>${extra}`;
  c.onclick = () => openUnit(u);
  return c;
}
function showMenu(){
  stopTimer();
  const p = prof(), lv = levelOf(p.xp);
  $('#hello').textContent = `Hola, ${S.name}`;
  const body = $('#menuBody'); body.innerHTML = '';
  const lvl = el('div', 'lvl');
  lvl.innerHTML = `<div class="lvl-badge"><div><small>Nivel</small>${lv.L}</div></div>
    <div class="lvl-main"><div class="lvl-top"><span class="lvl-name">${lv.name}</span><span class="lvl-xp">${p.xp} XP</span></div>
      <div class="meter"><i style="width:${(p.xp - lv.from) / (lv.to - lv.from) * 100}%"></i></div>
      <span class="lvl-next">${lv.to - p.xp} XP para el nivel ${lv.L + 1} · +10 por acierto a la primera, x2 con racha de 3, x3 con racha de 5</span></div>
    <div class="badges">${BADGES.map(b => `<span class="bdg ${p.badges.includes(b.id) ? 'on' : 'off'}" title="${esc(b.desc)}">${b.ic} ${b.name}</span>`).join('')}</div>`;
  body.appendChild(lvl);
  const sec = (title, sub, cards) => { const s = el('section', 'sec'); s.innerHTML = `<div class="sec-head"><h3>${title}</h3><p>${sub}</p></div>`;
    const g = el('div', 'grid'); cards.forEach(c => g.appendChild(c)); s.appendChild(g); body.appendChild(s); };
  if (UNITS.length) sec('Practicar', 'Rondas cortas con pistas. Si fallas, ves al momento la respuesta correcta. Cada ronda trae preguntas nuevas.', [...UNITS.map(unitCard), unitCard(MIX)]);
  if (MENTAL_ON) sec('Cálculo mental', 'Juega cuando quieras: tu nivel se guarda. Con 8 aciertos de 10 subes de nivel. ¡Contesta antes de que se acabe la barra!', [unitCard(MENTALU)]);
  if (EXAMS.length) sec('Exámenes', `${EXAM_SIZE} preguntas de todo el tema, sin pistas. Ves la corrección al final.`, EXAMS.map(unitCard));
  if (FICHAS.length) sec('Fichas de clase', 'Como las del cole, con nota.', FICHAS.map(unitCard));
  show('#s-menu');
}

let histName = null;
function showHistory(name){
  histName = name = S.name;   // cada alumno ve solo sus partidas (aunque compartan dispositivo)
  const games = loadGames().filter(g => g.name === S.name).sort((a, b) => (b.updated || '').localeCompare(a.updated || ''));
  const names = [...new Set(games.map(g => g.name))].sort();
  const f = $('#histFilters'); f.innerHTML = '';
  if (names.length > 1 || !name){
    [null, ...names].forEach(n => { const b = el('button', 'fchip' + (n === histName ? ' on' : ''), n == null ? 'Todos' : esc(n)); b.type = 'button'; b.onclick = () => showHistory(n); f.appendChild(b); });
  }
  const list = $('#histList'); list.innerHTML = '';
  const mine = games.filter(g => histName == null || g.name === histName);
  $('#btnDelAll').hidden = !mine.length;
  $('#btnDelAll').textContent = 'Borrar todas mis partidas de este tema';
  if (!mine.length){ list.innerHTML = '<div class="empty">Todavía no hay partidas guardadas.</div>'; show('#s-history'); return; }
  mine.forEach(g => {
    const u = findUnit(g.unitId); if (!u) return;
    const d = new Date(g.updated || g.start);
    const res = !g.done ? `<span class="chip warn">A medias · ${g.i}/${g.qs.length}</span>`
      : g.nota != null ? `<span class="chip ${gradeCls(g.nota)}">Nota ${fmtN(g.nota)}</span>` : `<span class="chip good">${g.first}/${g.qs.length} a la primera</span>`;
    const r = el('div', 'hrow');
    r.innerHTML = `<div class="hm"><b>${esc(u.title)}</b><small>${esc(g.name)} · ${d.toLocaleDateString('es-ES')} ${d.toLocaleTimeString('es-ES', {hour:'2-digit', minute:'2-digit'})} · +${g.xp || 0} XP</small></div>${res}<div class="hb"></div>`;
    const hb = r.querySelector('.hb');
    const add = (txt, cls, fn) => { const b = el('button', 'btn sm ' + cls, txt); b.type = 'button'; b.onclick = fn; hb.appendChild(b); };
    if (g.done) add('Ver respuestas', 'ghost', () => showDetail(g)); else add('Continuar', '', () => resumeGame(g));
    add('Borrar', 'ghost', async () => { if (await ask({title:'¿Borrar esta partida?', yes:'Borrar', no:'Cancelar', danger:true})){ saveGames(loadGames().filter(x => x.id !== g.id)); showHistory(histName); } });
    list.appendChild(r);
  });
  show('#s-history');
}
$('#btnDelAll').onclick = async () => {
  const r = await ask({title:'¿Borrar todas tus partidas de este tema?', text:'No se puede deshacer. La XP y las insignias se mantienen.', yes:'Borrar', no:'Cancelar', danger:true});
  if (r){ saveGames(loadGames().filter(g => g.name !== S.name)); showHistory(S.name); }
};
function showDetail(g){
  const u = findUnit(g.unitId);
  $('#detTitle').textContent = `${u ? u.title : 'Partida'} · ${g.name}`;
  const res = g.res || [];
  const head = g.nota != null ? `Nota: <b>${fmtN(g.nota)}</b>` : `<b>${g.first}/${res.length}</b> a la primera`;
  $('#detBody').innerHTML = `<div class="sumcard"><div class="summsg">${head} · +${g.xp || 0} XP · mejor racha 🔥 ${g.best || 0}</div></div><div class="rvlist">${res.map((r, k) => reviewCard(r, k)).join('')}</div>`;
  show('#s-detail');
}
$('#btnDetBack').onclick = () => showHistory(histName);
