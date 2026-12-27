/* =====================================================================
   DATOS DEL TEMA  ·  Matemáticas 6º · Tema 5 · Fracciones y operaciones
   ---------------------------------------------------------------------
   Escritura en los textos:  3/4 → fracción apilada · {[6]|10} → fracción
   con hueco · *negrita*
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
     spot    {q, svg:'…data-z="id"…', a:'id'|['id1','id2']}  (tocar en un dibujo)
             {q, svg, count:N}  → vale tocar N partes cualesquiera (colorear)
   Campos opcionales: hint (pista), info (explicación), vis (dibujo),
   paper:true (problema: «haz las operaciones en un papel»).
   Apartados: peso (1 por defecto) → cuántas preguntas aportan a exámenes y mezcla.
              exam:[…] → preguntas que solo salen en los exámenes (no al practicar).
   El cálculo mental (series con tiempo) lo pone el motor en todos los temas de Matemáticas.
   ===================================================================== */
const CONFIG = {
  clave: 'rep6_mat_t5',
  asignatura: 'Matemáticas', curso: '6º de Primaria', tema: 5,
  titulo: 'Fracciones y operaciones',
  sub: 'Fracciones, equivalentes, comparar, sumar, restar, multiplicar y dividir. Cada ronda trae preguntas distintas.',
  hero: '{3|4}',
  ronda: 6,
  examenes: 5,
};

/* ---- Dibujos de fracciones (SVG) ---- */
const BAR = (n, d) => { const W = 300, H = 46, w = W / d; let s = '';
  for (let k = 0; k < d; k++) s += `<rect x="${(1 + k * w).toFixed(2)}" y="1" width="${w.toFixed(2)}" height="${H}" class="${k < n ? 'f-on' : 'f-off'}"/>`;
  return `<svg class="fig" viewBox="0 0 ${W + 2} ${H + 2}" width="${W + 2}" role="img" aria-label="Barra dividida en ${d} partes iguales con ${n} coloreadas">${s}</svg>`; };
const PIE = (n, d) => { const R = 70, C = 73; let s = '';
  for (let k = 0; k < d; k++) { const a0 = (k / d) * 2 * Math.PI - Math.PI / 2, a1 = ((k + 1) / d) * 2 * Math.PI - Math.PI / 2;
    const p = a => `${(C + R * Math.cos(a)).toFixed(2)} ${(C + R * Math.sin(a)).toFixed(2)}`;
    s += `<path d="M${C} ${C} L${p(a0)} A${R} ${R} 0 ${d === 1 ? 1 : 0} 1 ${p(a1)} Z" class="${k < n ? 'f-on' : 'f-off'}"/>`; }
  return `<svg class="fig" viewBox="0 0 146 146" width="146" role="img" aria-label="Círculo dividido en ${d} partes iguales con ${n} coloreadas">${s}</svg>`; };
const DOTS = (n, t, cols = 6) => { let s = ''; const rows = Math.ceil(t / cols);
  for (let k = 0; k < t; k++) s += `<circle cx="${22 + (k % cols) * 40}" cy="${22 + Math.floor(k / cols) * 40}" r="15" class="${k < n ? 'f-on' : 'f-off'}"/>`;
  return `<svg class="fig" viewBox="0 0 ${cols * 40 + 4} ${rows * 40 + 4}" width="${cols * 40 + 4}" role="img" aria-label="${t} bolas, ${n} coloreadas">${s}</svg>`; };
/* Para colorear tocando las partes (con count:N) */
const BARZ = d => { const W = 360, H = 56, w = W / d; let s = '';
  for (let k = 0; k < d; k++) s += `<rect data-z="p${k}" aria-label="Parte ${k + 1}" x="${(2 + k * w).toFixed(2)}" y="2" width="${w.toFixed(2)}" height="${H}" class="f-off"/>`;
  return `<svg class="fig pintar" viewBox="0 0 ${W + 4} ${H + 4}" width="${Math.round((W + 4) * 1.35)}" role="group" aria-label="Barra dividida en ${d} partes iguales">${s}</svg>`; };
const PIEZ = d => { const R = 90, C = 93; let s = '';
  for (let k = 0; k < d; k++) { const a0 = (k / d) * 2 * Math.PI - Math.PI / 2, a1 = ((k + 1) / d) * 2 * Math.PI - Math.PI / 2;
    const p = a => `${(C + R * Math.cos(a)).toFixed(2)} ${(C + R * Math.sin(a)).toFixed(2)}`;
    s += `<path data-z="p${k}" aria-label="Parte ${k + 1}" d="M${C} ${C} L${p(a0)} A${R} ${R} 0 0 1 ${p(a1)} Z" class="f-off"/>`; }
  return `<svg class="fig pintar" viewBox="0 0 186 186" width="186" role="group" aria-label="Círculo dividido en ${d} partes iguales">${s}</svg>`; };
/* Recta numérica del 0 al 1 en n partes: marca = punto dibujado; tocar = puntos que se pueden tocar */
const RECTA = (n, marca, tocar) => { const x0 = 24, x1 = 436, y = 36, st = (x1 - x0) / n;
  let s = `<line class="rl" x1="${x0}" y1="${y}" x2="${x1}" y2="${y}"/>`;
  for (let k = 0; k <= n; k++){ const x = (x0 + k * st).toFixed(1); s += `<line class="rt" x1="${x}" y1="${y - 10}" x2="${x}" y2="${y + 10}"/>`; }
  s += `<text x="${x0}" y="${y + 34}" text-anchor="middle">0</text><text x="${x1}" y="${y + 34}" text-anchor="middle">1</text>`;
  if (tocar) for (let k = 1; k < n; k++) s += `<circle class="rp" data-z="${k}" aria-label="${k}/${n}" cx="${(x0 + k * st).toFixed(1)}" cy="${y}" r="${n <= 10 ? 14 : 11}"/>`;
  if (marca != null) s += `<circle class="rm" cx="${(x0 + marca * st).toFixed(1)}" cy="${y}" r="10"/>`;
  return `<svg class="fig" viewBox="0 0 460 80" width="620" role="${tocar ? 'group' : 'img'}" aria-label="Recta numérica del 0 al 1 dividida en ${n} partes iguales">${s}</svg>`; };

