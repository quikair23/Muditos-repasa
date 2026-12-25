/* =====================================================================
   DATOS DEL TEMA  ·  (esta es la única parte que cambia de un tema a otro)
   ---------------------------------------------------------------------
   Escritura de fracciones en los textos:  3/4  → fracción apilada
                                           {[6]|10} → fracción con hueco
   Tipos de pregunta (todas se responden y luego se pulsa «Comprobar»):
     choice  {q, a:'correcta', w:['mal1','mal2'], why:{'mal1':'por qué está mal'}}
     multi   {q, a:[correctas], w:[incorrectas]}
     tf      {q, a:true|false}
     tflist  {q, rows:[['frase', true|false], …]}
     classify{q, bins:['Grupo A','Grupo B'], items:[['texto', nºgrupo], …]}
     match   {q, pairs:[['izquierda','derecha'], …]}
     order   {q, steps:['1.º','2.º',…]}   (se muestran desordenados)
     fill    {q, text:'… [palabra] …', extra:['distractor']}
     num     {q, lines:['3/5 de 40 = [24]', …]}  (teclado numérico; varias
             respuestas válidas con |, p. ej. [3/9|1/3])
   Campos opcionales: hint (pista), info (explicación), vis (dibujo),
   paper:true (problema: «haz las operaciones en un papel»).
   ===================================================================== */
const CONFIG = {
  clave: 'rep6_mat_t3',           // única por juego: separa las partidas guardadas
  asignatura: 'Matemáticas', curso: '6º de Primaria', tema: 3,
  titulo: 'Fracciones',
  sub: 'Repasa a tu ritmo. Cada ronda trae preguntas distintas.',
  hero: '{3|4}',
  ronda: 6,                       // preguntas por ronda de práctica
  examenes: 5,                    // exámenes fijos de 15 preguntas
};

/* ---- Dibujos de fracciones (SVG) ---- */
const BAR = (n, d) => { const W = 300, H = 46, w = W / d; let s = '';
  for (let k = 0; k < d; k++) s += `<rect x="${(1 + k * w).toFixed(2)}" y="1" width="${w.toFixed(2)}" height="${H}" class="${k < n ? 'f-on' : 'f-off'}"/>`;
  return `<svg class="fig" viewBox="0 0 ${W + 2} ${H + 2}" width="${W + 2}" role="img" aria-label="Barra dividida en ${d} partes iguales con ${n} coloreadas">${s}</svg>`; };
const BARS = (n, d) => { const W = 240, H = 40, w = W / d, units = Math.ceil(n / d); let s = '';
  for (let u = 0; u < units; u++) for (let k = 0; k < d; k++) s += `<rect x="${(1 + u * (W + 18) + k * w).toFixed(2)}" y="1" width="${w.toFixed(2)}" height="${H}" class="${u * d + k < n ? 'f-on' : 'f-off'}"/>`;
  const TW = units * W + (units - 1) * 18 + 2;
  return `<svg class="fig" viewBox="0 0 ${TW} ${H + 2}" width="${TW}" role="img" aria-label="${units} barras de ${d} partes con ${n} coloreadas">${s}</svg>`; };
const PIE = (n, d) => { const R = 70, C = 73; let s = '';
  for (let k = 0; k < d; k++) { const a0 = (k / d) * 2 * Math.PI - Math.PI / 2, a1 = ((k + 1) / d) * 2 * Math.PI - Math.PI / 2;
    const p = (a) => `${(C + R * Math.cos(a)).toFixed(2)} ${(C + R * Math.sin(a)).toFixed(2)}`;
    s += `<path d="M${C} ${C} L${p(a0)} A${R} ${R} 0 ${d === 1 ? 1 : 0} 1 ${p(a1)} Z" class="${k < n ? 'f-on' : 'f-off'}"/>`; }
  return `<svg class="fig" viewBox="0 0 146 146" width="146" role="img" aria-label="Círculo dividido en ${d} partes iguales con ${n} coloreadas">${s}</svg>`; };
