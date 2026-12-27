/* =====================================================================
   DATOS DEL TEMA  ·  Matemáticas 6º · Tema 6 · Sistema métrico decimal
   ---------------------------------------------------------------------
   Escritura en los textos:  3/4 → fracción apilada · m² y m³ con los
   caracteres ² y ³ · *negrita*
   Tipos de pregunta (todas se responden y luego se pulsa «Comprobar»):
     choice  {q, a:'correcta', w:['mal1','mal2'], why:{'mal1':'por qué está mal'}}
     multi   {q, a:[correctas], w:[incorrectas]}
     tf      {q, a:true|false}
     tflist  {q, rows:[['frase', true|false], …]}
     classify{q, bins:['Grupo A','Grupo B'], items:[['texto', nºgrupo], …]}
     match   {q, pairs:[['izquierda','derecha'], …]}
     order   {q, steps:['1.º','2.º',…]}   (se muestran desordenados; h:true → en fila)
     fill    {q, text:'… [palabra] …', extra:['distractor']}
     num     {q, lines:['3/5 de 40 = [24]', …]}  (teclado numérico; varias
             respuestas válidas con |)
     write   {q, a:'palabra'|[válidas]}  o  {q, lines:['… [palabra] …']}
             (escribe con el teclado; perdona tildes y mayúsculas salvo exact:true)
     spot    {q, svg:'<svg>…data-z="id"…</svg>', a:'id'|['id1','id2']}
             (tocar en un dibujo; con a:[…] hay que marcar varias)
   Campos opcionales: hint (pista), info (explicación), vis (dibujo),
   paper:true (problema: «haz las operaciones en un papel»).
   Apartados: peso (1 por defecto) → cuántas preguntas aportan a exámenes y mezcla.
              exam:[…] → preguntas que solo salen en los exámenes (no al practicar).
   ===================================================================== */
const CONFIG = {
  clave: 'rep6_mat_t6',
  asignatura: 'Matemáticas', curso: '6º de Primaria', tema: 6,
  titulo: 'Sistema métrico decimal',
  sub: 'Longitud, capacidad, masa, superficie y volumen. Cada ronda trae preguntas distintas.',
  hero: 'm³',
  ronda: 6,
  examenes: 5,
};

/* ---- Dibujos ---- */
/* Fila de unidades para tocar (en el móvil pasa a dos líneas) */
const UROW = us => `<div class="urow" role="group" aria-label="Tabla de unidades">` + us.map(u => `<span data-z="${u}" aria-label="${u}">${u}</span>`).join('') + '</div>';
const LONG = ['km','hm','dam','m','dm','cm','mm'], CAP = ['kL','hL','daL','L','dL','cL','mL'], MASA = ['kg','hg','dag','g','dg','cg','mg'];
const SUP = ['km²','hm²','dam²','m²','dm²','cm²','mm²'], VOL = ['m³','dm³','cm³'];
/* Tarjetas con dibujo para tocar: [id, emoji, nombre] */
const TILES = (items, cols = 2) => { const w = 172, h = 118, g = 10, rows = Math.ceil(items.length / cols), W = cols * (w + g) - g + 4, H = rows * (h + g) - g + 4;
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" role="group">` + items.map(([id, emo, lab], k) => {
    const x = 2 + (k % cols) * (w + g), y = 2 + Math.floor(k / cols) * (h + g);
    return `<g data-z="${id}" aria-label="${lab}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/><text class="emo" x="${x + w / 2}" y="${y + 48}" text-anchor="middle" dominant-baseline="central">${emo}</text><text class="lbl" x="${x + w / 2}" y="${y + 97}" text-anchor="middle" dominant-baseline="central">${lab}</text></g>`; }).join('') + '</svg>'; };
/* Cubos en perspectiva: lista de posiciones [x, y, z] */
const CUBES = (cubes, s = 32) => {
  const c = s * 0.866, h = s * 0.5, P = (x, y, z) => [(x - y) * c, (x + y) * h - z * s], F = [];
  cubes.slice().sort((a, b) => (a[0] + a[1] + a[2]) - (b[0] + b[1] + b[2]) || a[2] - b[2]).forEach(([x, y, z]) => {
    F.push(['', [P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)]]);
    F.push(['sh-r', [P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x + 1, y + 1, z), P(x + 1, y, z)]]);
    F.push(['sh-l', [P(x, y + 1, z + 1), P(x + 1, y + 1, z + 1), P(x + 1, y + 1, z), P(x, y + 1, z)]]); });
  const pts = F.flatMap(f => f[1]), x0 = Math.min(...pts.map(p => p[0])) - 3, y0 = Math.min(...pts.map(p => p[1])) - 3;
  const W = Math.ceil(Math.max(...pts.map(p => p[0])) - x0 + 3), H = Math.ceil(Math.max(...pts.map(p => p[1])) - y0 + 3);
  const d = ps => ps.map(([X, Y]) => `${(X - x0).toFixed(1)},${(Y - y0).toFixed(1)}`).join(' ');
  return `<svg class="fig" viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="Figura hecha con cubos iguales">` +
    F.map(([k, ps]) => `<polygon points="${d(ps)}" class="f-on"/>` + (k ? `<polygon points="${d(ps)}" class="${k}"/>` : '')).join('') + '</svg>'; };
const BLOCK = (a, b, c, dx = 0, dy = 0, dz = 0) => { const r = []; for (let x = 0; x < a; x++) for (let y = 0; y < b; y++) for (let z = 0; z < c; z++) r.push([x + dx, y + dy, z + dz]); return r; };
const STAIR = hs => hs.flatMap((n, x) => Array.from({length:n}, (_, z) => [x, 0, z]));
/* Torre de Ana vista de frente: pisos de 1, 3, 5, 7… cubos */
const TOWER = (n, s = 30) => { let r = ''; for (let k = 1; k <= n; k++) for (let x = n - k; x < n + k - 1; x++) r += `<rect x="${2 + x * s}" y="${2 + (k - 1) * s}" width="${s}" height="${s}" class="f-on"/>`;
  const W = (2 * n - 1) * s + 4, H = n * s + 4;
  return `<svg class="fig" viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="Torre de cubos de ${n} pisos">${r}</svg>`; };
/* Figuras para colorear: 'quad' (4 zonas), 'quadc' (4 zonas y un círculo), 'tri' (círculo con 3 zonas y centro) */
const MAPA = (tipo, k, tocar) => {
  const Z = (tag, attrs, id, n, i) => `<${tag} ${attrs} class="${k ? k[i] : 'f-off'}"${tocar ? ` data-z="${id}" aria-label="${n}"` : ''}/>`;
  let s = '';
  if (tipo === 'franjas'){
    for (let i = 0; i < 4; i++) s += Z('rect', `x="${2 + i * 50}" y="2" width="50" height="200"`, 'f' + (i + 1), 'Franja ' + (i + 1), i);
  } else if (tipo !== 'tri'){
    [['ai',2,2,'Arriba a la izquierda'],['ad',102,2,'Arriba a la derecha'],['bd',102,102,'Abajo a la derecha'],['bi',2,102,'Abajo a la izquierda']]
      .forEach(([id, x, y, n], i) => s += Z('rect', `x="${x}" y="${y}" width="100" height="100"`, id, n, i));
    if (tipo === 'quadc') s += Z('circle', 'cx="102" cy="102" r="46"', 'centro', 'El círculo del centro', 4);
  } else {
    const C = 102, R = 100, p = a => `${(C + R * Math.cos(a)).toFixed(1)} ${(C + R * Math.sin(a)).toFixed(1)}`;
    [['s1','Zona de arriba a la derecha'],['s2','Zona de abajo'],['s3','Zona de arriba a la izquierda']].forEach(([id, n], i) => {
      const a0 = -Math.PI / 2 + i * 2 * Math.PI / 3, a1 = a0 + 2 * Math.PI / 3;
      s += Z('path', `d="M${C} ${C} L${p(a0)} A${R} ${R} 0 0 1 ${p(a1)} Z"`, id, n, i); });
    s += Z('circle', 'cx="102" cy="102" r="40"', 'centro', 'El círculo del centro', 3);
  }
  return `<svg class="fig" viewBox="0 0 204 204" width="204" role="${tocar ? 'group' : 'img'}" aria-label="Figura dividida en zonas">${s}</svg>`; };