const UNITS = [
{
  id: 'fracciones', num: 1, title: 'Las fracciones',
  hint: 'El denominador (abajo) indica en cuántas partes iguales se divide la unidad; el numerador (arriba), cuántas se toman.',
  questions: [
    {t:'choice', q:'¿Qué fracción de la barra está coloreada?', vis:BAR(3, 8), a:'3/8', w:['5/8','3/5','8/3'],
      why:{'5/8':'5/8 es la parte que no está coloreada.', '3/5':'El denominador son todas las partes: 8.', '8/3':'Arriba va el número de partes coloreadas.'}},
    {t:'choice', q:'¿Qué fracción del círculo está coloreada?', vis:PIE(5, 6), a:'5/6', w:['1/6','6/5','5/1'], why:{'1/6':'1/6 es la parte blanca.', '6/5':'Le has dado la vuelta a la fracción.'}},
    {t:'choice', q:'¿Qué fracción de las bolas está coloreada?', vis:DOTS(4, 10, 5), a:'4/10', w:['4/6','6/10','10/4'], why:{'4/6':'El denominador es el total de bolas: 10.'}},
    {t:'match', q:'Une cada fracción con cómo se lee.', pairs:[['3/4','tres cuartos'],['5/9','cinco novenos'],['7/10','siete décimos'],['2/15','dos quinceavos']],
      hint:'A partir del 11, el denominador se lee añadiendo «-avos»: onceavos, doceavos…'},
    {t:'num', q:'Escribe la fracción.', lines:['Cuatro quintos = [4/5]','Once décimos = [11/10]','Ocho cuartos = [8/4]']},
    {t:'fill', q:'Completa.', text:'En la fracción 3/4, el [numerador] es 3 e indica las partes que se toman; el [denominador] es 4 e indica en cuántas partes iguales se divide la unidad.', extra:['cociente','divisor']},
    {t:'classify', q:'¿Es una fracción propia, unidad o impropia?', bins:['Propia (menor que 1)','Unidad (igual a 1)','Impropia (mayor que 1)'],
      items:[['3/4',0],['4/4',1],['5/4',2],['2/9',0],['12/12',1],['11/10',2]], hint:'Compara el numerador con el denominador.'},
    {t:'tf', q:'Una fracción impropia es mayor que la unidad.', a:true, info:'En una fracción impropia el numerador es mayor que el denominador.'},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['En una fracción propia el numerador es menor que el denominador.', true],['12/12 es igual a 1.', true],['7/5 es menor que 1.', false],['El denominador de 4/9 es 4.', false]],
      info:'7/5 es mayor que 1. El denominador de 4/9 es 9.'},
    {t:'write', q:'Una fracción que tiene el numerador igual que el denominador se llama fracción…', a:['unidad','fracción unidad']},
    {t:'num', q:'Calcula el valor decimal dividiendo el numerador entre el denominador.', lines:['1/2 = [0,5]','1/4 = [0,25]','3/4 = [0,75]'], info:'3/4 = 3 : 4 = 0,75.'},
    {t:'num', q:'Escribe el valor decimal.', lines:['3/10 = [0,3]','7/10 = [0,7]','9/10 = [0,9]'], hint:'Las fracciones con denominador 10 son décimas.'},
    {t:'spot', q:'Toca en la recta el punto que corresponde a 7/10.', svg:RECTA(10, null, true), a:'7', hint:'La recta está dividida en 10 partes: cuenta 7 desde el 0.'},
    {t:'choice', q:'¿Qué fracción señala el punto de la recta?', vis:RECTA(5, 3), a:'3/5', w:['3/4','2/5','5/3'], hint:'¿En cuántas partes iguales está dividido el tramo del 0 al 1?'},
    {t:'choice', q:'¿Qué número mixto es igual a 9/4?', a:'2 1/4', w:['1 5/4','4 1/9','2 3/4'], hint:'¿Cuántas veces cabe 4 en 9? ¿Cuánto sobra?', info:'9 : 4 = 2 y sobra 1 → 2 enteros y 1/4.'},
    {t:'num', q:'Expresa como número mixto.', lines:['3/2 = [1] entero y [1/2]','7/2 = [3] enteros y [1/2]'], hint:'Divide el numerador entre el denominador: el cociente son los enteros y el resto, el nuevo numerador.'},
    {t:'num', q:'Expresa como número mixto.', lines:['8/5 = [1] entero y [3/5]','11/5 = [2] enteros y [1/5]']},
    {t:'num', q:'Calcula el valor decimal.', lines:['9/4 = [2,25]','8/5 = [1,6]','11/5 = [2,2]'], info:'9/4 = 9 : 4 = 2,25 o también 2 + 1/4 = 2 + 0,25.'},
    {t:'choice', q:'Bea ha escrito 3 de las 7 notas musicales en un pentagrama. ¿Qué fracción de las notas ha escrito?', a:'3/7', w:['4/7','7/3','3/10']},
    {t:'choice', q:'Carlos ha lanzado 9 veces a canasta y ha metido 4. ¿Qué fracción de los lanzamientos ha *fallado*?', a:'5/9', w:['4/9','9/5','5/4'], info:'9 − 4 = 5 fallos de 9 lanzamientos.'},
    {t:'choice', q:'Alfonso ha tardado dos horas y media en correr una media maratón. ¿Cómo se escribe ese tiempo con un número mixto?', a:'2 1/2 horas', w:['2 1/4 horas','1 1/2 horas','5/4 horas']},
    {t:'spot', q:'Colorea 5/8 de la barra tocando sus partes.', svg:BARZ(8), count:5, hint:'La barra tiene 8 partes: toca 5.'},
    {t:'multi', q:'¿Qué fracciones son mayores que la unidad? Marca todas.', a:['9/4','6/5','13/10'], w:['3/8','7/7','2/9'], info:'7/7 es igual a 1, no mayor.'},
  ],
  exam: [
    {t:'choice', q:'¿Qué fracción de la barra está coloreada?', vis:BAR(5, 6), a:'5/6', w:['1/6','6/5','5/1']},
    {t:'choice', q:'¿Qué fracción del círculo está coloreada?', vis:PIE(3, 8), a:'3/8', w:['5/8','3/5','8/3']},
    {t:'match', q:'Une cada fracción con cómo se lee.', pairs:[['4/7','cuatro séptimos'],['2/3','dos tercios'],['9/10','nueve décimos'],['5/12','cinco doceavos']]},
    {t:'classify', q:'¿Es una fracción propia, unidad o impropia?', bins:['Propia (menor que 1)','Unidad (igual a 1)','Impropia (mayor que 1)'],
      items:[['2/5',0],['6/6',1],['9/7',2],['5/8',0],['3/3',1],['10/9',2]]},
    {t:'num', q:'Escribe el valor decimal.', lines:['1/5 = [0,2]','2/5 = [0,4]','3/2 = [1,5]']},
    {t:'num', q:'Expresa como número mixto.', lines:['5/2 = [2] enteros y [1/2]','7/3 = [2] enteros y [1/3]']},
    {t:'spot', q:'Toca en la recta el punto que corresponde a 5/8.', svg:RECTA(8, null, true), a:'5'},
    {t:'num', q:'Escribe la fracción.', lines:['Tres séptimos = [3/7]','Nueve cuartos = [9/4]','Seis sextos = [6/6]']},
    {t:'choice', q:'Marta ha leído 5 de los 12 capítulos de un libro. ¿Qué fracción del libro le queda por leer?', a:'7/12', w:['5/12','12/7','7/5']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['5/5 es una fracción unidad.', true],['9/8 es una fracción propia.', false],['El valor decimal de 1/2 es 0,5.', true],['En 2/7, el numerador es 7.', false]]},
  ]
},
{
  id: 'cantidad', num: 2, title: 'Fracción de una cantidad',
  hint: 'Divide la cantidad entre el denominador y multiplica el resultado por el numerador.',
  questions: [
    {t:'num', q:'Calcula.', lines:['2/3 de 18 = [12]','3/8 de 24 = [9]','9/10 de 100 = [90]'], info:'2/3 de 18 → 18 : 3 = 6 → 6 × 2 = 12.'},
    {t:'num', q:'Calcula mentalmente.', lines:['1/2 de 20 € = [10] €','1/4 de 20 € = [5] €','1/5 de 50 € = [10] €','1/10 de 50 € = [5] €']},
    {t:'num', q:'Calcula estas fracciones de la misma cantidad.', lines:['1/5 de 30 = [6]','2/5 de 30 = [12]','3/5 de 30 = [18]','4/5 de 30 = [24]']},
    {t:'fill', q:'Completa.', text:'Para calcular la fracción de una cantidad, dividimos la cantidad entre el [denominador] y el resultado lo multiplicamos por el [numerador].', extra:['cociente','resto']},
    {t:'tf', q:'Cuanto mayor es la fracción de una misma cantidad, mayor es el resultado.', a:true, info:'1/5 de 30 = 6, pero 4/5 de 30 = 24.'},
    {t:'num', q:'Calcula sin hacer divisiones largas: piensa en 60.', lines:['1/2 de 60 = [30]','1/3 de 60 = [20]','1/4 de 60 = [15]','1/6 de 60 = [10]']},
    {t:'num', q:'Calcula.', lines:['2/5 de 60 = [24]','3/4 de 60 = [45]','2/3 de 60 = [40]']},
    {t:'choice', q:'¿Cómo se calcula 3/4 de 20?', a:'20 : 4 × 3', w:['20 × 4 : 3','20 : 3 × 4','20 + 3 − 4'], info:'20 : 4 = 5 → 5 × 3 = 15.'},
    {t:'tf', q:'Para calcular 2/3 de 30 se divide 30 entre 2 y se multiplica por 3.', a:false, info:'Al revés: 30 : 3 = 10 → 10 × 2 = 20.'},
    {t:'num', q:'Calcula.', lines:['3/8 de 32 = [12]','2/9 de 90 = [20]','3/4 de 44 = [33]']},
    {t:'num', q:'Calcula mentalmente.', lines:['1/2 de 20 = [10]','1/3 de 33 = [11]','1/4 de 36 = [9]']},
    {t:'num', q:'¿Cuántos minutos son?', lines:['3/4 de hora = [45] min','1/3 de hora = [20] min','2/5 de hora = [24] min'], hint:'Una hora tiene 60 minutos.'},
    {t:'choice', q:'¿Qué es mayor: 1/2 de 40 o 1/3 de 60?', a:'Son iguales', w:['1/2 de 40','1/3 de 60'], info:'1/2 de 40 = 20 y 1/3 de 60 = 20.'},
    {t:'multi', q:'¿Qué operaciones dan 12? Marca todas.', a:['1/2 de 24','3/4 de 16','2/5 de 30'], w:['1/3 de 24','2/3 de 15'], info:'1/3 de 24 = 8 y 2/3 de 15 = 10.'},
    {t:'num', paper:true, q:'Darío ha usado 3/4 de un rollo de tela de 50 m para hacer uniformes. ¿Cuántos metros ha usado?', lines:['Ha usado [37,5] m.'], info:'50 : 4 = 12,5 → 12,5 × 3 = 37,5 m.'},
    {t:'num', paper:true, q:'Un ayuntamiento ha recibido 30 propuestas: 2/5 son sobre parques, 1/3 sobre limpieza y el resto sobre solidaridad. ¿Cuántas hay de cada tipo?',
      lines:['Parques: [12]','Limpieza: [10]','Solidaridad: [8]'], info:'2/5 de 30 = 12 · 1/3 de 30 = 10 · 30 − 22 = 8.'},
    {t:'num', paper:true, q:'Clara ha usado 1/4 de una jarra de leche para un bizcocho, y eso son 2,5 dL. ¿Cuál es la capacidad de la jarra?', lines:['La jarra tiene [10] dL, es decir, [1] L.'],
      hint:'Si 1/4 son 2,5 dL, la jarra entera son 4 veces más.', info:'2,5 dL × 4 = 10 dL = 1 L.'},
    {t:'num', paper:true, q:'Jaime ha visto 2/3 de un documental. Faltan 15 minutos para que acabe. ¿Cuánto dura el documental?', lines:['Dura [45] minutos.'],
      hint:'Si ha visto 2/3, falta 1/3: ese tercio son 15 minutos.', info:'15 × 3 = 45 minutos.'},
    {t:'num', paper:true, q:'Lara ha usado 2/3 de una cinta de 12 m. ¿Cuántos metros ha usado?', lines:['Ha usado [8] m.']},
    {t:'num', paper:true, q:'Leo tenía 50 € y se ha gastado 1/5. ¿Cuánto dinero le queda?', lines:['Le quedan [40] €.'], info:'1/5 de 50 = 10 € → 50 − 10 = 40 €.'},
    {t:'num', paper:true, q:'En un colegio hay 360 alumnos y 5/12 se quedan al comedor. ¿Cuántos se quedan? ¿Cuántos no?', lines:['Se quedan [150] alumnos.','No se quedan [210] alumnos.'],
      info:'360 : 12 = 30 → 30 × 5 = 150. 360 − 150 = 210.'},
    {t:'order', q:'Ordena los pasos para calcular 3/5 de 10.', steps:['Divido 10 entre el denominador: 10 : 5 = 2','Multiplico por el numerador: 2 × 3 = 6','Escribo el resultado: 3/5 de 10 = 6']},
  ],
  exam: [
    {t:'num', q:'Calcula.', lines:['3/4 de 28 = [21]','2/5 de 45 = [18]','5/6 de 36 = [30]']},
    {t:'num', q:'Calcula mentalmente.', lines:['1/2 de 70 = [35]','1/4 de 80 = [20]','1/10 de 90 = [9]']},
    {t:'num', q:'Calcula.', lines:['1/3 de 45 = [15]','2/3 de 45 = [30]']},
    {t:'choice', q:'¿Cómo se calcula 2/7 de 35?', a:'35 : 7 × 2', w:['35 : 2 × 7','35 × 7 : 2','35 − 2 + 7']},
    {t:'num', paper:true, q:'Hugo tenía 190 € ahorrados y se ha gastado 3/10. ¿Cuánto se ha gastado? ¿Cuánto le queda?', lines:['Se ha gastado [57] €.','Le quedan [133] €.'],
      info:'190 : 10 = 19 → 19 × 3 = 57 €. 190 − 57 = 133 €.'},
    {t:'num', paper:true, q:'Una cinta mide 40 m. Se usan 3/8 para un adorno. ¿Cuántos metros se usan?', lines:['Se usan [15] m.']},
    {t:'num', paper:true, q:'En una excursión hay 48 alumnos: 1/4 lleva gorra roja, 1/3 gorra azul y el resto gorra verde. ¿Cuántos llevan cada color?', lines:['Roja: [12]','Azul: [16]','Verde: [20]']},
    {t:'num', paper:true, q:'Ana ha leído 3/5 de un libro y le faltan 40 páginas. ¿Cuántas páginas tiene el libro?', lines:['Tiene [100] páginas.'], info:'Le faltan 2/5, que son 40 páginas → 1/5 son 20 → el libro tiene 100.'},
    {t:'num', q:'¿Cuántos minutos son?', lines:['1/4 de hora = [15] min','2/3 de hora = [40] min']},
    {t:'tf', q:'Si 1/5 de una cantidad es 8, la cantidad es 40.', a:true},
  ]
},
{
  id: 'equivalentes', num: 3, title: 'Fracciones equivalentes',
  hint: 'Si multiplicas o divides el numerador y el denominador por el mismo número, obtienes una fracción equivalente.',
  questions: [
    {t:'fill', q:'Completa.', text:'Las fracciones [equivalentes] representan la misma parte de la unidad. Se obtienen por [amplificación], multiplicando los dos términos por el mismo número, o por [simplificación], dividiéndolos.', extra:['suma','resta']},
    {t:'choice', q:'¿Qué fracción es equivalente a 3/4?', a:'6/8', w:['4/6','3/8','6/4'], why:{'3/8':'Solo has multiplicado el denominador. Hay que multiplicar los dos términos.'}},
    {t:'tf', q:'3/4 y 6/8 son equivalentes porque 3 × 8 = 4 × 6.', a:true, info:'Productos cruzados: 24 = 24.'},
    {t:'tflist', q:'¿Son equivalentes? Usa los productos cruzados.', rows:[['1/5 y 3/15', true],['7/9 y 2/3', false],['5/15 y 2/6', true],['9/11 y 4/5', false]],
      info:'7 × 3 = 21 y 9 × 2 = 18 · 9 × 5 = 45 y 11 × 4 = 44.'},
    {t:'num', q:'Amplifica: escribe el numerador que falta.', lines:['1/4 = {[3]|12}','3/8 = {[6]|16}','2/5 = {[10]|25}'], hint:'¿Por cuánto se ha multiplicado el denominador? Multiplica el numerador por lo mismo.'},
    {t:'num', q:'Simplifica hasta la fracción irreducible.', lines:['8/10 = [4/5]','9/12 = [3/4]','10/20 = [1/2]'], hint:'Divide numerador y denominador por el mismo número hasta que no puedas más.'},
    {t:'num', q:'Halla la fracción irreducible.', lines:['3/6 = [1/2]','8/24 = [1/3]','10/15 = [2/3]']},
    {t:'choice', q:'Sin hacer operaciones, ¿por qué 3/5 y 3/10 no pueden ser equivalentes?', a:'Tienen el mismo numerador y distinto denominador', w:['Porque 5 y 10 son números distintos','Porque 3 es impar','Sí que son equivalentes']},
    {t:'num', q:'Escribe cada fracción de forma irreducible.', lines:['El resumen ocupa 5/10 de la página = [1/2]','Han pasado 15/60 de hora = [1/4]','He servido 8/12 de la jarra = [2/3]']},
    {t:'num', paper:true, q:'Julia ha gastado 20 € de los 60 € que tenía ahorrados. ¿Qué fracción de sus ahorros ha gastado? Escríbela irreducible.', lines:['Ha gastado [1/3] de sus ahorros.'], info:'20/60 = 2/6 = 1/3.'},
    {t:'write', q:'¿Cómo se llama una fracción que ya no se puede simplificar más?', a:['irreducible','fracción irreducible','una fracción irreducible']},
    {t:'num', q:'Usa el truco del m.c.d. para simplificar en un solo paso.', lines:['m.c.d. (18, 60) = [6] → 18/60 = [3/10]','m.c.d. (12, 30) = [6] → 12/30 = [2/5]'],
      hint:'Busca el mayor número que divide a los dos y divide entre él.'},
    {t:'num', q:'Usa el truco del m.c.d. para simplificar en un solo paso.', lines:['m.c.d. (44, 66) = [22] → 44/66 = [2/3]','m.c.d. (20, 80) = [20] → 20/80 = [1/4]']},
    {t:'multi', q:'Marca todas las fracciones equivalentes a 2/3.', a:['4/6','6/9','10/15'], w:['3/2','2/6','4/9']},
    {t:'classify', q:'¿A qué fracción equivale cada una?', bins:['Equivale a 1/2','Equivale a 3/4'], items:[['2/4',0],['5/10',0],['6/12',0],['6/8',1],['9/12',1],['15/20',1]], hint:'Simplifica cada fracción.'},
    {t:'match', q:'Une cada fracción con su fracción irreducible.', pairs:[['4/12','1/3'],['10/25','2/5'],['14/16','7/8'],['15/18','5/6']]},
    {t:'spot', q:'Esta barra tiene 12 partes. Colorea 3/4 de la barra tocando sus partes.', svg:BARZ(12), count:9, hint:'3/4 = {?|12}: amplifica multiplicando por 3.', info:'3/4 = 9/12: hay que colorear 9 partes.'},
    {t:'spot', q:'Colorea 1/2 del círculo tocando sus partes.', svg:PIEZ(8), count:4, info:'1/2 = 4/8.'},
    {t:'choice', q:'¿Cuál de estas fracciones es irreducible?', a:'7/9', w:['6/9','4/10','14/21'], why:{'6/9':'Se puede dividir entre 3.', '4/10':'Se puede dividir entre 2.', '14/21':'Se puede dividir entre 7.'}},
    {t:'tf', q:'Para obtener una fracción equivalente se puede sumar el mismo número al numerador y al denominador.', a:false, info:'Hay que multiplicar o dividir: 1/2 y 2/3 no son equivalentes.'},
    {t:'num', q:'Completa para que sean equivalentes.', lines:['4/6 = {[8]|12}','{[1]|5} = 7/35','2/3 = {8|[12]}']},
    {t:'choice', q:'¿Cuál NO es equivalente a las demás?', a:'3/6', w:['1/10','3/30','12/120'], info:'1/10 = 3/30 = 12/120, pero 3/6 = 1/2.'},
  ],
  exam: [
    {t:'choice', q:'¿Qué fracción es equivalente a 2/5?', a:'4/10', w:['5/2','2/10','4/5']},
    {t:'tflist', q:'¿Son equivalentes?', rows:[['2/3 y 8/12', true],['3/4 y 4/3', false],['5/6 y 10/12', true],['1/3 y 3/6', false]]},
    {t:'num', q:'Amplifica: escribe el numerador que falta.', lines:['2/3 = {[8]|12}','5/6 = {[15]|18}','3/7 = {[9]|21}']},
    {t:'num', q:'Simplifica hasta la fracción irreducible.', lines:['6/9 = [2/3]','12/16 = [3/4]','14/21 = [2/3]']},
    {t:'num', q:'Usa el truco del m.c.d. para simplificar en un solo paso.', lines:['m.c.d. (24, 36) = [12] → 24/36 = [2/3]']},
    {t:'num', paper:true, q:'De los 40 cromos de Pablo, 16 son de futbolistas. ¿Qué fracción son de futbolistas? Escríbela irreducible.', lines:['Son de futbolistas [2/5].']},
    {t:'multi', q:'Marca todas las fracciones equivalentes a 3/5.', a:['6/10','9/15','12/20'], w:['5/3','3/10','6/15']},
    {t:'spot', q:'Colorea 2/5 de la barra tocando sus partes.', svg:BARZ(10), count:4},
    {t:'choice', q:'¿Cuál de estas fracciones es irreducible?', a:'5/8', w:['6/8','9/12','10/15']},
    {t:'match', q:'Une cada fracción con su fracción irreducible.', pairs:[['6/18','1/3'],['8/10','4/5'],['9/12','3/4'],['10/16','5/8']]},
  ]
},
{
  id: 'comparar', num: 4, title: 'Comparo fracciones',
  hint: 'Mismo denominador: es mayor la de mayor numerador. Mismo numerador: es mayor la de menor denominador. Si no, usa los productos cruzados.',
  questions: [
    {t:'choice', q:'¿Qué signo va entre 4/5 y 2/5?', a:'>', w:['<','='], info:'Mismo denominador: es mayor la que tiene mayor numerador.'},
    {t:'choice', q:'¿Qué signo va entre 3/5 y 3/10?', a:'>', w:['<','='], hint:'¿Qué trozo es más grande, un quinto o un décimo?', info:'Mismo numerador: es mayor la que tiene menor denominador.'},
    {t:'order', q:'Ordena de mayor a menor.', steps:['7/8','5/8','4/8','2/8'], h:true},
    {t:'order', q:'Ordena de menor a mayor.', steps:['1/8','1/5','1/4','1/3'], h:true, hint:'Tienen el mismo numerador: cuanto mayor es el denominador, más pequeña es la fracción.'},
    {t:'fill', q:'Completa.', text:'Si dos fracciones tienen el mismo denominador, es mayor la que tiene [mayor] numerador. Si tienen el mismo numerador, es mayor la que tiene [menor] denominador.', extra:['igual']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['1/6 < 3/6', true],['5/8 < 2/8', false],['3/5 > 1/5', true],['7/10 > 9/10', false]]},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['2/5 > 2/7', true],['5/12 < 5/10', true],['6/8 > 6/7', false],['4/5 > 4/9', true]]},
    {t:'choice', q:'Compara 3/8 y 2/5 con los productos cruzados.', a:'3/8 < 2/5', w:['3/8 > 2/5','3/8 = 2/5'], info:'3 × 5 = 15 y 8 × 2 = 16. Como 15 < 16, 3/8 < 2/5.'},
    {t:'choice', q:'Compara 4/7 y 7/10.', a:'4/7 < 7/10', w:['4/7 > 7/10','4/7 = 7/10'], info:'4 × 10 = 40 y 7 × 7 = 49.'},
    {t:'choice', q:'Compara 1/4 y 2/6.', a:'1/4 < 2/6', w:['1/4 > 2/6','1/4 = 2/6'], info:'1 × 6 = 6 y 4 × 2 = 8.'},
    {t:'order', q:'Ordena de menor a mayor. Puedes pasarlas a decimal.', steps:['2/5','1/2','4/5'], h:true, info:'0,4 < 0,5 < 0,8.'},
    {t:'order', q:'Ordena de menor a mayor. Puedes pasarlas a decimal.', steps:['3/5','5/8','3/4'], h:true, info:'0,6 < 0,625 < 0,75.'},
    {t:'order', q:'Ordena de menor a mayor.', steps:['2/10','1/4','6/5'], h:true, info:'0,2 < 0,25 < 1,2.'},
    {t:'choice', q:'¿Qué fracción es mayor: 5/6 o 4/5?', a:'5/6', w:['4/5','Son iguales'], info:'Productos cruzados: 5 × 5 = 25 y 6 × 4 = 24.'},
    {t:'choice', q:'Sergio cubre 1/6 de un pastel con frambuesas y 2/8 con moras. ¿Qué cubre más pastel?', a:'Las moras', w:['Las frambuesas','Lo mismo'],
      info:'2/8 = 1/4, y 1/4 > 1/6.'},
    {t:'choice', q:'Miriam se come 2/8 de su pizza y Ana, 2/6 de otra igual. ¿Quién come más?', a:'Ana', w:['Miriam','Las dos igual'], info:'Mismo numerador: 2/6 > 2/8.'},
    {t:'num', q:'Reduce a común denominador usando el m.c.m.', lines:['m.c.m. (4, 5) = [20]','1/4 = {[5]|20}','3/5 = {[12]|20}'], info:'Como 5/20 < 12/20, 1/4 < 3/5.'},
    {t:'num', q:'Reduce a común denominador.', lines:['m.c.m. (6, 4) = [12]','5/6 = {[10]|12}','3/4 = {[9]|12}'], info:'Como 10/12 > 9/12, 5/6 > 3/4.'},
    {t:'choice', q:'¿Cuál es el menor denominador común de 7/15 y 9/10?', a:'30', w:['150','5','25'], why:{'150':'150 sirve, pero no es el menor: el m.c.m. de 15 y 10 es 30.'}},
    {t:'choice', q:'Compara 7/15 y 9/10.', a:'7/15 < 9/10', w:['7/15 > 9/10','7/15 = 9/10'], info:'7/15 = 14/30 y 9/10 = 27/30.'},
    {t:'choice', q:'¿Es 1/4 mayor o menor que 3/5?', a:'Menor', w:['Mayor','Igual'], info:'1/4 = 0,25 y 3/5 = 0,6.'},
    {t:'multi', q:'¿Qué fracciones son mayores que 1/2? Marca todas.', a:['3/5','5/8','4/7'], w:['2/5','3/8','5/10'],
      hint:'Una fracción es mayor que 1/2 si el numerador es mayor que la mitad del denominador.', info:'5/10 es igual a 1/2, no mayor.'},
  ],
  exam: [
    {t:'choice', q:'¿Qué signo va entre 5/9 y 7/9?', a:'<', w:['>','=']},
    {t:'choice', q:'¿Qué signo va entre 4/7 y 4/9?', a:'>', w:['<','=']},
    {t:'order', q:'Ordena de mayor a menor.', steps:['9/10','7/10','3/10','1/10'], h:true},
    {t:'order', q:'Ordena de menor a mayor.', steps:['1/9','1/6','1/3','1/2'], h:true},
    {t:'choice', q:'Compara 2/3 y 5/8 con los productos cruzados.', a:'2/3 > 5/8', w:['2/3 < 5/8','2/3 = 5/8'], info:'2 × 8 = 16 y 3 × 5 = 15.'},
    {t:'choice', q:'Compara 3/4 y 7/9.', a:'3/4 < 7/9', w:['3/4 > 7/9','3/4 = 7/9'], info:'3 × 9 = 27 y 4 × 7 = 28.'},
    {t:'num', q:'Reduce a común denominador usando el m.c.m.', lines:['m.c.m. (6, 8) = [24]','5/6 = {[20]|24}','7/8 = {[21]|24}']},
    {t:'order', q:'Ordena de menor a mayor.', steps:['1/4','2/5','1/2','3/4'], h:true, info:'0,25 < 0,4 < 0,5 < 0,75.'},
    {t:'choice', q:'Pedro ha pintado 3/5 de una pared y Luis, 2/3 de otra igual. ¿Quién ha pintado más?', a:'Luis', w:['Pedro','Los dos igual'], info:'3/5 = 9/15 y 2/3 = 10/15.'},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['3/7 < 5/7', true],['2/9 > 2/5', false],['1/2 = 4/8', true],['5/6 < 4/5', false]]},
  ]
},
{
  id: 'sumar', num: 5, title: 'Sumo y resto fracciones',
  hint: 'Con el mismo denominador, suma o resta los numeradores. Con distinto denominador, reduce primero a común denominador.',
  questions: [
    {t:'num', q:'Calcula.', lines:['3/8 + 4/8 = [7/8]','1 − 1/8 = [7/8]'], hint:'1 = 8/8.'},
    {t:'num', q:'Suma (mismo denominador).', lines:['2/4 + 1/4 = [3/4]','7/9 + 2/9 = [9/9|1]','3/7 + 3/7 = [6/7]'], hint:'Se suman los numeradores y se deja el mismo denominador.'},
    {t:'num', q:'Resta (mismo denominador).', lines:['10/12 − 5/12 = [5/12]','6/8 − 1/8 = [5/8]','12/15 − 7/15 = [5/15|1/3]']},
    {t:'num', q:'Calcula con una resta.', lines:['1 − 1/5 = [4/5]','1 − 2/6 = [4/6|2/3]','1 − 3/10 = [7/10]'], hint:'Escribe el 1 como una fracción con el mismo denominador: 5/5, 6/6…'},
    {t:'num', paper:true, q:'Suma (distinto denominador).', lines:['1/2 + 2/3 = [7/6]','8/15 + 2/5 = [14/15]'], hint:'Reduce primero a común denominador.', info:'1/2 + 2/3 = 3/6 + 4/6 = 7/6.'},
    {t:'num', paper:true, q:'Resta (distinto denominador).', lines:['5/7 − 2/5 = [11/35]','7/12 − 2/6 = [3/12|1/4]'], info:'5/7 − 2/5 = 25/35 − 14/35 = 11/35.'},
    {t:'num', paper:true, q:'Suma.', lines:['3/8 + 2/6 = [17/24]'], hint:'El m.c.m. de 8 y 6 es 24.', info:'9/24 + 8/24 = 17/24.'},
    {t:'num', q:'Suma un número y una fracción.', lines:['2 + 1/5 = [11/5]','2 + 3/6 = [15/6|5/2]'], hint:'Escribe el número como fracción: 2 = 10/5.'},
    {t:'num', paper:true, q:'Calcula.', lines:['1/4 + 5 = [21/4]','4 − 1/6 = [23/6]','10/4 − 2 = [2/4|1/2]']},
    {t:'choice', q:'¿Cuánto es 2/5 + 1/3?', a:'11/15', w:['3/8','3/15','2/15'],
      why:{'3/8':'No se suman los denominadores. Reduce primero a común denominador: 6/15 + 5/15.', '3/15':'Al pasar a quinceavos cambian también los numeradores.', '2/15':'Eso es la multiplicación.'}},
    {t:'tf', q:'Para sumar fracciones con distinto denominador se suman los numeradores y los denominadores.', a:false, info:'Primero se reduce a común denominador y después se suman solo los numeradores.'},
    {t:'order', q:'Ordena los pasos para sumar 3/8 + 2/6.', steps:['Calculo el m.c.m. de 8 y 6: 24','Paso a fracciones equivalentes: 9/24 + 8/24','Sumo los numeradores: 17/24','Compruebo si se puede simplificar']},
    {t:'num', paper:true, q:'Resuelve.', lines:['2/5 + 3/4 − 1/4 = [18/20|9/10]'], info:'8/20 + 15/20 − 5/20 = 18/20 = 9/10.'},
    {t:'num', paper:true, q:'Resuelve. Primero el paréntesis.', lines:['2/3 − (5/6 − 1/2) = [2/6|1/3]'], info:'5/6 − 3/6 = 2/6 → 4/6 − 2/6 = 2/6 = 1/3.'},
    {t:'num', paper:true, q:'Resuelve. Primero el paréntesis.', lines:['2 − (1/3 + 3/4) = [11/12]'], info:'4/12 + 9/12 = 13/12 → 24/12 − 13/12 = 11/12.'},
    {t:'num', paper:true, q:'Ayer Cayetana leyó 2/5 de los capítulos de su libro y hoy, 1/4. ¿Qué fracción del libro ha leído?', lines:['Ha leído [13/20] del libro.'], info:'8/20 + 5/20 = 13/20.'},
    {t:'num', paper:true, q:'Un depósito está lleno en sus 8/10. Ramón gasta 1/3 del depósito. ¿Qué fracción del depósito queda llena?', lines:['Queda llena [14/30|7/15].'],
      info:'24/30 − 10/30 = 14/30 = 7/15.'},
    {t:'num', paper:true, q:'En la cartelera, 3/4 de las películas son de animación y 1/6 son románticas. El resto son de terror. ¿Qué fracción son de terror?', lines:['Son de terror [1/12].'],
      info:'9/12 + 2/12 = 11/12 → 12/12 − 11/12 = 1/12.'},
    {t:'num', paper:true, q:'Paloma usa 1/5 de sus ahorros en una camiseta y 2/5 en unos vaqueros. ¿Qué fracción le queda?', lines:['Le queda [2/5].']},
    {t:'num', paper:true, q:'En una bandeja, 1/2 de los pasteles son de chocolate, 1/4 de crema y el resto de nata. ¿Qué fracción son de nata?', lines:['Son de nata [1/4].']},
    {t:'match', q:'Une cada operación con su resultado.', pairs:[['1/5 + 2/5','3/5'],['3/4 − 1/4','1/2'],['1/2 + 1/4','3/4'],['1 − 1/3','2/3']], hint:'Simplifica los resultados.'},
    {t:'classify', q:'¿El resultado es menor o mayor que 1?', bins:['Menor que 1','Mayor que 1'], items:[['1/2 + 1/3',0],['3/4 + 1/2',1],['5/6 + 1/3',1],['7/8 − 1/2',0],['2/5 + 2/5',0],['4/7 + 4/7',1]],
      hint:'Haz cada operación en un papel.'},
    {t:'num', paper:true, q:'Calcula.', lines:['3/8 + 1/8 = [4/8|1/2]','9/12 − 5/12 = [4/12|1/3]','3/10 + 1/3 = [19/30]']},
  ],
  exam: [
    {t:'num', q:'Calcula.', lines:['2/9 + 5/9 = [7/9]','11/12 − 4/12 = [7/12]']},
    {t:'num', q:'Calcula con una resta.', lines:['1 − 3/8 = [5/8]','1 − 4/9 = [5/9]']},
    {t:'num', paper:true, q:'Calcula.', lines:['1/3 + 1/4 = [7/12]','5/6 − 1/4 = [7/12]']},
    {t:'num', paper:true, q:'Suma.', lines:['3/5 + 1/2 = [11/10]']},
    {t:'num', q:'Calcula.', lines:['3 + 2/5 = [17/5]','2 − 3/4 = [5/4]']},
    {t:'num', paper:true, q:'Resuelve.', lines:['1/2 + 1/3 − 1/6 = [4/6|2/3]']},
    {t:'num', paper:true, q:'Resuelve. Primero el paréntesis.', lines:['1 − (1/4 + 1/2) = [1/4]']},
    {t:'num', paper:true, q:'Lola gasta 1/3 de su paga en el cine y 1/6 en golosinas. ¿Qué fracción ha gastado? ¿Qué fracción le queda?', lines:['Ha gastado [3/6|1/2].','Le queda [3/6|1/2].']},
    {t:'num', paper:true, q:'En una clase, 2/5 de los alumnos van al cole andando y 1/3 en autobús. El resto va en coche. ¿Qué fracción va en coche?', lines:['Va en coche [4/15].'],
      info:'6/15 + 5/15 = 11/15 → 15/15 − 11/15 = 4/15.'},
    {t:'choice', q:'¿Cuánto es 3/4 − 1/2?', a:'1/4', w:['2/2','1/2','2/4 + 1'], why:{'2/2':'No se restan los denominadores: 3/4 − 2/4 = 1/4.'}},
  ]
},
{
  id: 'multiplicar', num: 6, title: 'Multiplico fracciones',
  hint: 'Numerador por numerador y denominador por denominador. Para un número por una fracción, el número multiplica solo al numerador.',
  questions: [
    {t:'fill', q:'Completa.', text:'El producto de fracciones es otra fracción que tiene como numerador el producto de los [numeradores] y como denominador el producto de los [denominadores].', extra:['sumas','restos']},
    {t:'num', q:'Multiplica y simplifica el resultado.', lines:['2/5 × 3/4 = [6/20] = [3/10]','5/8 × 2/3 = [10/24] = [5/12]']},
    {t:'num', paper:true, q:'Multiplica y simplifica el resultado.', lines:['3/10 × 4/6 × 2/3 = [24/180] = [2/15]']},
    {t:'num', q:'Multiplica un número por una fracción.', lines:['5 × 2/7 = [10/7]','1/9 × 8 = [8/9]'], hint:'Multiplica el número por el numerador. El denominador no cambia.'},
    {t:'num', paper:true, q:'Calcula y simplifica.', lines:['2/9 × 6 × 1/2 = [12/18|2/3]','4 × 2/12 × 6/8 = [48/96|1/2]']},
    {t:'num', q:'Multiplica y simplifica.', lines:['1/4 × 2/3 = [2/12|1/6]','2/5 × 3/7 = [6/35]','3/10 × 1/6 = [3/60|1/20]','4/9 × 3/5 = [12/45|4/15]']},
    {t:'num', q:'Multiplica y simplifica.', lines:['6 × 1/3 = [6/3|2]','1/5 × 10 = [10/5|2]']},
    {t:'choice', q:'En un colegio, 3/5 de los alumnos hablan inglés y, de ellos, 1/4 habla también alemán. ¿Qué fracción de los alumnos habla inglés y alemán?', a:'3/20', w:['4/9','3/4','1/20'],
      info:'1/4 de 3/5 = 1/4 × 3/5 = 3/20.'},
    {t:'num', paper:true, q:'La mitad de mis amigos tiene perro y, de ellos, 2/5 tienen también peces. ¿Qué fracción de mis amigos tiene perro y peces?', lines:['Tienen perro y peces [2/10|1/5].'],
      info:'2/5 de 1/2 = 2/5 × 1/2 = 2/10 = 1/5.'},
    {t:'num', paper:true, q:'Un sexto de mi familia es pelirroja y, de ellos, un tercio tiene el pelo rizado. ¿Qué fracción de mi familia es pelirroja con el pelo rizado?', lines:['Es [1/18] de mi familia.']},
    {t:'num', paper:true, q:'Maribel ha usado 4 botes de tomate de 1/4 de kilo cada uno. ¿Cuánto tomate ha usado?', lines:['Ha usado [4/4|1] kg.'], info:'4 × 1/4 = 4/4 = 1 kg.'},
    {t:'choice', q:'¿Cómo se multiplica un número por una fracción?', a:'Se multiplica el número por el numerador y se deja el mismo denominador',
      w:['Se multiplica el número por el numerador y por el denominador','Se suma el número al numerador','Se divide el número entre el denominador']},
    {t:'tf', q:'3 × 2/5 es lo mismo que 2/5 + 2/5 + 2/5.', a:true, info:'Las dos cosas dan 6/5.'},
    {t:'tf', q:'1/4 de 1/2 es lo mismo que 1/4 × 1/2.', a:true, info:'1/4 × 1/2 = 1/8.'},
    {t:'num', paper:true, q:'Pedro se ha comido 1/4 de la mitad de un bizcocho. ¿Qué fracción del bizcocho se ha comido?', lines:['Se ha comido [1/8].']},
    {t:'num', paper:true, q:'De la mitad de un pastel, un tercio estaba adornado con fruta. ¿Qué fracción del pastel tenía fruta?', lines:['Tenía fruta [1/6] del pastel.']},
    {t:'match', q:'Une cada operación con su resultado.', pairs:[['2/3 × 1/2','1/3'],['3/4 × 4/3','1'],['1/2 × 1/2','1/4'],['2 × 3/8','3/4']], hint:'Simplifica los resultados.'},
    {t:'choice', q:'¿Cuánto es 3/5 × 10?', a:'6', w:['3/50','30/50','13/5'], why:{'3/50':'El 10 multiplica al numerador, no al denominador.'}, info:'3 × 10 = 30 → 30/5 = 6.'},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['2/3 × 3/2 = 1', true],['1/2 × 1/3 = 2/5', false],['4 × 1/4 = 1', true],['2/5 × 2 = 4/10', false]], info:'1/2 × 1/3 = 1/6 y 2/5 × 2 = 4/5.'},
    {t:'num', paper:true, q:'3/5 de mis camisetas son blancas y 2/3 de esas tienen rayas. ¿Qué fracción de mis camisetas son blancas con rayas?', lines:['Son [6/15|2/5].']},
    {t:'choice', q:'Al multiplicar dos fracciones propias, el resultado es…', a:'menor que cada una de ellas', w:['mayor que las dos','siempre 1','igual a su suma'], info:'Por ejemplo: 1/2 × 1/2 = 1/4.'},
    {t:'num', q:'Resuelve y simplifica.', lines:['1/8 × 4/5 = [4/40|1/10]','2/7 × 3/6 = [6/42|1/7]','4 × 5/9 = [20/9]']},
  ],
  exam: [
    {t:'num', q:'Multiplica y simplifica el resultado.', lines:['3/4 × 2/5 = [6/20] = [3/10]']},
    {t:'num', q:'Multiplica y simplifica el resultado.', lines:['2/3 × 3/7 = [6/21] = [2/7]']},
    {t:'num', q:'Multiplica.', lines:['4 × 2/9 = [8/9]','3/10 × 5 = [15/10|3/2]']},
    {t:'num', paper:true, q:'Multiplica y simplifica.', lines:['1/2 × 2/3 × 3/4 = [6/24|1/4]']},
    {t:'choice', paper:true, q:'En un club, 2/3 de los socios juegan al tenis y, de ellos, 1/4 juega también al pádel. ¿Qué fracción de los socios juega a los dos?', a:'1/6', w:['3/7','2/7','1/12'],
      info:'1/4 × 2/3 = 2/12 = 1/6.'},
    {t:'num', paper:true, q:'Un bote de pintura tiene 3/4 de litro. ¿Cuántos litros hay en 6 botes?', lines:['Hay [18/4|9/2|4,5] litros.']},
    {t:'tf', q:'2/5 de 1/3 es lo mismo que 2/5 × 1/3.', a:true},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['3/4 × 4 = 3', true],['1/3 × 1/3 = 2/3', false],['5/6 × 6/5 = 1', true],['2 × 2/7 = 4/14', false]]},
    {t:'num', paper:true, q:'Laura se come 1/3 de la mitad de una pizza. ¿Qué fracción de la pizza se come?', lines:['Se come [1/6].']},
    {t:'choice', q:'¿Cuánto es 2/3 × 6?', a:'4', w:['12/18','2/18','8/3']},
  ]
},
{
  id: 'dividir', num: 7, title: 'Divido fracciones',
  hint: 'Multiplica en cruz: numerador de la 1.ª × denominador de la 2.ª (arriba) y denominador de la 1.ª × numerador de la 2.ª (abajo).',
  questions: [
    {t:'fill', q:'Completa.', text:'El cociente de dos fracciones se obtiene multiplicando sus términos en [cruz]. Dividir entre una fracción es lo mismo que multiplicar por su fracción [inversa].', extra:['línea','igual']},
    {t:'num', q:'¿Cuántas veces cabe? Divide.', lines:['1/2 : 1/4 = [2|4/2]','3/6 : 1/12 = [6|36/6]','2/3 : 1/9 = [6|18/3]','4/8 : 1/6 = [3|24/8]'],
      info:'1/2 : 1/4 = (1 × 4)/(2 × 1) = 4/2 = 2: 1/4 cabe 2 veces en 1/2.'},
    {t:'num', q:'Divide y simplifica.', lines:['5/2 : 1/4 = [20/2] = [10]','9/10 : 4/5 = [45/40] = [9/8]']},
    {t:'num', paper:true, q:'Divide y simplifica.', lines:['6/11 : 5/10 = [60/55] = [12/11]','8/12 : 2/6 = [48/24] = [2]']},
    {t:'num', q:'Divide un número entre una fracción.', lines:['4 : 1/2 = [8]','5 : 1/3 = [15]','2 : 1/4 = [8]','3 : 1/5 = [15]'], hint:'¿Cuántos medios hay en 4 enteros?'},
    {t:'num', q:'Calcula.', lines:['5 : 1/2 = [10]','1/4 : 2 = [1/8]','4 : 1/3 = [12]','3/4 : 6 = [3/24|1/8]'], hint:'Escribe el número entero como fracción: 2 = 2/1.'},
    {t:'num', q:'Convierte la división en una multiplicación por la inversa.', lines:['7/5 : 2/3 = 7/5 × [3/2] = [21/10]','11/3 : 1/7 = 11/3 × [7|7/1] = [77/3]']},
    {t:'num', paper:true, q:'Divide y simplifica.', lines:['15/4 : 2/3 = [45/8]','12/8 : 3/4 = [48/24] = [2]']},
    {t:'choice', q:'Una fracción es inversa de otra cuando su producto es…', a:'la unidad (1)', w:['cero','el doble','la mitad'], info:'2/3 × 3/2 = 6/6 = 1.'},
    {t:'match', q:'Une cada número con su inverso.', pairs:[['2/3','3/2'],['5/7','7/5'],['1/4','4'],['6','1/6']]},
    {t:'num', paper:true, q:'Olivia tiene 2/3 de metro de tela y cada estrella necesita 1/6 de metro. ¿Cuántas estrellas puede hacer?', lines:['Puede hacer [4] estrellas.'], info:'2/3 : 1/6 = 12/3 = 4.'},
    {t:'num', paper:true, q:'Nacho reparte 3 L de leche en vasos de 1/5 de litro. ¿Cuántos vasos llena?', lines:['Llena [15] vasos.'], info:'3 : 1/5 = 15.'},
    {t:'num', paper:true, q:'Luis divide un queso de 2 kilos y medio en porciones de 1/4 de kilo. ¿Cuántas porciones salen?', lines:['Salen [10] porciones.'], hint:'2 kilos y medio = 5/2 kg.', info:'5/2 : 1/4 = 20/2 = 10.'},
    {t:'num', paper:true, q:'¿Cuántos paquetes de 1/8 de kilo se pueden hacer con medio kilo de almendras?', lines:['Se pueden hacer [4] paquetes.'], info:'1/2 : 1/8 = 8/2 = 4.'},
    {t:'choice', q:'¿Cuántas veces cabe 1/4 en 1/2?', a:'2', w:['4','1/8','8'], info:'1/2 : 1/4 = 4/2 = 2.'},
    {t:'num', paper:true, q:'Resuelve. Primero el paréntesis.', lines:['1/5 : (4/6 − 3/5) = [3]'], info:'4/6 − 3/5 = 20/30 − 18/30 = 2/30 → 1/5 : 2/30 = 30/10 = 3.'},
    {t:'num', paper:true, q:'Resuelve de izquierda a derecha.', lines:['2 × 1/7 : 1/3 = [6/7]'], info:'2 × 1/7 = 2/7 → 2/7 : 1/3 = 6/7.'},
    {t:'order', q:'Ordena cómo se resuelve una expresión con varias operaciones.', steps:['Las operaciones de dentro del paréntesis','Las multiplicaciones y divisiones, de izquierda a derecha','Las sumas y restas, de izquierda a derecha']},
    {t:'tf', q:'Dividir entre 1/2 es lo mismo que multiplicar por 2.', a:true, info:'Por ejemplo: 3 : 1/2 = 6 = 3 × 2.'},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['1/2 : 1/4 = 2', true],['3 : 1/3 = 1', false],['2/5 : 2/5 = 1', true],['4 : 1/2 = 2', false]], info:'3 : 1/3 = 9 y 4 : 1/2 = 8.'},
    {t:'num', paper:true, q:'Resuelve las operaciones combinadas.', lines:['1/6 : (1/2 + 3/5) = [10/66|5/33]','(7/10 − 1/5) : 2 = [5/20|1/4]']},
    {t:'choice', q:'¿Cuánto es 3/4 : 2/5?', a:'15/8', w:['6/20','8/15','3/10'], why:{'6/20':'Eso es la multiplicación. Para dividir, multiplica en cruz: 3 × 5 y 4 × 2.', '8/15':'Has invertido el resultado.'}},
    {t:'num', q:'Divide.', lines:['5/8 : 1/10 = [50/8|25/4]','3/4 : 1/6 = [18/4|9/2]','3 : 2/9 = [27/2]']},
  ],
  exam: [
    {t:'num', q:'Divide.', lines:['3/4 : 1/8 = [24/4|6]','2/5 : 1/10 = [20/5|4]']},
    {t:'num', q:'Divide y simplifica.', lines:['4/7 : 2/3 = [12/14|6/7]']},
    {t:'num', q:'Calcula.', lines:['6 : 1/2 = [12]','3 : 1/4 = [12]','1/3 : 2 = [1/6]']},
    {t:'num', q:'Divide y simplifica.', lines:['5/6 : 5/3 = [15/30|1/2]']},
    {t:'match', q:'Une cada número con su inverso.', pairs:[['3/8','8/3'],['4/9','9/4'],['1/6','6'],['5','1/5']]},
    {t:'num', paper:true, q:'¿Cuántas botellas de 1/2 litro se llenan con 4 L de zumo?', lines:['Se llenan [8] botellas.']},
    {t:'num', paper:true, q:'Una cuerda de 3/4 de metro se corta en trozos de 1/8 de metro. ¿Cuántos trozos salen?', lines:['Salen [6] trozos.']},
    {t:'choice', q:'¿Cuántas veces cabe 1/3 en 2?', a:'6', w:['2/3','3','5']},
    {t:'tf', q:'Para dividir fracciones se multiplican los numeradores entre sí y los denominadores entre sí.', a:false, info:'Eso es multiplicar. Para dividir se multiplica en cruz.'},
    {t:'num', paper:true, q:'Resuelve. Primero el paréntesis.', lines:['(1/2 + 1/4) : 1/8 = [6]'], info:'3/4 : 1/8 = 24/4 = 6.'},
  ]
},
{
  id: 'problemas', num: 8, title: 'Lo resuelvo sin problema: preguntas intermedias y patrones', peso: 0.4,
  hint: 'Antes de responder a la pregunta del problema, piensa qué dato te falta y calcúlalo primero.',
  questions: [
    {t:'num', paper:true, q:'Carolina tiene 30 m de cinta. Usa 1/3 para adornar regalos y el resto lo corta en trozos de medio metro. ¿Cuántos metros le quedan? ¿Cuántos trozos hace?',
      lines:['Le quedan [20] m.','Hace [40] trozos.'], info:'Le quedan 2/3 de 30 = 20 m → 20 : 1/2 = 40 trozos.'},
    {t:'choice', q:'En el problema de Carolina, ¿qué pregunta intermedia hay que resolver primero?', a:'¿Cuántos metros de cinta le quedan después de adornar los regalos?',
      w:['¿De qué color es la cinta?','¿Cuántos regalos tiene?','¿Cuánto cuesta la cinta?']},
    {t:'num', paper:true, q:'En una tienda hay 60 sombreros: 2/5 son negros, 1/4 de flores y el resto de paja. ¿Qué fracción son de paja? ¿Cuántos sombreros de paja hay?',
      lines:['Fracción de paja: [7/20]','Sombreros de paja: [21]'], info:'1 − (8/20 + 5/20) = 7/20 → 7/20 de 60 = 21.'},
    {t:'num', paper:true, q:'Tomás recorre 160 km en bici en tres etapas. En la primera hace 3/8 del total y en la segunda, 1/4. ¿Qué fracción hace en la tercera? ¿Cuántos kilómetros?',
      lines:['Fracción de la tercera: [3/8]','Kilómetros: [60]'], info:'1 − (3/8 + 2/8) = 3/8 → 3/8 de 160 = 60 km.'},
    {t:'order', q:'Ordena los pasos para resolver un problema.', steps:['Comprendo el problema','Organizo los datos (por ejemplo, con un dibujo)','Resuelvo el problema','Compruebo si la solución tiene sentido']},
    {t:'num', paper:true, q:'Un granjero tiene 48 gallinas. Vende 1/4 y, de las que le quedan, 1/3 son blancas. ¿Cuántas le quedan? ¿Cuántas de ellas son blancas?',
      lines:['Le quedan [36] gallinas.','Son blancas [12].']},
    {t:'num', q:'1/7 = 0,142857142857… Las fracciones con denominador 7 usan las mismas cifras. Completa.', lines:['2/7 = 0,[285714]…','3/7 = 0,[428571]…'],
      hint:'Busca el orden: empiezan por la cifra que corresponde y siguen la rueda 1-4-2-8-5-7.'},
    {t:'choice', q:'¿Qué tienen de especial 1/7, 2/7, 3/7… al pasarlas a número decimal?', a:'Su parte decimal repite las cifras 1, 4, 2, 8, 5 y 7 en distinto orden',
      w:['Todas dan un número entero','Todas tienen una sola cifra decimal','Todas valen 0,7']},
    {t:'num', paper:true, q:'¿Qué fracción de folio es 1/4 de la mitad de un folio?', lines:['Es [1/8] de folio.'], info:'1/4 × 1/2 = 1/8.'},
    {t:'tf', q:'En una botella quedan 2/10 de agua. Pedro dice que eso es lo mismo que 1/5. ¿Tiene razón?', a:true, info:'2/10 y 1/5 son fracciones equivalentes.'},
  ],
  exam: [
    {t:'num', paper:true, q:'Marta tiene 24 €. Gasta 1/3 en un libro y, del dinero que le queda, la mitad en un regalo. ¿Cuánto le queda después del libro? ¿Y al final?',
      lines:['Después del libro: [16] €','Al final: [8] €']},
    {t:'num', paper:true, q:'En una biblioteca hay 80 libros: 1/4 son de aventuras, 2/5 de misterio y el resto de poesía. ¿Qué fracción son de poesía? ¿Cuántos libros?',
      lines:['Fracción de poesía: [7/20]','Libros de poesía: [28]']},
    {t:'choice', q:'Un rollo tiene 40 m. Se usan 3/8 para lazos y el resto se corta en trozos de 1/4 de metro. ¿Qué hay que averiguar primero para saber cuántos trozos salen?',
      a:'¿Cuántos metros quedan después de hacer los lazos?', w:['¿Cuántos lazos hay?','¿De qué color es el rollo?','¿Cuánto cuesta cada trozo?']},
    {t:'num', q:'Completa usando las cifras de 1/7 = 0,142857…', lines:['4/7 = 0,[571428]…','5/7 = 0,[714285]…']},
    {t:'num', paper:true, q:'Un ciclista recorre 120 km en tres etapas. En la primera hace 1/4 y en la segunda, 1/3. ¿Qué fracción hace en la tercera? ¿Cuántos kilómetros?',
      lines:['Fracción de la tercera: [5/12]','Kilómetros: [50]']},
  ]
},
];