const DOTS = (n, t, cols = 6) => { let s = ''; const rows = Math.ceil(t / cols);
  for (let k = 0; k < t; k++) s += `<circle cx="${22 + (k % cols) * 40}" cy="${22 + Math.floor(k / cols) * 40}" r="15" class="${k < n ? 'f-on' : 'f-off'}"/>`;
  return `<svg class="fig" viewBox="0 0 ${cols * 40 + 4} ${rows * 40 + 4}" width="${cols * 40 + 4}" role="img" aria-label="${t} bolas, ${n} coloreadas">${s}</svg>`; };

const UNITS = [
{
  id: 'fraccion', num: 1, title: 'La fracción',
  hint: 'El denominador (abajo) indica en cuántas partes iguales se divide la unidad; el numerador (arriba), cuántas se toman.',
  questions: [
    {t:'choice', q:'¿Qué fracción de la barra está coloreada?', vis:BAR(3, 8), a:'3/8', w:['5/8','3/5','8/3'],
      why:{'5/8':'5/8 es la parte que no está coloreada.', '3/5':'El denominador son todas las partes: 8, no 5.', '8/3':'Arriba va el número de partes coloreadas.'},
      hint:'Cuenta las partes coloreadas (numerador) y las partes en total (denominador).'},
    {t:'choice', q:'¿Qué fracción del círculo está coloreada?', vis:PIE(5, 6), a:'5/6', w:['1/6','6/5','5/1'],
      why:{'1/6':'1/6 es la parte blanca.', '6/5':'Has dado la vuelta a la fracción.'}},
    {t:'match', q:'Une cada fracción con cómo se lee.', pairs:[['3/4','tres cuartos'],['5/9','cinco novenos'],['7/10','siete décimos'],['2/15','dos quinceavos']],
      hint:'A partir del 11, el denominador se lee añadiendo «-avos»: onceavos, doceavos…'},
    {t:'fill', q:'Completa.', text:'En la fracción 4/7, el [numerador] es 4 e indica las partes que se toman, y el [denominador] es 7 e indica en cuántas partes iguales se divide la unidad.', extra:['cociente','divisor']},
    {t:'choice', q:'¿Cómo se lee 9/12?', a:'nueve doceavos', w:['nueve docenas','doce novenos','nueve y doce'], info:'Denominadores mayores que 10: onceavos, doceavos, treceavos…'},
    {t:'choice', q:'¿Cómo se escribe «once veinteavos»?', a:'11/20', w:['20/11','11/2','1/20']},
    {t:'classify', q:'¿Propia o impropia? Toca una fracción y luego su grupo.', bins:['Propia (numerador menor)','Impropia (numerador mayor)'],
      items:[['3/5',0],['7/4',1],['9/10',0],['11/3',1],['12/5',1],['1/6',0]], info:'Las propias son menores que 1; las impropias, mayores que 1.'},
    {t:'tf', q:'Si el numerador y el denominador son iguales, la fracción es igual a la unidad.', a:true, info:'Por ejemplo, 6/6 = 1: se toman todas las partes.'},
    {t:'tf', q:'La fracción 5/3 es menor que 1.', a:false, info:'5/3 es mayor que 1 porque el numerador es mayor que el denominador.'},
    {t:'num', q:'Calcula la fracción de cada cantidad.', lines:['1/4 de 20 = [5]','3/5 de 40 = [24]','2/3 de 90 = [60]'],
      hint:'Divide la cantidad entre el denominador y multiplica por el numerador.', info:'3/5 de 40 → 40 : 5 = 8 → 8 × 3 = 24.'},
    {t:'num', paper:true, q:'En una clase de 28 alumnos, 3/4 practican algún deporte. ¿Cuántos alumnos practican deporte?', lines:['Practican deporte [21] alumnos.'],
      hint:'Calcula 3/4 de 28.', info:'28 : 4 = 7 → 7 × 3 = 21.'},
    {t:'choice', q:'¿Qué número mixto es igual a 7/3?', a:'2 1/3', w:['1 4/3','3 1/7','2 2/3'],
      hint:'¿Cuántas veces cabe 3 en 7? ¿Cuánto sobra?', info:'7 : 3 = 2 y sobra 1 → 2 enteros y 1/3.'},
    {t:'num', q:'Escribe como fracción impropia.', lines:['1 3/4 = [7/4]','2 2/5 = [12/5]'],
      hint:'Multiplica el entero por el denominador y súmale el numerador. El denominador no cambia.', info:'2 2/5 → 2 × 5 + 2 = 12 → 12/5.'},
    {t:'choice', q:'Hay 12 bolas y algunas están coloreadas. ¿Qué fracción está coloreada?', vis:DOTS(4, 12), a:'4/12', w:['4/8','8/12','12/4'],
      why:{'4/8':'El denominador es el total de bolas: 12.', '8/12':'8 son las que no están coloreadas.'}, info:'4/12 también es igual a 1/3.'},
    {t:'choice', q:'¿Qué fracción es igual a 0,7?', a:'7/10', w:['7/100','1/7','70/10'], info:'0,7 son siete décimas: 7/10.'},
    {t:'num', q:'Escribe cada fracción como número decimal.', lines:['3/10 = [0,3]','45/100 = [0,45]','9/1000 = [0,009]'],
      hint:'Denominador 10 → décimas (1 cifra decimal), 100 → centésimas (2), 1000 → milésimas (3).'},
    {t:'num', paper:true, q:'Divide el numerador entre el denominador para pasar a decimal.', lines:['1/2 = [0,5]','3/4 = [0,75]','1/5 = [0,2]'], info:'3 : 4 = 0,75.'},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['El denominador de 2/9 es 9.', true],['3/3 es igual a 1.', true],['1/2 hora son 20 minutos.', false],['4/4 de una pizza es la pizza entera.', true],['El numerador de 6/11 es 11.', false]],
      info:'1/2 hora son 30 minutos. El numerador de 6/11 es 6.'},
    {t:'num', paper:true, q:'Lucía ha leído 2/5 de un libro de 150 páginas. ¿Cuántas páginas ha leído? ¿Cuántas le faltan?', lines:['Ha leído [60] páginas.','Le faltan [90] páginas.'],
      info:'150 : 5 = 30 → 30 × 2 = 60. Faltan 150 − 60 = 90.'},
    {t:'choice', q:'¿Cuántos minutos son 3/4 de hora?', a:'45 minutos', w:['34 minutos','75 minutos','30 minutos'], hint:'Una hora tiene 60 minutos.', info:'60 : 4 = 15 → 15 × 3 = 45.'},
    {t:'multi', q:'¿Qué fracciones son mayores que la unidad? Marca todas.', a:['9/4','6/5','13/10'], w:['3/8','7/7','2/9'], info:'7/7 es igual a 1, no mayor.'},
    {t:'choice', q:'Cada barra es una unidad. ¿Qué fracción está coloreada?', vis:BARS(7, 4), a:'7/4', w:['7/8','4/7','3/4'],
      why:{'7/8':'Cada unidad tiene 4 partes, así que el denominador es 4.'}, info:'7/4 = 1 3/4: una unidad entera y 3/4 de otra.'},
    {t:'match', q:'Une cada fracción con su número decimal.', pairs:[['1/2','0,5'],['1/4','0,25'],['3/10','0,3'],['1/100','0,01']]},
    {t:'num', paper:true, q:'Un depósito tiene 240 litros. Se han gastado 5/8. ¿Cuántos litros se han gastado?', lines:['Se han gastado [150] litros.'], info:'240 : 8 = 30 → 30 × 5 = 150.'},
    {t:'fill', q:'Completa.', text:'Una fracción es [propia] si el numerador es menor que el denominador, e [impropia] si es mayor. Las impropias se pueden escribir como número [mixto].', extra:['decimal','par']},
  ]
},
{
  id: 'equivalentes', num: 2, title: 'Equivalentes y comparación',
  hint: 'Si multiplicas o divides los dos términos por el mismo número, obtienes una fracción equivalente.',
  questions: [
    {t:'choice', q:'¿Qué fracción es equivalente a 2/3?', a:'4/6', w:['3/4','2/6','4/3'],
      why:{'2/6':'Solo has multiplicado el denominador. Hay que multiplicar los dos términos por el mismo número.', '3/4':'Sumar 1 arriba y abajo no da una fracción equivalente.'}},
    {t:'tf', q:'1/2 y 5/10 son fracciones equivalentes.', a:true, info:'Productos cruzados: 1 × 10 = 2 × 5 = 10.'},
    {t:'num', q:'Amplifica: escribe el numerador que falta.', lines:['3/5 = {[6]|10}','3/5 = {[9]|15}','3/5 = {[12]|20}'], hint:'¿Por cuánto se ha multiplicado el denominador? Multiplica el numerador por lo mismo.'},
    {t:'num', q:'Simplifica hasta la fracción irreducible.', lines:['6/8 = [3/4]','10/15 = [2/3]','12/18 = [2/3]'],
      hint:'Divide numerador y denominador por el mismo número hasta que no puedas más.', info:'12/18: divide entre 6 → 2/3.'},
    {t:'choice', q:'¿Cuál es la fracción irreducible de 18/24?', a:'3/4', w:['9/12','6/8','2/3'],
      why:{'9/12':'Es equivalente, pero todavía se puede dividir entre 3.', '6/8':'Es equivalente, pero todavía se puede dividir entre 2.'}, info:'18 y 24 se pueden dividir entre 6: 3/4.'},
    {t:'multi', q:'Marca todas las fracciones equivalentes a 1/4.', a:['2/8','3/12','5/20'], w:['4/1','2/6','4/8'], hint:'Multiplica 1 y 4 por 2, por 3, por 5…'},
    {t:'choice', q:'¿Qué signo va entre 3/7 y 5/7?', a:'<', w:['>','='], info:'Con el mismo denominador, es mayor la que tiene mayor numerador.'},
    {t:'choice', q:'¿Qué signo va entre 2/5 y 2/9?', a:'>', w:['<','='], hint:'Mismo numerador: ¿qué trozo es más grande, un quinto o un noveno?',
      info:'Con el mismo numerador, es mayor la de menor denominador.'},
    {t:'order', q:'Ordena de menor a mayor.', steps:['1/8','3/8','5/8','7/8'], h:true},
    {t:'order', q:'Ordena de menor a mayor.', steps:['3/10','3/7','3/5','3/2'], h:true, hint:'Tienen el mismo numerador: cuanto mayor es el denominador, más pequeña es la fracción.'},
    {t:'num', q:'Reduce 2/3 y 3/4 a común denominador.', lines:['2/3 = {[8]|[12]}','3/4 = {[9]|[12]}'], hint:'El m.c.m. de 3 y 4 es 12.'},
    {t:'choice', q:'¿Cuál es el menor denominador común de 5/6 y 3/8?', a:'24', w:['48','14','12'],
      why:{'48':'48 sirve, pero no es el menor: el m.c.m. de 6 y 8 es 24.', '14':'No se suman los denominadores: busca el m.c.m.', '12':'12 no es múltiplo de 8.'}},
    {t:'choice', q:'¿Qué fracción es mayor: 3/4 o 5/6?', a:'5/6', w:['3/4','Son iguales'], hint:'Pásalas a doceavos.', info:'3/4 = 9/12 y 5/6 = 10/12.'},
    {t:'classify', q:'¿A qué fracción equivale cada una?', bins:['Equivale a 2/3','Equivale a 3/5'], items:[['4/6',0],['6/9',0],['10/15',0],['6/10',1],['9/15',1],['12/20',1]],
      hint:'Simplifica cada fracción.'},
    {t:'tf', q:'Para obtener una fracción equivalente se puede sumar el mismo número al numerador y al denominador.', a:false, info:'Hay que multiplicar o dividir, no sumar: 1/2 y 2/3 no son equivalentes.'},
    {t:'num', q:'Escribe el término que falta para que sean equivalentes.', lines:['2/7 = {[6]|21}','{4|[10]} = 2/5','15/20 = {3|[4]}']},
    {t:'tflist', q:'¿Son equivalentes?', rows:[['3/6 = 1/2', true],['2/4 = 4/2', false],['8/12 = 2/3', true],['5/5 = 10/10', true],['3/9 = 1/6', false]], info:'3/9 = 1/3, no 1/6.'},
    {t:'choice', q:'¿Cuál de estas fracciones es irreducible?', a:'7/9', w:['6/9','4/10','14/21'], why:{'6/9':'Se puede dividir entre 3.', '4/10':'Se puede dividir entre 2.', '14/21':'Se puede dividir entre 7.'}},
    {t:'order', q:'Ordena de menor a mayor.', steps:['1/4','1/3','1/2','2/3'], h:true, hint:'Pasa todas a doceavos: 3/12, 4/12, 6/12, 8/12.'},
    {t:'fill', q:'Completa.', text:'Dos fracciones son [equivalentes] si representan la misma cantidad. Se obtienen multiplicando (amplificar) o [dividiendo] (simplificar) los dos términos por el mismo número. Una fracción que ya no se puede simplificar es [irreducible].', extra:['impropia','sumando']},
    {t:'match', q:'Une cada fracción con su fracción irreducible.', pairs:[['4/12','1/3'],['10/25','2/5'],['14/16','7/8'],['15/18','5/6']]},
    {t:'choice', paper:true, q:'Ana se ha comido 3/8 de una pizza y Pablo 1/4 de otra igual. ¿Quién ha comido más?', a:'Ana', w:['Pablo','Los dos igual'], hint:'Pasa 1/4 a octavos.', info:'1/4 = 2/8, y 3/8 es mayor que 2/8.'},
    {t:'choice', q:'¿Qué fracción está entre 1/2 y 1?', a:'3/4', w:['1/3','5/4','2/5'], info:'1/2 = 2/4 < 3/4 < 4/4 = 1.'},
    {t:'multi', q:'¿Qué fracciones son menores que 1/2? Marca todas.', a:['2/5','3/8','1/3'], w:['4/7','5/10','3/4'],
      hint:'Una fracción es menor que 1/2 si el numerador es menor que la mitad del denominador.', info:'5/10 es igual a 1/2, no menor.'},
    {t:'num', q:'Simplifica hasta la fracción irreducible.', lines:['20/30 = [2/3]','16/40 = [2/5]','21/28 = [3/4]']},
  ]
},
{
  id: 'operaciones', num: 3, title: 'Operaciones y problemas',
  hint: 'Para sumar o restar con distinto denominador, primero reduce a común denominador.',
  questions: [
    {t:'num', q:'Suma y resta (mismo denominador).', lines:['2/7 + 3/7 = [5/7]','8/9 − 5/9 = [3/9|1/3]'], hint:'Se suman o restan los numeradores y se deja el mismo denominador.'},
    {t:'num', paper:true, q:'Suma. Escribe el resultado simplificado.', lines:['1/2 + 1/4 = [3/4]','2/3 + 1/6 = [5/6]'], hint:'1/2 = 2/4 y 2/3 = 4/6.'},
    {t:'num', paper:true, q:'Resta.', lines:['3/4 − 1/3 = [5/12]','5/6 − 1/2 = [1/3|2/6]'], info:'3/4 − 1/3 = 9/12 − 4/12 = 5/12.'},
    {t:'choice', q:'¿Cuánto es 2/5 + 1/3?', a:'11/15', w:['3/8','3/15','2/15'],
      why:{'3/8':'No se suman los denominadores. Reduce primero a común denominador: 6/15 + 5/15.', '3/15':'Al pasar a quinceavos cambian también los numeradores: 2/5 = 6/15 y 1/3 = 5/15.', '2/15':'Eso es la multiplicación, no la suma.'}},
    {t:'num', q:'Multiplica.', lines:['2/3 × 4/5 = [8/15]','3/4 × 2/7 = [6/28|3/14]'], hint:'Numerador por numerador y denominador por denominador.'},
    {t:'num', q:'Multiplica un número por una fracción.', lines:['5 × 2/9 = [10/9]','3 × 3/8 = [9/8]'], hint:'Multiplica el número por el numerador. El denominador no cambia.'},
    {t:'num', q:'Divide multiplicando en cruz.', lines:['2/3 : 4/5 = [10/12|5/6]','1/2 : 3/7 = [7/6]'],
      hint:'Numerador de la 1.ª × denominador de la 2.ª (arriba); denominador de la 1.ª × numerador de la 2.ª (abajo).', info:'2/3 : 4/5 = (2 × 5)/(3 × 4) = 10/12 = 5/6.'},
    {t:'choice', q:'¿Cómo se dividen dos fracciones?', a:'Multiplicando en cruz los términos', w:['Multiplicando numeradores entre sí y denominadores entre sí','Sumando en cruz los términos','Restando los numeradores']},
    {t:'match', q:'Une cada operación con su resultado.', pairs:[['1/5 + 2/5','3/5'],['3/4 − 1/4','1/2'],['2/3 × 1/2','1/3'],['1/2 : 1/4','2']], hint:'Simplifica los resultados.'},
    {t:'tf', q:'Para sumar fracciones con distinto denominador se suman los numeradores y los denominadores.', a:false, info:'Primero se reduce a común denominador y después se suman solo los numeradores.'},
    {t:'tf', q:'3/4 × 4/3 es igual a 1.', a:true, info:'3/4 × 4/3 = 12/12 = 1.'},
    {t:'num', paper:true, q:'Marta gasta 1/4 de su paga en un libro y 2/5 en el cine. ¿Qué fracción de la paga ha gastado? ¿Qué fracción le queda?', lines:['Ha gastado [13/20].','Le queda [7/20].'],
      hint:'Suma 1/4 + 2/5 con denominador 20. Lo que queda es 20/20 menos lo gastado.', info:'5/20 + 8/20 = 13/20. Le queda 20/20 − 13/20 = 7/20.'},
    {t:'num', paper:true, q:'Un tren recorre 3/8 del trayecto antes de comer y 1/4 después. ¿Qué fracción del trayecto ha recorrido? ¿Cuánto le falta?', lines:['Ha recorrido [5/8].','Le falta [3/8].'],
      info:'3/8 + 2/8 = 5/8. Faltan 8/8 − 5/8 = 3/8.'},
    {t:'num', paper:true, q:'Una botella tiene 3/4 de litro de zumo. ¿Cuántos litros hay en 8 botellas?', lines:['Hay [6|24/4] litros.'], info:'8 × 3/4 = 24/4 = 6 litros.'},
    {t:'num', paper:true, q:'Con 6 metros de cinta se hacen lazos de 3/4 de metro cada uno. ¿Cuántos lazos salen?', lines:['Salen [8|24/3] lazos.'], hint:'Divide 6 entre 3/4.', info:'6 : 3/4 = 24/3 = 8 lazos.'},
    {t:'num', paper:true, q:'En un colegio hay 360 alumnos y 5/12 se quedan al comedor. ¿Cuántos se quedan? ¿Cuántos no?', lines:['Se quedan [150] alumnos.','No se quedan [210] alumnos.'], info:'360 : 12 = 30 → 30 × 5 = 150. 360 − 150 = 210.'},
    {t:'num', paper:true, q:'Pedro tenía 48 €. Gastó 1/3 en una camiseta y 1/4 en un libro. ¿Cuánto gastó en total? ¿Cuánto le queda?', lines:['Gastó [28] €.','Le quedan [20] €.'], info:'1/3 de 48 = 16 € y 1/4 de 48 = 12 €. 16 + 12 = 28 €. 48 − 28 = 20 €.'},
    {t:'order', q:'Ordena los pasos para sumar 2/3 + 1/4.', steps:['Calcular el m.c.m. de 3 y 4: 12','Pasar a doceavos: 8/12 + 3/12','Sumar los numeradores: 11/12','Comprobar si se puede simplificar']},
    {t:'classify', q:'¿El resultado es menor o mayor que 1?', bins:['Menor que 1','Mayor que 1'], items:[['1/2 + 1/3',0],['3/4 + 1/2',1],['2/3 × 1/2',0],['5/6 + 1/3',1],['1/2 : 1/4',1],['7/8 − 1/2',0]], hint:'Haz cada operación en un papel.'},
    {t:'choice', q:'¿Cuánto es 3/5 × 10?', a:'6', w:['3/50','30/50','13/5'], why:{'3/50':'El 10 multiplica al numerador, no al denominador.'}, info:'3 × 10 = 30 → 30/5 = 6.'},
    {t:'num', paper:true, q:'Calcula y simplifica.', lines:['1/2 + 1/3 + 1/6 = [1|6/6]','3/4 × 2/3 = [1/2|6/12]'], info:'3/6 + 2/6 + 1/6 = 6/6 = 1.'},
    {t:'choice', paper:true, q:'Un depósito está lleno en sus 2/3. Se gasta la mitad de lo que hay. ¿Qué fracción del depósito queda llena?', a:'1/3', w:['1/6','1/2','2/5'], hint:'La mitad de algo es 1/2 × eso.', info:'1/2 × 2/3 = 2/6 = 1/3.'},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['1/2 + 1/2 = 1', true],['2/5 × 5 = 2', true],['1/3 + 1/3 = 2/6', false],['3/4 : 3 = 1/4', true],['1/4 × 1/4 = 2/4', false]],
      info:'1/3 + 1/3 = 2/3 y 1/4 × 1/4 = 1/16.'},
    {t:'num', paper:true, q:'Una receta lleva 2/3 de taza de azúcar. Si hacemos media receta, ¿cuánto azúcar necesitamos?', lines:['Necesitamos [1/3|2/6] de taza.'], info:'1/2 × 2/3 = 2/6 = 1/3.'},
    {t:'num', paper:true, q:'Alba ha recorrido 4/5 de un camino de 2000 metros. ¿Cuántos metros le faltan?', lines:['Le faltan [400] metros.'], info:'2000 : 5 = 400 → 4/5 son 1600 m. Faltan 2000 − 1600 = 400 m.'},
  ]
},
];