const UNITS = [
{
  id: 'medidas', num: 1, title: 'Longitud, capacidad y masa',
  hint: 'Longitud → metro (m). Capacidad → litro (L). Masa → gramo (g) y kilogramo (kg).',
  questions: [
    {t:'match', q:'Une cada magnitud con su unidad principal.', pairs:[['Longitud','metro (m)'],['Capacidad','litro (L)'],['Masa','kilogramo (kg)']],
      info:'Las tres pertenecen al sistema métrico decimal (SMD).'},
    {t:'classify', q:'¿Es una unidad de longitud, de capacidad o de masa?', bins:['Longitud','Capacidad','Masa'],
      items:[['km',0],['dL',1],['mg',2],['hm',0],['cL',1],['dag',2],['mm',0],['kL',1],['hg',2]],
      hint:'Fíjate en la última letra: m (metro), L (litro), g (gramo).'},
    {t:'choice', q:'¿Qué unidad usarías para medir el agua que bebes cada día?', a:'El litro', w:['El kilómetro','El gramo','El metro']},
    {t:'choice', q:'¿Qué unidad usarías para medir la distancia de tu casa a París?', a:'El kilómetro', w:['El centímetro','El kilogramo','El decímetro']},
    {t:'choice', q:'¿Qué unidad usarías para medir el zumo de un vaso?', a:'El centilitro', w:['El kilolitro','El hectolitro','El miligramo'], info:'Un vaso de zumo tiene unos 20 o 25 cL.'},
    {t:'choice', q:'¿Qué unidad usarías para medir el jamón de tu bocadillo?', a:'El gramo', w:['El kilolitro','El kilómetro','El centilitro'], info:'Un bocadillo lleva unos 50 g de jamón.'},
    {t:'write', q:'Escribe el símbolo de cada unidad.', lines:['decámetro → [dam]','centilitro → [cL]','miligramo → [mg]'],
      hint:'deca → da, centi → c, mili → m. Luego la letra de la unidad: m, L o g.'},
    {t:'write', q:'Escribe el nombre de cada unidad.', lines:['hm → [hectómetro]','dL → [decilitro]','dag → [decagramo]']},
    {t:'order', q:'Ordena estas unidades de longitud de mayor a menor.', steps:['hm','dam','m','dm','cm'], h:true, hint:'kilo, hecto, deca, (unidad), deci, centi, mili.'},
    {t:'order', q:'Ordena estas unidades de capacidad de menor a mayor.', steps:['mL','cL','dL','L','daL'], h:true},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['El kilogramo es una unidad de masa.', true],['El decilitro es mayor que el litro.', false],['El metro es la unidad principal de longitud.', true],
      ['Para medir una hormiga usaríamos el kilómetro.', false],['La balanza sirve para medir masas.', true]],
      info:'El decilitro es la décima parte del litro. Una hormiga se mide en milímetros.'},
    {t:'multi', q:'¿Qué instrumentos sirven para medir longitudes? Marca todos.', a:['Regla','Cinta métrica','Metro láser'], w:['Balanza','Jarra medidora','Báscula'],
      info:'La balanza y la báscula miden masas; la jarra medidora, capacidades.'},
    {t:'match', q:'Une cada instrumento con lo que mide.', pairs:[['Cinta métrica','Longitud'],['Báscula','Masa'],['Jarra medidora','Capacidad']]},
    {t:'spot', q:'Toca todo lo que medirías en *kilogramos*. Puede haber varios.', a:['sandia','maleta','perro'],
      svg:TILES([['sandia','🍉','Una sandía'],['fresa','🍓','Una fresa'],['maleta','🧳','Una maleta'],['hormiga','🐜','Una hormiga'],['perro','🐕','Un perro'],['pastilla','💊','Una pastilla']]),
      info:'La fresa se mide en gramos; la hormiga y la pastilla, en miligramos.'},
    {t:'spot', q:'Toca lo que medirías en *kilómetros*.', a:'viaje',
      svg:TILES([['lapiz','✏️','Un lápiz'],['viaje','🛣️','Madrid–Sevilla'],['patio','🏫','El patio'],['hormiga','🐜','Una hormiga']], 2),
      why:{'lapiz':'Un lápiz se mide en centímetros.', 'patio':'El patio se mide en metros.', 'hormiga':'Una hormiga se mide en milímetros.'}},
    {t:'spot', q:'Toca todo lo que medirías en *mililitros*. Puede haber varios.', a:['cuchara','jeringa'],
      svg:TILES([['banera','🛁','Una bañera'],['cuchara','🥄','Una cucharada'],['piscina','🏊','Una piscina'],['jeringa','💉','Una jeringuilla']], 2),
      info:'La bañera se mide en litros y la piscina, en kilolitros.'},
    {t:'choice', q:'¿Qué unidad de masa es la más utilizada?', a:'El gramo', w:['El miligramo','El hectogramo','El decagramo']},
    {t:'fill', q:'Completa.', text:'Las unidades de longitud, capacidad y masa forman el sistema [métrico] [decimal]. Las unidades mayores que la principal son los [múltiplos] y las menores, los [submúltiplos].',
      extra:['centesimal','divisores']},
    {t:'classify', q:'¿Múltiplo o submúltiplo del metro?', bins:['Múltiplo (mayor que el metro)','Submúltiplo (menor que el metro)'],
      items:[['km',0],['dm',1],['hm',0],['mm',1],['dam',0],['cm',1]]},
    {t:'match', q:'Une cada prefijo con lo que significa.', pairs:[['kilo','1 000 veces la unidad'],['hecto','100 veces la unidad'],['deca','10 veces la unidad'],['deci','la décima parte']]},
    {t:'match', q:'Une cada prefijo con lo que significa.', pairs:[['deci','la décima parte'],['centi','la centésima parte'],['mili','la milésima parte']],
      info:'1 dm = 0,1 m · 1 cm = 0,01 m · 1 mm = 0,001 m.'},
    {t:'choice', q:'Llenas una botella de 25 cL y echas el agua en una jarra vacía de 1 L. ¿Cuánta agua hay en la jarra?', a:'25 cL', w:['1 L','Medio litro'],
      info:'La jarra tiene capacidad para 1 L, pero solo contiene lo que has echado: 25 cL.'},
    {t:'num', q:'¿Cuántas botellas de 25 cL necesitas para llenar una jarra de 1 L?', lines:['Necesito [4] botellas.'], hint:'1 L = 100 cL.', info:'100 : 25 = 4.'},
    {t:'write', q:'¿Cómo se llama la unidad de capacidad que es 1 000 veces menor que el litro?', a:['mililitro','el mililitro','mL']},
    {t:'match', q:'Une cada objeto con la unidad más adecuada.', pairs:[['Una pastilla: 500','mg'],['Una manzana: 200','g'],['Un saco de patatas: 10','kg']]},
    {t:'tf', q:'El litro es la unidad principal de masa.', a:false, info:'El litro mide capacidades. La unidad principal de masa es el kilogramo.'},
  ],
  exam: [
    {t:'choice', q:'¿Qué unidad usarías para medir el largo de un campo de fútbol?', a:'El metro', w:['El kilómetro','El milímetro','El litro']},
    {t:'choice', q:'¿Qué unidad usarías para medir el agua de una piscina?', a:'El kilolitro', w:['El centilitro','El mililitro','El kilogramo']},
    {t:'choice', q:'¿Qué unidad usarías para medir la masa de una hormiga?', a:'El miligramo', w:['El kilogramo','El hectogramo','El metro']},
    {t:'classify', q:'¿Es una unidad de longitud, de capacidad o de masa?', bins:['Longitud','Capacidad','Masa'], items:[['dam',0],['mL',1],['cg',2],['cm',0],['hL',1],['kg',2]]},
    {t:'write', q:'Escribe el símbolo de cada unidad.', lines:['hectolitro → [hL]','decigramo → [dg]','kilómetro → [km]']},
    {t:'write', q:'Escribe el nombre de cada unidad.', lines:['cg → [centigramo]','daL → [decalitro]','mm → [milímetro]']},
    {t:'order', q:'Ordena estas unidades de masa de mayor a menor.', steps:['kg','hg','dag','g','dg'], h:true},
    {t:'match', q:'Une cada prefijo con lo que significa.', pairs:[['hecto','100 veces la unidad'],['centi','la centésima parte'],['kilo','1 000 veces la unidad'],['mili','la milésima parte']]},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['El hectolitro es mayor que el litro.', true],['El miligramo es una unidad de longitud.', false],['La jarra medidora sirve para medir capacidades.', true],
      ['El gramo es la unidad de masa más utilizada.', true],['El centímetro es mayor que el decímetro.', false]]},
    {t:'multi', q:'¿Qué instrumentos sirven para medir masas? Marca todos.', a:['Balanza','Báscula'], w:['Regla','Cinta métrica','Jarra medidora']},
    {t:'spot', q:'Toca todo lo que medirías en *gramos*. Puede haber varios.', a:['fresa','galleta','lapiz'],
      svg:TILES([['fresa','🍓','Una fresa'],['elefante','🐘','Un elefante'],['galleta','🍪','Una galleta'],['maleta','🧳','Una maleta'],['lapiz','✏️','Un lápiz'],['coche','🚗','Un coche']])},
    {t:'num', paper:true, q:'¿Cuántos vasos de 20 cL se llenan con una botella de 1 L?', lines:['Se llenan [5] vasos.']},
    {t:'classify', q:'¿Múltiplo o submúltiplo del litro?', bins:['Múltiplo (mayor que el litro)','Submúltiplo (menor que el litro)'], items:[['kL',0],['mL',1],['daL',0],['cL',1],['hL',0],['dL',1]]},
    {t:'fill', q:'Completa.', text:'El [metro] es la unidad principal de longitud, el [litro] es la de capacidad y el [kilogramo] es la de masa.', extra:['centímetro','mililitro']},
    {t:'match', q:'Une cada objeto con la unidad más adecuada.', pairs:[['Una bicicleta: 12','kg'],['Un vaso de agua: 25','cL'],['Un clip: 1','g']]},
  ]
},
{
  id: 'transformar', num: 2, title: 'Transformo unidades',
  hint: 'A una unidad menor: multiplica por 10 en cada paso. A una mayor: divide entre 10 en cada paso.',
  questions: [
    {t:'num', q:'Expresa en metros.', lines:['4,7 km = [4 700] m','25 dm = [2,5] m','4,1 hm = [410] m'], hint:'km → m son 3 pasos: × 1 000. dm → m es 1 paso: : 10.'},
    {t:'num', q:'Expresa en litros.', lines:['186 cL = [1,86] L','0,27 daL = [2,7] L','5 675 mL = [5,675] L']},
    {t:'num', q:'Expresa en gramos.', lines:['274 hg = [27 400] g','85 dg = [8,5] g','0,95 kg = [950] g']},
    {t:'num', q:'Transforma.', lines:['8 hm = [8 000] dm','15 m = [0,015] km','350 mm = [35] cm']},
    {t:'num', q:'Transforma.', lines:['9 daL = [0,09] kL','64 hL = [6 400] L','0,7 cL = [7] mL']},
    {t:'num', q:'Transforma.', lines:['6 cg = [60] mg','0,07 g = [7] cg','80 kg = [800] hg']},
    {t:'num', q:'Transforma.', lines:['234 m = [2,34] hm','651 km = [651 000] m','0,47 kg = [470] g']},
    {t:'num', q:'Transforma.', lines:['4 600 cg = [4,6] dag','1,9 mL = [0,019] dL','78 dL = [7,8] L']},
    {t:'choice', q:'Para pasar de kilómetros a metros…', a:'multiplico por 1 000', w:['divido entre 1 000','multiplico por 100','divido entre 10'],
      info:'De km a m hay 3 pasos hacia la derecha: × 10 × 10 × 10 = × 1 000.'},
    {t:'choice', q:'Para pasar de mililitros a litros…', a:'divido entre 1 000', w:['multiplico por 1 000','divido entre 100','multiplico por 10'],
      why:{'multiplico por 1 000':'El litro es mayor que el mililitro: al pasar a una unidad mayor, el número se hace más pequeño.'}},
    {t:'order', q:'Ordena estas longitudes de menor a mayor.', steps:['185 cm','18,36 m','1 836 dm','1,2 km'], h:true, hint:'Pásalas todas a metros.',
      info:'185 cm = 1,85 m · 1 836 dm = 183,6 m · 1,2 km = 1 200 m.'},
    {t:'num', q:'Completa la cadena de equivalencias.', lines:['[0,33] L = [3,3] dL = 33 cL = [330] mL']},
    {t:'num', q:'Completa la cadena de equivalencias.', lines:['[0,79] kL = [7,9] hL = [79] daL = 790 L']},
    {t:'num', paper:true, q:'Resuelve. Primero pasa todo a la misma unidad.', lines:['6,3 daL + 5,7 L = [68,7] L','0,81 kL − 240 L = [57] daL'],
      info:'63 L + 5,7 L = 68,7 L. 810 L − 240 L = 570 L = 57 daL.'},
    {t:'num', paper:true, q:'Resuelve. Primero pasa todo a la misma unidad.', lines:['78,02 g + 358 cg = [816] dg','93 dag − 7,5 hg = [180] g'],
      info:'780,2 dg + 35,8 dg = 816 dg. 930 g − 750 g = 180 g.'},
    {t:'fill', q:'Completa.', text:'Para medir masas muy grandes usamos la [tonelada] (t), que equivale a 1 000 kg, y el [quintal] (q), que equivale a [100] kg.', extra:['hectogramo','10']},
    {t:'num', q:'Expresa en toneladas.', lines:['18 000 kg = [18] t','200 kg = [0,2] t','6 500 kg = [6,5] t'], hint:'1 t = 1 000 kg: divide entre 1 000.'},
    {t:'num', q:'Transforma.', lines:['12 q = [1 200] kg','8 700 kg = [8,7] t','6 050 kg = [60,5] q'], hint:'1 q = 100 kg y 1 t = 1 000 kg.'},
    {t:'write', q:'¿Cómo se llama la unidad de masa que equivale a 100 kg?', a:['quintal','el quintal','un quintal']},
    {t:'spot', q:'Toca todo lo que medirías en *toneladas*. Puede haber varios.', a:['elefante','camion','ballena'],
      svg:TILES([['elefante','🐘','Un elefante'],['manzana','🍎','Una manzana'],['camion','🚛','Un camión cargado'],['nino','🧒','Un niño'],['ballena','🐋','Una ballena'],['mochila','🎒','Una mochila']])},
    {t:'spot', q:'Quieres pasar 3,5 km a una unidad *100 veces menor*. Toca esa unidad.', svg:UROW(LONG), a:'dam',
      hint:'Cada paso hacia la derecha es 10 veces menor. 100 = 10 × 10: dos pasos.', info:'3,5 km = 350 dam.'},
    {t:'spot', q:'Toca la unidad que es *1 000 veces mayor* que el gramo.', svg:UROW(MASA), a:'kg', info:'1 kg = 1 000 g.'},
    {t:'num', paper:true, q:'Una pulga avanza 33 cm en cada salto. ¿Cuántos saltos necesita para recorrer 6,6 m?', lines:['Necesita [20] saltos.'],
      hint:'Pasa 6,6 m a centímetros.', info:'6,6 m = 660 cm → 660 : 33 = 20 saltos.'},
    {t:'num', paper:true, q:'Un camión cargado de naranjas tiene una masa de 12 t. Vacío, su masa es de 7 180 kg. ¿Cuántos kilos de naranjas lleva?', lines:['Lleva [4 820] kg de naranjas.'],
      info:'12 t = 12 000 kg → 12 000 − 7 180 = 4 820 kg.'},
    {t:'num', paper:true, q:'Elena tenía 2 quintales y medio de harina y ha usado 186 kg para hacer pan. ¿Cuántos kilos le quedan?', lines:['Le quedan [64] kg.'],
      info:'2,5 q = 250 kg → 250 − 186 = 64 kg.'},
    {t:'num', paper:true, q:'Un coche tiene un depósito de 45 L. En un viaje gasta 170 dL. ¿Cuántos litros le quedan?', lines:['Le quedan [28] L.'], info:'170 dL = 17 L → 45 − 17 = 28 L.'},
    {t:'choice', paper:true, q:'Para un bizcocho se necesitan 265 g de harina. ¿Cuántos bizcochos enteros puedes hacer con 1 kg?', a:'3', w:['4','37','2'],
      info:'1 kg = 1 000 g → 1 000 : 265 = 3,77… Solo salen 3 bizcochos enteros.'},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['1 t = 1 000 kg', true],['1 q = 1 000 kg', false],['1 kL = 1 000 L', true],['1 m = 100 mm', false],['1 g = 100 cg', true]],
      info:'1 q = 100 kg y 1 m = 1 000 mm.'},
    {t:'multi', q:'¿Qué medidas son iguales a 1 metro? Marca todas.', a:['10 dm','100 cm','1 000 mm'], w:['100 dm','10 cm','0,1 km'], info:'0,1 km son 100 m.'},
    {t:'num', paper:true, q:'¿Cuántos vasos de 25 cL puedes llenar con una jarra de 2,5 L?', lines:['Puedo llenar [10] vasos.'], info:'2,5 L = 250 cL → 250 : 25 = 10.'},
    {t:'num', paper:true, q:'Mario compra 2,250 kg de fresas. Usa 900 g para una tarta y 1 200 g para mermelada. ¿Cuántos gramos le sobran?', lines:['Le sobran [150] g.'],
      info:'2,250 kg = 2 250 g → 2 250 − (900 + 1 200) = 150 g.'},
  ],
  exam: [
    {t:'num', q:'Expresa en metros.', lines:['3,2 km = [3 200] m','48 dm = [4,8] m','7,5 hm = [750] m']},
    {t:'num', q:'Expresa en litros.', lines:['235 cL = [2,35] L','0,4 daL = [4] L','3 250 mL = [3,25] L']},
    {t:'num', q:'Expresa en gramos.', lines:['56 hg = [5 600] g','125 dg = [12,5] g','1,3 kg = [1 300] g']},
    {t:'num', q:'Transforma.', lines:['5 hm = [5 000] dm','27 m = [0,027] km','460 mm = [46] cm']},
    {t:'num', q:'Transforma.', lines:['3 daL = [0,03] kL','12 hL = [1 200] L','0,9 cL = [9] mL']},
    {t:'num', q:'Transforma.', lines:['8 cg = [80] mg','0,05 g = [5] cg','25 kg = [250] hg']},
    {t:'choice', q:'Para pasar de gramos a kilogramos…', a:'divido entre 1 000', w:['multiplico por 1 000','divido entre 10','multiplico por 100']},
    {t:'order', q:'Ordena estas longitudes de menor a mayor.', steps:['350 cm','35,2 m','3 600 dm','0,4 km'], h:true, info:'3,5 m < 35,2 m < 360 m < 400 m.'},
    {t:'num', q:'Completa la cadena de equivalencias.', lines:['[0,45] L = [4,5] dL = 45 cL = [450] mL']},
    {t:'num', paper:true, q:'Resuelve. Primero pasa todo a la misma unidad.', lines:['4,2 daL + 6,5 L = [48,5] L','0,6 kL − 150 L = [45] daL']},
    {t:'num', q:'Expresa en toneladas.', lines:['25 000 kg = [25] t','300 kg = [0,3] t','4 800 kg = [4,8] t']},
    {t:'num', q:'Transforma.', lines:['7 q = [700] kg','3 500 kg = [35] q','2,6 t = [2 600] kg']},
    {t:'num', paper:true, q:'Un saltamontes avanza 45 cm en cada salto. ¿Cuántos saltos necesita para recorrer 9 m?', lines:['Necesita [20] saltos.'], info:'9 m = 900 cm → 900 : 45 = 20.'},
    {t:'num', paper:true, q:'Un camión cargado de arena tiene una masa de 15 t. Vacío, su masa es de 8 350 kg. ¿Cuántos kilos de arena lleva?', lines:['Lleva [6 650] kg de arena.']},
    {t:'num', paper:true, q:'Una garrafa tiene 8 L de agua. Se sacan 35 dL. ¿Cuántos litros quedan?', lines:['Quedan [4,5] L.'], info:'35 dL = 3,5 L → 8 − 3,5 = 4,5 L.'},
  ]
},
{
  id: 'complejas', num: 3, title: 'Expresiones complejas e incomplejas',
  hint: 'Pasa cada parte a la unidad que te piden y súmalas. La tabla de unidades te ayuda.',
  questions: [
    {t:'classify', q:'¿Expresión compleja o incompleja?', bins:['Compleja (varias unidades)','Incompleja (una sola unidad)'],
      items:[['2 dL 5 cL',0],['25 cL',1],['6 km 25 dam',0],['6,25 km',1],['3 kg 200 g',0],['3 200 g',1]]},
    {t:'fill', q:'Completa.', text:'Una expresión [compleja] usa varias unidades de medida, como 2 dL 5 cL. Una expresión [incompleja] usa una sola, como 25 cL.', extra:['decimal','doble']},
    {t:'write', q:'¿Cómo se llama una expresión que usa una sola unidad de medida, como 6,25 km?', a:['incompleja','expresión incompleja','una expresión incompleja']},
    {t:'num', q:'Expresa en la unidad que se indica.', lines:['1 dam 237 cm = [12,37] m','5 m 481 mm = [5 481] mm','63 m 52 cm = [6 352] cm']},
    {t:'num', q:'Expresa en la unidad que se indica.', lines:['2 km 18 dam = [21,8] hm','9 hm 35 dm 6 cm = [9 035,6] dm','27 hm 5 dam 1 m = [2,751] km']},
    {t:'num', q:'Expresa 6 km 25 dam en distintas unidades.', lines:['En metros: [6 250] m','En decámetros: [625] dam','En kilómetros: [6,25] km'], hint:'6 km = 6 000 m y 25 dam = 250 m.'},
    {t:'num', q:'Expresa en la unidad que se indica.', lines:['6 km 12 dam = [6 120] m','5 L 34 cL = [5,34] L','71 hg 5 g = [7,105] kg']},
    {t:'num', q:'Expresa en la unidad que se indica.', lines:['25 dam 18 dm = [251,8] m','73 hL 6 daL 45 L = [7 405] L','10 kg 5 dag 35 cg = [10 050,35] g'],
      info:'250 m + 1,8 m = 251,8 m · 7 300 + 60 + 45 = 7 405 L · 10 000 + 50 + 0,35 = 10 050,35 g.'},
    {t:'num', q:'Pasa a expresión compleja.', lines:['5,62 m = [5] m [62] cm','35 hL = [3] kL [500] L']},
    {t:'num', q:'Pasa a expresión compleja.', lines:['97,4 dL = [9] L [7] dL [4] cL','346 dag = [34] hg [60] g'], info:'346 dag = 3 460 g = 34 hg y 60 g.'},
    {t:'num', q:'Pasa a expresión compleja.', lines:['2 894 m = [289] dam [40] dm','8,408 kg = [84] hg [8] g']},
    {t:'choice', q:'Leo recorre 5 hm 74 m hasta el cole y Sara, 2 hm 80 m. ¿Quién vive más cerca?', a:'Sara', w:['Leo','Los dos igual'],
      info:'Leo: 574 m. Sara: 280 m.'},
    {t:'choice', q:'Mides 8 dm 7 cm. ¿Cuánto falta para llegar a 1 metro?', a:'13 cm', w:['1,3 cm','0,13 cm','23 cm'], info:'8 dm 7 cm = 87 cm → 100 − 87 = 13 cm.'},
    {t:'choice', q:'Tienes 9 dL 10 mL de zumo. ¿Cuánto falta para llegar a 1 litro?', a:'90 mL', w:['9 dL','0,9 L','10 mL'], info:'9 dL 10 mL = 910 mL → 1 000 − 910 = 90 mL.'},
    {t:'num', paper:true, q:'Calcula. Pasa todo a metros.', lines:['18 km 45 dam 4 m + 32 hm 860 dm = [21 740] m'], info:'18 454 m + 3 286 m = 21 740 m.'},
    {t:'num', paper:true, q:'Calcula. Pasa todo a mililitros.', lines:['64 L 37 dL 42 mL − 489 cL 2 mL = [62 850] mL'], info:'67 742 mL − 4 892 mL = 62 850 mL.'},
    {t:'num', paper:true, q:'Calcula. Pasa todo a centigramos.', lines:['7 dag 5 g 90 cg × 3 = [22 770] cg'], info:'7 590 cg × 3 = 22 770 cg.'},
    {t:'num', paper:true, q:'Calcula. Pasa todo a decímetros.', lines:['90 hm 4 dam 50 dm : 5 = [18 090] dm'], info:'90 450 dm : 5 = 18 090 dm.'},
    {t:'num', paper:true, q:'Calcula.', lines:['4 m 5 dm 8 cm + 69 dm 30 cm = [1 178] cm','0,43 hg 12 g × 5 = [275] g'],
      info:'458 cm + 720 cm = 1 178 cm. (43 g + 12 g) × 5 = 275 g.'},
    {t:'num', paper:true, q:'Cristina lava 5 kg 464 g de ropa blanca y 8 kg 91 g de ropa de color. ¿Cuántos kilos lava en total?', lines:['Lava [13,555] kg.'],
      info:'5,464 kg + 8,091 kg = 13,555 kg.'},
    {t:'num', paper:true, q:'¿Cuántos vasos de 30 cL se pueden llenar con una jarra de 1 L 80 cL?', lines:['Se pueden llenar [6] vasos.'], info:'1 L 80 cL = 180 cL → 180 : 30 = 6.'},
    {t:'num', paper:true, q:'Noa prepara medio litro de zumo con 3 dL 5 mL de uva, 14,5 cL de agua y un chorrito de limón. ¿Cuántos mililitros de limón ha puesto?', lines:['Ha puesto [50] mL de limón.'],
      info:'500 mL − (305 mL + 145 mL) = 50 mL.'},
    {t:'order', q:'Ordena estas longitudes de mayor a menor.', steps:['2 km 62 dam','230 dam 20 dm','14 hm 89 m'], hint:'Pásalas todas a metros.',
      info:'2 620 m > 2 302 m > 1 489 m.'},
    {t:'order', q:'Ordena estas capacidades de mayor a menor.', steps:['260 daL','2 578 L','25 hL 7 daL'], info:'2 600 L > 2 578 L > 2 570 L.'},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['1 m 5 cm = 105 cm', true],['2 L 3 dL = 2,3 L', true],['4 kg 50 g = 4,5 kg', false],['1 km 2 hm = 1 200 m', true],['5 m 6 mm = 5,6 m', false]],
      info:'4 kg 50 g = 4,05 kg y 5 m 6 mm = 5,006 m.'},
    {t:'match', q:'Une cada expresión compleja con su expresión incompleja.', pairs:[['2 m 5 dm','2,5 m'],['2 m 5 cm','2,05 m'],['2 m 5 mm','2,005 m'],['25 dm 5 cm','2,55 m']]},
    {t:'num', paper:true, q:'Jaime compra 2 kg 300 g de filetes a 6,90 € el kilo. ¿Cuánto paga?', lines:['Paga [15,87] €.'], info:'2 kg 300 g = 2,3 kg → 2,3 × 6,90 = 15,87 €.'},
    {t:'num', paper:true, q:'De casa de Eva al cole hay 1 km 3 hm 5 m. Ya ha recorrido 325 m. ¿Cuántos metros le quedan?', lines:['Le quedan [980] m.'], info:'1 305 m − 325 m = 980 m.'},
  ],
  exam: [
    {t:'classify', q:'¿Expresión compleja o incompleja?', bins:['Compleja (varias unidades)','Incompleja (una sola unidad)'],
      items:[['4 m 30 cm',0],['430 cm',1],['2 L 5 dL',0],['2,5 L',1],['1 kg 300 g',0],['1,3 kg',1]]},
    {t:'num', q:'Expresa en la unidad que se indica.', lines:['3 dam 145 cm = [31,45] m','8 m 26 mm = [8 026] mm','45 m 7 cm = [4 507] cm']},
    {t:'num', q:'Expresa en la unidad que se indica.', lines:['4 km 35 dam = [43,5] hm','2 hm 6 dm = [2 006] dm','15 hm 3 dam 4 m = [1,534] km']},
    {t:'num', q:'Expresa en la unidad que se indica.', lines:['8 km 45 dam = [8 450] m','3 L 6 cL = [3,06] L','52 hg 8 g = [5,208] kg']},
    {t:'num', q:'Pasa a expresión compleja.', lines:['7,38 m = [7] m [38] cm','4,250 kg = [4] kg [250] g']},
    {t:'num', q:'Pasa a expresión compleja.', lines:['56,3 dL = [5] L [6] dL [3] cL','23 hL = [2] kL [300] L']},
    {t:'choice', q:'Pau recorre 3 hm 45 m hasta el cole y Marta, 4 hm 5 m. ¿Quién vive más cerca?', a:'Pau', w:['Marta','Los dos igual'], info:'Pau: 345 m. Marta: 405 m.'},
    {t:'choice', q:'Mides 6 dm 4 cm. ¿Cuánto falta para llegar a 1 metro?', a:'36 cm', w:['46 cm','3,6 cm','64 cm'], info:'6 dm 4 cm = 64 cm → 100 − 64 = 36 cm.'},
    {t:'num', paper:true, q:'Calcula. Pasa todo a metros.', lines:['5 km 3 hm 2 m + 12 dam 50 dm = [5 427] m'], info:'5 302 m + 125 m = 5 427 m.'},
    {t:'num', paper:true, q:'Calcula. Pasa todo a mililitros.', lines:['3 L 4 dL − 2 dL 50 mL = [3 150] mL'], info:'3 400 mL − 250 mL = 3 150 mL.'},
    {t:'num', paper:true, q:'Calcula. Pasa todo a gramos.', lines:['2 kg 3 hg 5 g × 4 = [9 220] g'], info:'2 305 g × 4 = 9 220 g.'},
    {t:'num', paper:true, q:'Lucas compra 2 kg 750 g de manzanas y 1 kg 480 g de peras. ¿Cuántos kilos compra en total?', lines:['Compra [4,23] kg.'], info:'2 750 g + 1 480 g = 4 230 g = 4,23 kg.'},
    {t:'num', paper:true, q:'¿Cuántos vasos de 25 cL se llenan con una jarra de 1 L 50 cL?', lines:['Se llenan [6] vasos.'], info:'1 L 50 cL = 150 cL → 150 : 25 = 6.'},
    {t:'order', q:'Ordena estas masas de mayor a menor.', steps:['3 kg 50 g','3 kg 5 g','2 kg 995 g'], info:'3 050 g > 3 005 g > 2 995 g.'},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['3 m 4 cm = 304 cm', true],['5 L 2 dL = 5,2 L', true],['6 kg 80 g = 6,8 kg', false],['2 km 5 dam = 2 050 m', true]], info:'6 kg 80 g = 6,08 kg.'},
  ]
},
{
  id: 'superficie', num: 4, title: 'Mido superficies',
  hint: 'Las unidades de superficie van de 100 en 100: en cada paso multiplicas o divides por 100.',
  questions: [
    {t:'fill', q:'Completa.', text:'Una [superficie] es el espacio contenido dentro de una línea cerrada. El [área] es la medida de una superficie. La unidad principal es el metro [cuadrado].', extra:['volumen','cúbico']},
    {t:'choice', q:'¿Qué es 1 m²?', a:'La superficie de un cuadrado de 1 m de lado', w:['Una línea de 2 metros','El volumen de un cubo de 1 m de arista','Un rectángulo de 1 m de largo y 2 m de ancho']},
    {t:'match', q:'Une cada superficie con la unidad más adecuada.', pairs:[['Un tablero de parchís','cm²'],['Tu localidad','km²'],['Un museo','m²']]},
    {t:'match', q:'Une cada medida con su unidad.', pairs:[['Andalucía: 87 599','km²'],['Una carta de la baraja: 60','cm²'],['Un campo de fútbol: 9 000','m²']]},
    {t:'num', q:'¿Cuánto mide el lado de cada cuadrado?', lines:['Área 25 cm² → lado [5] cm','Área 16 cm² → lado [4] cm','Área 4 cm² → lado [2] cm'],
      hint:'¿Qué número multiplicado por sí mismo da el área?', info:'5 × 5 = 25 · 4 × 4 = 16 · 2 × 2 = 4.'},
    {t:'num', q:'Completa las equivalencias.', lines:['6 km² = [600] hm² = [60 000] dam²','9 m² = [900] dm² = [90 000] cm²']},
    {t:'num', q:'Completa las equivalencias.', lines:['5 000 cm² = [50] dm² = [0,5] m²','700 dam² = [7] hm² = [0,07] km²']},
    {t:'num', q:'Expresa en metros cuadrados.', lines:['6 m² 17 dm² = [6,17] m²','3 hm² 52 dam² = [35 200] m²'], hint:'¡Ojo! Cada unidad ocupa dos cifras en la tabla.'},
    {t:'num', q:'Expresa en metros cuadrados.', lines:['24 dm² 6 mm² = [0,240006] m²','1 m² 9 dm² 3 mm² = [1,090003] m²'],
      hint:'Coloca dos cifras por unidad: m² | dm² | cm² | mm².', info:'24 dm² = 0,24 m² y 6 mm² = 0,000006 m².'},
    {t:'num', q:'Pasa a expresión compleja.', lines:['46,9231 m² = [46] m² [92] dm² [31] cm²','0,5143 m² = [51] dm² [43] cm²'], hint:'Separa las cifras decimales de dos en dos.'},
    {t:'choice', q:'¿Por cuánto multiplicas para pasar de m² a dm²?', a:'Por 100', w:['Por 10','Por 1 000','Por 2'], info:'1 m² = 100 dm².'},
    {t:'tf', q:'Las unidades de superficie aumentan y disminuyen de 10 en 10.', a:false, info:'Van de 100 en 100. Las de longitud son las que van de 10 en 10.'},
    {t:'fill', q:'Completa las unidades agrarias.', text:'La centiárea (ca) equivale a 1 [m²], el área (a) equivale a 1 [dam²] y la hectárea (ha) equivale a 1 [hm²].', extra:['km²','dm²']},
    {t:'match', q:'Une cada unidad agraria con su equivalencia.', pairs:[['1 ca','1 m²'],['1 a','100 m²'],['1 ha','10 000 m²']]},
    {t:'write', q:'¿Cómo se llama la unidad agraria que equivale a 1 hm²?', a:['hectárea','la hectárea','ha']},
    {t:'num', q:'¿Cuántos metros cuadrados son?', lines:['6 400 dm² = [64] m²','0,21 ha = [2 100] m²','78 a = [7 800] m²']},
    {t:'num', q:'¿Cuántos metros cuadrados tiene una hectárea?', lines:['1 ha = [10 000] m²'], hint:'1 ha = 1 hm² y 1 hm = 100 m.', info:'100 m × 100 m = 10 000 m².'},
    {t:'num', q:'Calcula.', lines:['9,35 km² 16 dam² = [935,16] hm²','30,9 dm² 4 cm² 50 mm² = [3 094,5] cm²']},
    {t:'num', q:'Transforma.', lines:['3 m² = [30 000] cm²','42 km² = [420 000] dam²','103 cm² = [0,0103] m²']},
    {t:'num', q:'Expresa en hectáreas.', lines:['7 km² 45 dam² = [700,45] ha'], info:'7 km² = 700 hm² y 45 dam² = 0,45 hm².'},
    {t:'spot', q:'Toca la unidad que equivale a *una hectárea*.', svg:UROW(SUP), a:'hm²'},
    {t:'spot', q:'Toca la unidad que es *100 veces mayor* que el metro cuadrado.', svg:UROW(SUP), a:'dam²', info:'1 dam² = 100 m².'},
    {t:'multi', q:'¿Cuáles son unidades de superficie? Marca todas.', a:['m²','hectárea','km²','área'], w:['dam','m³','kL']},
    {t:'order', q:'Ordena de menor a mayor.', steps:['500 dm²','50 m²','5 dam²','0,5 hm²'], h:true, hint:'Pásalas todas a m².', info:'5 m² < 50 m² < 500 m² < 5 000 m².'},
    {t:'num', paper:true, q:'El colegio ocupa 9,8 dam². Hay 475 m² construidos. ¿Cuántos m² ocupan el patio y las pistas?', lines:['Ocupan [505] m².'], info:'9,8 dam² = 980 m² → 980 − 475 = 505 m².'},
    {t:'num', paper:true, q:'Luis tiene una parcela de 5 ha 64 a 30 ca y ha sembrado la mitad. ¿Cuántos m² le quedan por sembrar?', lines:['Le quedan [28 215] m².'],
      info:'5 ha 64 a 30 ca = 56 430 m² → 56 430 : 2 = 28 215 m².'},
    {t:'num', paper:true, q:'Teresa ha comprado una finca de 2,70 ha por 31 860 €. ¿Cuánto ha pagado por cada m²?', lines:['Ha pagado [1,18] € por m².'],
      info:'2,70 ha = 27 000 m² → 31 860 : 27 000 = 1,18 €.'},
    {t:'num', paper:true, q:'Un terreno de 18 ha se divide en 6 parcelas iguales. ¿Cuántos m² tiene cada parcela?', lines:['Cada parcela tiene [30 000] m².'], info:'18 ha : 6 = 3 ha = 30 000 m².'},
  ],
  exam: [
    {t:'choice', q:'¿Qué unidad usarías para medir la superficie de un país?', a:'km²', w:['m²','cm²','dm²']},
    {t:'match', q:'Une cada superficie con la unidad más adecuada.', pairs:[['La pantalla de un móvil','cm²'],['Una provincia','km²'],['Un piso','m²']]},
    {t:'num', q:'¿Cuánto mide el lado de cada cuadrado?', lines:['Área 36 cm² → lado [6] cm','Área 9 cm² → lado [3] cm','Área 49 cm² → lado [7] cm']},
    {t:'num', q:'Completa las equivalencias.', lines:['4 km² = [400] hm² = [40 000] dam²','7 m² = [700] dm² = [70 000] cm²']},
    {t:'num', q:'Completa las equivalencias.', lines:['3 000 cm² = [30] dm² = [0,3] m²','500 dam² = [5] hm² = [0,05] km²']},
    {t:'num', q:'Expresa en metros cuadrados.', lines:['8 m² 25 dm² = [8,25] m²','2 hm² 7 dam² = [20 700] m²']},
    {t:'num', q:'Pasa a expresión compleja.', lines:['35,4812 m² = [35] m² [48] dm² [12] cm²','0,0736 m² = [7] dm² [36] cm²']},
    {t:'tf', q:'Para pasar de km² a hm² se multiplica por 100.', a:true},
    {t:'num', q:'¿Cuántos metros cuadrados son?', lines:['5 300 dm² = [53] m²','0,4 ha = [4 000] m²','25 a = [2 500] m²']},
    {t:'match', q:'Une cada unidad agraria con su equivalencia.', pairs:[['1 ha','1 hm²'],['1 a','1 dam²'],['1 ca','1 m²']]},
    {t:'multi', q:'¿Qué medidas son iguales a 1 hectárea? Marca todas.', a:['1 hm²','100 a','10 000 m²'], w:['1 km²','100 m²','1 000 m²']},
    {t:'order', q:'Ordena de menor a mayor.', steps:['800 dm²','80 m²','8 dam²','0,8 hm²'], h:true, info:'8 m² < 80 m² < 800 m² < 8 000 m².'},
    {t:'num', paper:true, q:'Un parque mide 6,5 dam². Los columpios ocupan 120 m². ¿Cuántos m² quedan libres?', lines:['Quedan [530] m² libres.'], info:'6,5 dam² = 650 m² → 650 − 120 = 530 m².'},
    {t:'num', paper:true, q:'Ana tiene un huerto de 2 ha 40 a y siembra tomates en la cuarta parte. ¿Cuántos m² siembra de tomates?', lines:['Siembra [6 000] m².'], info:'2 ha 40 a = 24 000 m² → 24 000 : 4 = 6 000 m².'},
    {t:'num', paper:true, q:'Un terreno de 1,5 ha se vende por 45 000 €. ¿Cuánto cuesta cada m²?', lines:['Cada m² cuesta [3] €.'], info:'1,5 ha = 15 000 m² → 45 000 : 15 000 = 3 €.'},
  ]
},
{
  id: 'volumen', num: 5, title: 'Mido volúmenes',
  hint: 'Las unidades de volumen van de 1 000 en 1 000. Y recuerda: 1 dm³ = 1 L.',
  questions: [
    {t:'fill', q:'Completa.', text:'El [volumen] de un cuerpo es la cantidad de espacio que ocupa. Su unidad principal es el metro [cúbico].', extra:['área','cuadrado']},
    {t:'num', q:'Toma el cubo como unidad. ¿Cuál es el volumen de esta figura? No tiene huecos por dentro.', vis:CUBES(BLOCK(3, 2, 2)), lines:['Volumen: [12] unidades cúbicas'],
      hint:'Cuenta los cubos de una capa y multiplica por el número de capas.', info:'3 × 2 = 6 cubos por capa × 2 capas = 12.'},
    {t:'num', q:'Toma el cubo como unidad. ¿Cuál es el volumen de esta figura?', vis:CUBES(STAIR([3, 2, 1])), lines:['Volumen: [6] unidades cúbicas'], info:'3 + 2 + 1 = 6.'},
    {t:'num', q:'¿Cuántas unidades cúbicas tiene este cubo? No tiene huecos por dentro.', vis:CUBES(BLOCK(3, 3, 3), 28), lines:['Volumen: [27] unidades cúbicas'],
      info:'Como un cubo de Rubik: 3 × 3 × 3 = 27.'},
    {t:'num', q:'Toma el cubo como unidad. ¿Cuál es el volumen de esta figura? No hay cubos escondidos aparte de los que sostienen a otros.', vis:CUBES([...BLOCK(4, 2, 1), ...BLOCK(2, 1, 1, 0, 0, 1)]),
      lines:['Volumen: [10] unidades cúbicas'], info:'Abajo hay 4 × 2 = 8 cubos y encima, 2 más.'},
    {t:'num', q:'¿Cuál es el volumen de esta torre? No tiene huecos por dentro.', vis:CUBES(BLOCK(2, 2, 4), 28), lines:['Volumen: [16] unidades cúbicas'], info:'2 × 2 = 4 cubos por piso × 4 pisos = 16.'},
    {t:'tf', q:'Dos figuras con forma diferente pueden tener el mismo volumen.', a:true, info:'Si están hechas con el mismo número de cubos iguales, ocupan el mismo espacio.'},
    {t:'choice', q:'Dos figuras ocupan el mismo espacio, pero Manuela ha escrito que una mide 2 unidades cúbicas y la otra, 16. ¿Por qué?', a:'Ha usado cubos de distinto tamaño como unidad',
      w:['Ha contado mal los cubos','Una figura es más alta que la otra','El volumen depende del color'], info:'Por eso necesitamos unidades iguales para todos: m³, dm³, cm³.'},
    {t:'match', q:'Une cada unidad con lo que es.', pairs:[['1 m³','Volumen de un cubo de 1 m de arista'],['1 dm³','Volumen de un cubo de 1 dm de arista'],['1 cm³','Volumen de un cubo de 1 cm de arista']]},
    {t:'write', q:'¿Cómo se llama el volumen de un cubo de 1 cm de arista?', a:['centímetro cúbico','un centímetro cúbico','cm³','cm3']},
    {t:'num', q:'Copia y completa.', lines:['4 m³ = [4 000] dm³ = [4 000 000] cm³'], hint:'Cada paso es × 1 000.'},
    {t:'num', q:'Copia y completa.', lines:['2,7 m³ = [2 700] dm³ = [2 700 000] cm³']},
    {t:'num', q:'Copia y completa.', lines:['5 100 cm³ = [5,1] dm³ = [0,0051] m³'], hint:'Cada paso hacia una unidad mayor es : 1 000.'},
    {t:'num', q:'Copia y completa.', lines:['64 500 cm³ = [64,5] dm³ = [0,0645] m³']},
    {t:'num', q:'Transforma.', lines:['2 050 cm³ = [2,05] dm³','3 090 dm³ = [3,09] m³','0,03 dm³ = [30] cm³']},
    {t:'choice', q:'Para pasar de m³ a dm³…', a:'multiplico por 1 000', w:['multiplico por 100','divido entre 1 000','multiplico por 10']},
    {t:'tf', q:'Las unidades de volumen aumentan y disminuyen de 100 en 100.', a:false, info:'Van de 1 000 en 1 000. Las de superficie son las que van de 100 en 100.'},
    {t:'match', q:'¿En qué unidad medirías el volumen de cada cosa?', pairs:[['Una piscina','m³'],['Una caja de clips','cm³'],['Una caja de galletas','dm³']]},
    {t:'fill', q:'Completa.', text:'El volumen es el espacio que [ocupa] un objeto y la capacidad, el espacio que [contiene]. Un recipiente de 1 dm³ se llena con 1 [litro] de agua.', extra:['mide','kilo']},
    {t:'match', q:'Une cada volumen con su capacidad equivalente.', pairs:[['1 m³','1 kL'],['1 dm³','1 L'],['1 cm³','1 mL']]},
    {t:'spot', q:'Toca la unidad de volumen que equivale a *1 litro*.', svg:UROW(VOL), a:'dm³', info:'1 dm³ = 1 L.'},
    {t:'multi', q:'¿Qué medidas son iguales a 1 litro? Marca todas.', a:['1 dm³','1 000 cm³','1 000 mL'], w:['1 m³','100 cm³','1 cm³']},
    {t:'num', q:'¿Cuántos litros de agua necesitas para llenar cada recipiente?', lines:['Regadera de 3 dm³ → [3] L','Depósito de 0,12 m³ → [120] L'], info:'0,12 m³ = 120 dm³ = 120 L.'},
    {t:'num', q:'Transforma.', lines:['33 m³ = [33 000] L','12 dm³ = [12 000] mL','50 500 L = [50,5] m³']},
    {t:'num', q:'¿Cuántos litros caben en 1 m³?', lines:['1 m³ = [1 000] L'], info:'1 m³ = 1 000 dm³ = 1 000 L.'},
    {t:'num', paper:true, q:'El depósito de un avión tiene 200 m³. Sale lleno y al llegar le quedan 125 kL. ¿Cuántos litros ha gastado?', lines:['Ha gastado [75 000] L.'],
      info:'200 m³ = 200 kL → 200 − 125 = 75 kL = 75 000 L.'},
    {t:'num', paper:true, q:'Fede quiere llenar una piscina de 1,2 m³. Ya ha llenado la cuarta parte. ¿Cuántos litros tiene que añadir?', lines:['Tiene que añadir [900] L.'],
      info:'1,2 m³ = 1 200 L. Falta 3/4: 1 200 : 4 × 3 = 900 L.'},
    {t:'num', paper:true, q:'Una cubitera tiene 18 huecos y cada cubito mide 8 cm³. ¿Cuánta agua hace falta para llenarla?', lines:['Hacen falta [144] cm³,','que son [14,4] cL.'],
      info:'8 × 18 = 144 cm³ = 144 mL = 14,4 cL.'},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['Un cubo de 1 dm de arista tiene un volumen de 1 dm³.', true],['1 m³ = 1 000 dm³', true],['1 dm³ = 100 cm³', false],['1 L de agua llena un recipiente de 1 dm³.', true]],
      info:'1 dm³ = 1 000 cm³.'},
  ],
  exam: [
    {t:'num', q:'Toma el cubo como unidad. ¿Cuál es el volumen de esta figura? No tiene huecos por dentro.', vis:CUBES(BLOCK(4, 2, 2)), lines:['Volumen: [16] unidades cúbicas']},
    {t:'num', q:'Toma el cubo como unidad. ¿Cuál es el volumen de esta figura?', vis:CUBES(STAIR([4, 3, 2, 1])), lines:['Volumen: [10] unidades cúbicas']},
    {t:'num', q:'¿Cuántas unidades cúbicas tiene este cubo? No tiene huecos por dentro.', vis:CUBES(BLOCK(2, 2, 2)), lines:['Volumen: [8] unidades cúbicas']},
    {t:'num', q:'Toma el cubo como unidad. ¿Cuál es el volumen de esta figura? No tiene huecos por dentro.', vis:CUBES(BLOCK(3, 3, 2), 28), lines:['Volumen: [18] unidades cúbicas']},
    {t:'num', q:'Copia y completa.', lines:['3 m³ = [3 000] dm³ = [3 000 000] cm³']},
    {t:'num', q:'Copia y completa.', lines:['1,5 m³ = [1 500] dm³ = [1 500 000] cm³']},
    {t:'num', q:'Copia y completa.', lines:['7 200 cm³ = [7,2] dm³ = [0,0072] m³']},
    {t:'num', q:'Transforma.', lines:['4 500 dm³ = [4,5] m³','0,6 dm³ = [600] cm³','2 300 cm³ = [2,3] dm³']},
    {t:'match', q:'¿En qué unidad medirías el volumen de cada cosa?', pairs:[['Un estuche','dm³'],['Un dado','cm³'],['Una habitación','m³']]},
    {t:'num', q:'¿Cuántos litros de agua caben en cada recipiente?', lines:['Una pecera de 40 dm³ → [40] L','Un depósito de 0,5 m³ → [500] L']},
    {t:'num', q:'Transforma.', lines:['15 m³ = [15 000] L','4 dm³ = [4 000] mL','2 500 L = [2,5] m³']},
    {t:'multi', q:'¿Qué medidas son iguales a 1 m³? Marca todas.', a:['1 000 dm³','1 000 L','1 kL'], w:['100 dm³','1 L','100 L']},
    {t:'num', paper:true, q:'Un depósito de 3 m³ está lleno. Se gastan 1 200 L. ¿Cuántos litros quedan?', lines:['Quedan [1 800] L.'], info:'3 m³ = 3 000 L → 3 000 − 1 200 = 1 800 L.'},
    {t:'num', paper:true, q:'Una piscina hinchable de 2,4 m³ está llena hasta la mitad. ¿Cuántos litros faltan para llenarla?', lines:['Faltan [1 200] L.'], info:'2,4 m³ = 2 400 L → la mitad son 1 200 L.'},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['1 dm³ = 1 000 cm³', true],['1 cm³ = 1 mL', true],['1 m³ = 100 dm³', false],['Un cubo de 1 m de arista tiene un volumen de 1 m³.', true]]},
  ]
},
{
  id: 'regularidades', num: 6, title: 'Lo resuelvo sin problema: regularidades y patrones', peso: 0.4,
  hint: 'Haz los primeros casos, organiza los datos en una tabla y busca la regla.',
  questions: [
    {t:'num', q:'Ana hace torres: 1 piso → 1 cubo, 2 pisos → 4, 3 pisos → 9, 4 pisos → 16 (dibujo). ¿Cuántos cubos necesita para 5 pisos? ¿Y para 10?', vis:TOWER(4),
      lines:['5 pisos: [25] cubos','10 pisos: [100] cubos'], hint:'Fíjate: 4 = 2 × 2, 9 = 3 × 3, 16 = 4 × 4…', info:'El número de cubos es el número de pisos al cuadrado: 5² = 25 y 10² = 100.'},
    {t:'choice', q:'Las torres de Ana tienen 1, 4, 9, 16… cubos. ¿Qué regla siguen?', a:'Número de pisos al cuadrado', w:['Número de pisos por 2','Número de pisos más 3','Número de pisos por 4']},
    {t:'num', q:'Edu hace escaleras: 1 piso → 1 cubo, 2 pisos → 3, 3 pisos → 6, 4 pisos → 10 (dibujo). ¿Cuántos cubos necesita para 5 pisos? ¿Y para 10?', vis:CUBES(STAIR([4, 3, 2, 1]), 26),
      lines:['5 pisos: [15] cubos','10 pisos: [55] cubos'], hint:'Cada piso nuevo añade tantos cubos como su número: 10 + 5 = 15…',
      info:'15 + 6 = 21, + 7 = 28, + 8 = 36, + 9 = 45, + 10 = 55.'},
    {t:'num', paper:true, q:'Suma los 5 primeros números impares. Después, sin sumar, di cuánto dan los 8 primeros.', lines:['1 + 3 + 5 + 7 + 9 = [25]','Los 8 primeros impares suman [64].'],
      hint:'Mira las torres de Ana: la suma de los primeros impares es un número al cuadrado.', info:'8 × 8 = 64.'},
    {t:'order', q:'Ordena los pasos para resolver un problema buscando regularidades.', steps:['Hago los primeros casos','Organizo los datos en una tabla','Busco la relación (la regla)','Aplico la regla al caso que me piden','Compruebo si la solución tiene sentido']},
    {t:'num', q:'Continúa la serie.', lines:['3, 7, 11, 15, [19], [23]'], hint:'¿Cuánto se suma cada vez?'},
    {t:'choice', q:'¿Cuántos colores necesitas como mínimo para colorear esta figura sin que dos zonas vecinas tengan el mismo color?', vis:MAPA('quad'), a:'2', w:['1','3','4'],
      info:'Las zonas que solo se tocan por una esquina pueden tener el mismo color.'},
    {t:'choice', q:'¿Cuántos colores necesitas como mínimo para colorear esta figura sin que dos zonas vecinas tengan el mismo color?', vis:MAPA('quadc'), a:'3', w:['2','4','5'],
      info:'Las 4 zonas de fuera se colorean con 2 colores alternos, y el círculo, que las toca todas, necesita un tercero.'},
    {t:'choice', q:'¿Cuántos colores necesitas como mínimo para colorear esta figura sin que dos zonas vecinas tengan el mismo color?', vis:MAPA('tri'), a:'4', w:['2','3','5'],
      info:'Las 3 zonas de fuera se tocan entre sí (3 colores) y el centro toca a las tres: hace falta un cuarto.'},
    {t:'spot', q:'Hay dos zonas vecinas del mismo color. Toca la zona que tendrías que cambiar de color para arreglarlo.', svg:MAPA('quad', ['k1','k2','k1','k1'], true), a:'bi', hint:'Busca la zona que toca por un lado a dos zonas de su mismo color.',
      info:'La zona de abajo a la izquierda toca a dos zonas naranjas. Si la pintas de azul, queda bien.'},
    {t:'spot', q:'Esta figura está mal coloreada. Toca la zona que tendrías que cambiar de color para arreglarlo.', svg:MAPA('quadc', ['k1','k2','k1','k2','k2'], true), a:'centro', hint:'Busca la zona que toca por un lado a dos zonas de su mismo color.',
      info:'El círculo es azul y toca a dos zonas azules. Si lo pintas de amarillo, queda bien.'},
    {t:'fill', q:'Completa.', text:'El teorema de los [cuatro] colores dice que cualquier mapa se puede colorear con solo 4 colores sin que dos zonas [vecinas] tengan el mismo color.', extra:['tres','lejanas']},
    {t:'tf', q:'Para colorear un mapa político de España, sin que dos provincias vecinas tengan el mismo color, bastan 4 colores.', a:true},
  ],
  exam: [
    {t:'num', q:'Una torre tiene 1, 4, 9, 16… cubos cuando tiene 1, 2, 3, 4… pisos. ¿Cuántos cubos tendrá con 6 pisos? ¿Y con 8?', lines:['6 pisos: [36] cubos','8 pisos: [64] cubos'], info:'6 × 6 = 36 y 8 × 8 = 64.'},
    {t:'num', q:'Una escalera tiene 1, 3, 6, 10… cubos cuando tiene 1, 2, 3, 4… pisos. ¿Cuántos cubos tendrá con 6 pisos?', lines:['6 pisos: [21] cubos'], info:'10 + 5 = 15 → 15 + 6 = 21.'},
    {t:'num', q:'Continúa la serie.', lines:['5, 10, 20, 40, [80], [160]'], info:'Cada número es el doble del anterior.'},
    {t:'choice', q:'¿Cuántos colores necesitas como mínimo para colorear estas franjas sin que dos franjas vecinas tengan el mismo color?', vis:MAPA('franjas'), a:'2', w:['1','3','4'],
      info:'Basta con alternar dos colores.'},
    {t:'spot', q:'Toca las *dos* zonas vecinas que tienen el mismo color.', svg:MAPA('tri', ['k1','k2','k1','k3'], true), a:['s1','s3']},
  ]
},
];
/* El cálculo mental (series de 10 cálculos con tiempo) lo pone el motor en todos los temas de Matemáticas. */