/* Ficha de clase (como «¿Qué he aprendido?»): preguntas fijas, con nota. sec = apartado */
const FICHAS_DATA = [
  [
    {sec:'cantidad', t:'num', q:'Calcula.', lines:['1/4 de 1 000 g = [250] g','4/5 de 50 € = [40] €','1/2 de 25 m = [12,5] m','2/3 de 750 mL = [500] mL']},
    {sec:'equivalentes', t:'num', q:'Calcula la fracción irreducible.', lines:['12/16 = [3/4]','24/36 = [2/3]','50/100 = [1/2]','15/60 = [1/4]']},
    {sec:'comparar', t:'tflist', q:'Compara. ¿Verdadero o falso?', rows:[['4/7 > 2/7', true],['7/4 > 7/2', false],['1/2 < 4/5', true]]},
    {sec:'fracciones', t:'tflist', q:'¿Verdadero o falso?', rows:[['El numerador de una fracción indica las partes en las que se divide la unidad.', false],
      ['Las fracciones equivalentes representan la misma parte de la unidad.', true],['Si dos fracciones tienen el mismo numerador, es mayor la que tiene mayor denominador.', false]]},
    {sec:'sumar', t:'num', paper:true, q:'Calcula.', lines:['3/10 + 1/3 = [19/30]','8/12 − 3/6 = [2/12|1/6]','2 + 3/5 = [13/5]','3 − 1/4 = [11/4]']},
    {sec:'multiplicar', t:'num', paper:true, q:'Ayer sobraron 3/4 de una tortilla. Hoy Fran se ha comido 2/3 de lo que sobró. ¿Qué fracción de la tortilla se ha comido? ¿Qué fracción queda?',
      lines:['Se ha comido [6/12|1/2].','Queda [3/12|1/4].']},
    {sec:'dividir', t:'choice', paper:true, q:'Carolina necesita 1/5 de kilo de zanahorias para cada tarta y tiene medio kilo. ¿Cuántas tartas puede hacer?', a:'2, y le sobran zanahorias', w:['2 justas','3','5'],
      info:'1/2 : 1/5 = 5/2 = 2,5 → 2 tartas enteras y sobra.'},
  ],
];