/* Fichas (como las de clase): preguntas fijas, con nota sobre 10.  sec = apartado */
const FICHAS_DATA = [
  [
    {sec:'equivalentes', t:'num', q:'Escribe la fracción irreducible.', lines:['8/10 = [4/5]','9/12 = [3/4]']},
    {sec:'fraccion', t:'num', q:'Calcula.', lines:['2/3 de 45 = [30]','3/8 de 64 = [24]']},
    {sec:'equivalentes', t:'choice', q:'Compara 4/9 y 1/2.', a:'4/9 < 1/2', w:['4/9 > 1/2','4/9 = 1/2'], info:'Con denominador 18: 4/9 = 8/18 y 1/2 = 9/18.'},
    {sec:'operaciones', t:'num', paper:true, q:'Suma y resta.', lines:['3/5 + 1/10 = [7/10]','2/3 − 1/4 = [5/12]']},
    {sec:'operaciones', t:'num', paper:true, q:'Multiplica y divide.', lines:['4/7 × 2/3 = [8/21]','3/5 : 2/3 = [9/10]']},
    {sec:'operaciones', t:'num', paper:true, q:'Una frutería tiene 120 kg de fruta. El lunes vende 3/8 y el martes 1/4. ¿Cuántos kilos ha vendido? ¿Cuántos le quedan?', lines:['Ha vendido [75] kg.','Le quedan [45] kg.'],
      info:'3/8 de 120 = 45 kg; 1/4 de 120 = 30 kg. 45 + 30 = 75 kg. 120 − 75 = 45 kg.'},
  ],
];