/* Ficha de clase (como la de la editorial): preguntas fijas, con nota. sec = apartado */
const FICHAS_DATA = [
  [
    {sec:'transformar', t:'num', q:'Transforma en metros.', lines:['18,5 dam = [185] m','250 mm = [0,25] m','2 km 3 hm = [2 300] m']},
    {sec:'transformar', t:'num', q:'Transforma en litros.', lines:['35,3 hL = [3 530] L','33 cL = [0,33] L','5 hL 35 L = [535] L']},
    {sec:'transformar', t:'num', q:'Transforma en gramos.', lines:['75 dag = [750] g','1 250 mg = [1,25] g','1 kg 5 g = [1 005] g']},
    {sec:'superficie', t:'num', q:'Transforma en metros cuadrados.', lines:['5,85 dam² = [585] m²','25 000 cm² = [2,5] m²','1 hm² 5 dam² = [10 500] m²']},
    {sec:'volumen', t:'num', q:'Transforma en la unidad que se indica.', lines:['1 500 dm³ = [1,5] m³','1 m³ 125 dm³ = [1 125] dm³','1 dm³ 1 cm³ = [1 001] cm³']},
    {sec:'complejas', t:'num', paper:true, q:'Celia va al cole, a 300 m, con pasos de 0,60 m. El coche de Antonio recorre 20 hm cada minuto. ¿Cuántos pasos da Celia? ¿Cuántos km recorre el coche en media hora?',
      lines:['Celia da [500] pasos.','El coche recorre [60] km.'], info:'300 : 0,6 = 500. 20 hm = 2 km → 2 × 30 = 60 km.'},
  ],
];
