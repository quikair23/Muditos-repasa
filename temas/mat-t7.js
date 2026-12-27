/* =====================================================================
   DATOS DEL TEMA  ·  Matemáticas 6º · Tema 7 · Proporcionalidad y porcentajes
   ---------------------------------------------------------------------
   Tipos de pregunta: choice, multi, tf, tflist, classify, match, order,
   fill, num (teclado numérico), write, spot (count:N → colorear N partes).
   Campos opcionales: hint, info, vis, paper. Apartados: peso, exam:[…].
   El cálculo mental (series adaptativas) lo pone el motor.
   Nota: la guía da 1 : 5 000 000 y 1 : 20 000 000 para las escalas gráficas
   de 5 km y 20 km por cm; lo correcto es 1 : 500 000 y 1 : 2 000 000.
   ===================================================================== */
const CONFIG = {
  clave: 'rep6_mat_t7',
  asignatura: 'Matemáticas', curso: '6º de Primaria', tema: 7,
  titulo: 'Proporcionalidad y porcentajes',
  sub: 'Magnitudes proporcionales, reducción a la unidad, regla de tres, porcentajes, aumentos y descuentos, y escalas.',
  hero: '%',
  ronda: 6,
  examenes: 5,
};

/* ---- Dibujos ---- */
const BAR = (n, d) => { const W = 300, H = 46, w = W / d; let s = '';
  for (let k = 0; k < d; k++) s += `<rect x="${(1 + k * w).toFixed(2)}" y="1" width="${w.toFixed(2)}" height="${H}" class="${k < n ? 'f-on' : 'f-off'}"/>`;
  return `<svg class="fig" viewBox="0 0 ${W + 2} ${H + 2}" width="${W + 2}" role="img" aria-label="Barra dividida en ${d} partes iguales con ${n} coloreadas">${s}</svg>`; };
/* Cuadrícula para colorear tocando casillas (con count:N) */
const CUAD = (n, cols) => { const s = 44, rows = Math.ceil(n / cols); let r = '';
  for (let k = 0; k < n; k++) r += `<rect data-z="c${k}" aria-label="Casilla ${k + 1}" x="${2 + (k % cols) * s}" y="${2 + Math.floor(k / cols) * s}" width="${s}" height="${s}" class="f-off"/>`;
  return `<svg class="fig pintar" viewBox="0 0 ${cols * s + 4} ${rows * s + 4}" width="${Math.round((cols * s + 4) * 1.2)}" role="group" aria-label="Cuadrícula de ${n} casillas iguales">${r}</svg>`; };
/* Gráfica de puntos (x, y); linea:true une los puntos */
const GRAF = (pts, xmax, ymax, ejeX, ejeY, linea) => { const x0 = 46, y0 = 206, W = 260, H = 186, X = x => x0 + x / xmax * W, Y = y => y0 - y / ymax * H;
  let s = `<line class="deco" x1="${x0}" y1="${y0}" x2="${x0 + W + 6}" y2="${y0}"/><line class="deco" x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - H - 6}"/>`;
  for (let i = 1; i <= 4; i++){ const vx = xmax * i / 4, vy = ymax * i / 4;
    s += `<text x="${X(vx).toFixed(0)}" y="${y0 + 20}" text-anchor="middle">${String(vx).replace('.', ',')}</text><text x="${x0 - 6}" y="${(Y(vy) + 5).toFixed(0)}" text-anchor="end">${String(vy).replace('.', ',')}</text>`; }
  s += `<text x="${x0 - 6}" y="${y0 + 20}" text-anchor="end">0</text>`;
  if (linea) s += `<polyline class="deco" points="${pts.map(([a, b]) => `${X(a).toFixed(1)},${Y(b).toFixed(1)}`).join(' ')}"/>`;
  s += pts.map(([a, b]) => `<circle cx="${X(a).toFixed(1)}" cy="${Y(b).toFixed(1)}" r="6" class="f-on"/>`).join('');
  return `<svg class="fig" viewBox="0 0 330 250" width="380" role="img" aria-label="Gráfica de ${ejeY} según ${ejeX}">${s}
    <text x="${x0 + W / 2}" y="244" text-anchor="middle">${ejeX}</text><text x="10" y="12">${ejeY}</text></svg>`; };

const UNITS = [
{
  id: 'proporcionales', num: 1, title: 'Magnitudes proporcionales',
  hint: 'Son proporcionales si al duplicar (o triplicar…) una, la otra también se duplica (o triplica…).',
  questions: [
    {t:'fill', q:'Completa.', text:'Dos magnitudes son [proporcionales] si, al multiplicar o dividir una de ellas por un número, la otra se [multiplica] o se divide por el mismo número.', extra:['suma','iguales']},
    {t:'classify', q:'¿Son magnitudes proporcionales?', bins:['Sí','No'],
      items:[['Entradas de cine y su precio',0],['Litros de pintura y su precio',0],['Horas de viaje a la misma velocidad y kilómetros',0],['Puntos del dado y fichas (2 por punto)',0],
        ['La edad y la masa',1],['La edad y la altura',1],['Páginas de un libro y número de palabras',1],['Horas de estudio y nota del examen',1]]},
    {t:'num', q:'En un juego se ganan 2 fichas por cada punto del dado.', lines:['Si sale el 4, se ganan [8] fichas.','Si se ganan 10 fichas, ha salido el [5].']},
    {t:'num', q:'Cada balón cuesta 8 €. Completa.', lines:['3 balones cuestan [24] €.','5 balones cuestan [40] €.','Con 48 € se compran [6] balones.']},
    {t:'num', q:'Completa la tabla de proporcionalidad (multiplica por 10).', lines:['2 → [20]','[4] → 40','[7] → 70','9 → [90]']},
    {t:'num', paper:true, q:'Una fábrica envasa 1 000 botes cada 3 horas, siempre al mismo ritmo.', lines:['3 000 botes se envasan en [9] horas.','En 12 horas se envasan [4 000] botes.']},
    {t:'choice', q:'Edad (años): 1, 2, 5, 8 · Masa (kg): 6, 10, 19, 26. ¿Son proporcionales?', a:'No', w:['Sí'], info:'Con 1 año pesa 6 kg, pero con 2 años no pesa el doble (12 kg).'},
    {t:'choice', q:'Litros: 1, 2, 4, 5 · Precio (€): 2,50, 5, 10, 12,50. ¿Son proporcionales?', a:'Sí: cada litro cuesta 2,50 €', w:['No']},
    {t:'choice', q:'Tiempo (h): 1, 2, 6, 10 · Distancia (km): 16, 32, 96, 160. ¿Son proporcionales?', a:'Sí: se recorren 16 km cada hora', w:['No']},
    {t:'tf', q:'El lado de un cuadrado y su superficie son magnitudes proporcionales.', a:false, info:'Lado 5 → superficie 25. Lado 10 (el doble) → superficie 100 (¡el cuádruple!).'},
    {t:'choice', q:'¿Son proporcionales los datos de esta gráfica?', vis:GRAF([[3, 4.5], [5, 7.5], [7, 10.5], [8, 12]], 8, 12, 'Bolígrafos', 'Precio (€)', true),
      a:'Sí: los puntos forman una línea recta que sale del 0', w:['No: los puntos no están alineados']},
    {t:'choice', q:'¿Son proporcionales los datos de esta gráfica?', vis:GRAF([[1, 6], [2, 10], [5, 19], [8, 26]], 8, 28, 'Edad (años)', 'Masa (kg)', true),
      a:'No: los puntos no forman una línea recta que salga del 0', w:['Sí: los puntos están alineados']},
    {t:'num', q:'3 bolígrafos cuestan 4,50 €. Completa.', lines:['5 bolígrafos → [7,50] €','7 bolígrafos → [10,50] €','8 bolígrafos → [12] €'], hint:'Calcula primero lo que cuesta uno.'},
    {t:'write', q:'Todo aquello que se puede medir se llama…', a:['magnitud','una magnitud','magnitudes']},
    {t:'num', q:'Completa la tabla de proporcionalidad (multiplica por 5).', lines:['3 → [15]','[8] → 40','10 → [50]']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['Si dos magnitudes son proporcionales, al triplicar una se triplica la otra.', true],['La edad y la altura son proporcionales.', false],
      ['El número de entradas y su precio son proporcionales.', true],['Si estudio el doble de horas, saco seguro el doble de nota.', false]]},
    {t:'choice', q:'Si 4 lapiceros cuestan 2 €, ¿cuánto cuestan 5?', a:'2,50 €', w:['3 €','2,05 €','10 €'], info:'Un lapicero cuesta 0,50 € → 5 × 0,50 = 2,50 €.'},
  ],
  exam: [
    {t:'fill', q:'Completa.', text:'Si al duplicar una magnitud la otra también se [duplica], las dos magnitudes son [proporcionales].', extra:['resta','iguales']},
    {t:'classify', q:'¿Son magnitudes proporcionales?', bins:['Sí','No'], items:[['Kilos de manzanas y su precio',0],['Litros de leche y número de batidos',0],['Número de pie y la edad',1],['Edad y sabiduría',1]]},
    {t:'num', q:'Cada cuaderno cuesta 3 €. Completa.', lines:['4 cuadernos cuestan [12] €.','7 cuadernos cuestan [21] €.','Con 30 € se compran [10] cuadernos.']},
    {t:'num', q:'Completa la tabla de proporcionalidad (multiplica por 12).', lines:['1 → 12','2 → [24]','5 → [60]','9 → [108]']},
    {t:'num', paper:true, q:'Una máquina hace 500 tornillos cada 2 horas, siempre al mismo ritmo.', lines:['En 6 horas hace [1 500] tornillos.','2 000 tornillos los hace en [8] horas.']},
    {t:'choice', q:'Kilos: 1, 2, 3, 6 · Precio (€): 1,20, 2,40, 3,60, 7,20. ¿Son proporcionales?', a:'Sí: cada kilo cuesta 1,20 €', w:['No']},
    {t:'choice', q:'Edad (años): 2, 4, 6, 8 · Altura (cm): 85, 102, 115, 128. ¿Son proporcionales?', a:'No', w:['Sí'], info:'Al doble de edad no le corresponde el doble de altura.'},
    {t:'choice', q:'¿Son proporcionales los datos de esta gráfica?', vis:GRAF([[1, 3], [2, 6], [3, 9], [4, 12]], 4, 12, 'Kilos', 'Precio (€)', true),
      a:'Sí: los puntos forman una línea recta que sale del 0', w:['No: los puntos no están alineados']},
    {t:'tf', q:'Las entradas de cine y su precio son magnitudes proporcionales.', a:true},
    {t:'num', q:'2 lápices cuestan 1,20 €. Completa.', lines:['4 lápices → [2,40] €','6 lápices → [3,60] €']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['La edad y la masa de una persona son proporcionales.', false],['El tiempo y la distancia, a la misma velocidad, son proporcionales.', true],['Si un kilo cuesta 2 €, tres kilos cuestan 6 €.', true]]},
    {t:'choice', q:'Si 5 lapiceros cuestan 2,50 €, ¿cuánto cuestan 8?', a:'4 €', w:['5 €','3,50 €','8 €']},
    {t:'write', q:'¿Cómo se llama una tabla que relaciona dos magnitudes multiplicando o dividiendo por un mismo número?', a:['tabla de proporcionalidad','de proporcionalidad','una tabla de proporcionalidad']},
    {t:'num', q:'Completa la tabla de proporcionalidad (multiplica por 4).', lines:['3 → [12]','[6] → 24','10 → [40]']},
    {t:'choice', q:'¿Qué significa que dos magnitudes son proporcionales?', a:'Que si una se multiplica o se divide por un número, la otra también', w:['Que siempre valen lo mismo','Que si una aumenta, la otra disminuye','Que se pueden sumar']},
  ]
},
{
  id: 'unidad', num: 2, title: 'Reducción a la unidad y regla de tres',
  hint: 'Calcula primero lo que corresponde a 1 (dividiendo) y luego multiplica por lo que te piden.',
  questions: [
    {t:'order', q:'La directora ha pagado 1 472 € por 4 tabletas. ¿Cuánto pagará por 5? Ordena los pasos.', steps:['Busco los datos: 4 tabletas cuestan 1 472 €','Calculo el precio de una: 1 472 : 4 = 368 €','Calculo el precio de cinco: 368 × 5 = 1 840 €']},
    {t:'num', q:'Carlos compra 5 packs de yogures y son 20 en total.', lines:['En 1 pack hay [4] yogures.','En 6 packs hay [24] yogures.']},
    {t:'num', q:'Una receta para 4 personas lleva 32 almendras.', lines:['Para 1 persona: [8] almendras.','Con 24 almendras, la receta es para [3] personas.']},
    {t:'num', q:'Tres botes de tomate cuestan 4,50 €.', lines:['Un bote cuesta [1,50] €.','Con 15 € compro [10] botes.']},
    {t:'num', paper:true, q:'Una rueda da 840 vueltas en 7 minutos.', lines:['En 1 minuto da [120] vueltas.','En media hora da [3 600] vueltas.']},
    {t:'num', q:'Por cada 3 pegatinas de osos te regalan 6 de corazones.', lines:['Por 1 de osos, [2] de corazones.','Por 5 de osos, [10] de corazones.','Si te regalan 20 corazones, compraste [10] de osos.']},
    {t:'num', paper:true, q:'De un grifo salen 12 L de agua en 3 minutos.', lines:['En 1 minuto salen [4] L.','Una hora y cuarto son [75] minutos.','En hora y cuarto salen [300] L.']},
    {t:'num', paper:true, q:'Por 3 barras de pan he pagado 3,60 €. Usa la regla de tres: ¿cuánto pagaré por 5 barras?', lines:['Pagaré [6] €.'], info:'? = 3,60 × 5 : 3 = 18 : 3 = 6 €.'},
    {t:'choice', q:'En la regla de tres, ¿cómo se calcula el dato que falta?', a:'Se multiplican los números en diagonal y se divide entre el que sobra', w:['Se suman los tres números','Se multiplican los tres números','Se resta el mayor del menor']},
    {t:'num', paper:true, q:'Cuatro entradas de cine cuestan 26 €.', lines:['Una entrada cuesta [6,50] €.','Cinco entradas cuestan [32,50] €.']},
    {t:'num', paper:true, q:'Una cuña de 850 g de queso cuesta 8,50 €. ¿Cuánto cuesta una cuña de 625 g?', lines:['Cuesta [6,25] €.'], info:'8,50 × 625 : 850 = 6,25 €.'},
    {t:'fill', q:'Completa.', text:'Reducir a la [unidad] es calcular primero el dato que corresponde a [1] para después calcular el que buscamos.', extra:['decena','10']},
    {t:'num', paper:true, q:'Seis cuadernos cuestan 9 €. ¿Cuánto cuestan 10?', lines:['Uno cuesta [1,50] €.','Diez cuestan [15] €.']},
    {t:'num', paper:true, q:'Un coche recorre 240 km con 16 litros de gasolina. ¿Cuántos kilómetros recorrerá con 25 litros?', lines:['Con 1 litro recorre [15] km.','Con 25 litros recorre [375] km.']},
    {t:'num', paper:true, q:'8 kg de naranjas cuestan 12 €. ¿Cuánto cuestan 3 kg?', lines:['Cuestan [4,50] €.'], info:'1 kg cuesta 1,50 € → 3 × 1,50 = 4,50 €.'},
    {t:'choice', q:'Si 2 kg de fresas cuestan 5 €, ¿cuánto cuesta 1 kg?', a:'2,50 €', w:['10 €','3 €','2 €']},
    {t:'order', q:'Ordena los pasos de la regla de tres para «3 barras cuestan 3,60 €; ¿cuánto cuestan 5?».', steps:['Coloco los datos: 3 → 3,60 y 5 → ?','Multiplico en diagonal: 3,60 × 5 = 18','Divido entre el número que sobra: 18 : 3 = 6']},
  ],
  exam: [
    {t:'num', q:'Ana compra 4 cajas de rotuladores y son 48 rotuladores.', lines:['En 1 caja hay [12] rotuladores.','En 7 cajas hay [84] rotuladores.']},
    {t:'num', q:'Cinco cuadernos cuestan 7,50 €.', lines:['Uno cuesta [1,50] €.','Con 12 € compro [8] cuadernos.']},
    {t:'num', paper:true, q:'Una receta para 6 personas lleva 300 g de arroz.', lines:['Para 1 persona: [50] g.','Para 4 personas: [200] g.']},
    {t:'num', paper:true, q:'Una impresora imprime 90 páginas en 6 minutos.', lines:['En 1 minuto imprime [15] páginas.','En un cuarto de hora imprime [225] páginas.']},
    {t:'num', paper:true, q:'Por 4 barras de pan pago 4,40 €. Usa la regla de tres: ¿cuánto pago por 7?', lines:['Pago [7,70] €.']},
    {t:'num', paper:true, q:'Un grifo llena 20 L en 4 minutos. ¿Cuántos litros llena en media hora?', lines:['Llena [150] L.'], info:'5 L por minuto × 30 = 150 L.'},
    {t:'choice', q:'Si 3 kg cuestan 6,30 €, ¿cuánto cuesta 1 kg?', a:'2,10 €', w:['3,30 €','2 €','18,90 €']},
    {t:'num', paper:true, q:'Un tren recorre 360 km en 3 horas, siempre a la misma velocidad.', lines:['En 1 hora: [120] km.','En 5 horas: [600] km.']},
    {t:'fill', q:'Completa.', text:'Cuando conocemos [tres] de los cuatro datos de un problema de proporcionalidad, podemos usar la regla de [tres].', extra:['dos','cuatro']},
    {t:'num', paper:true, q:'Un paquete de 500 g de café cuesta 6 €. ¿Cuánto cuestan 750 g?', lines:['Cuestan [9] €.']},
    {t:'choice', q:'¿Qué calculamos primero al reducir a la unidad?', a:'El dato que corresponde a 1', w:['El total','El doble','La mitad']},
    {t:'num', q:'Por cada 2 cromos te regalan 5 pegatinas.', lines:['Por 4 cromos, [10] pegatinas.','Por 10 cromos, [25] pegatinas.']},
    {t:'num', paper:true, q:'Con 15 € compro 6 bolígrafos. ¿Cuántos compro con 25 €?', lines:['Compro [10] bolígrafos.'], info:'Uno cuesta 2,50 € → 25 : 2,50 = 10.'},
    {t:'tf', q:'Si 2 entradas cuestan 12 €, 5 entradas cuestan 30 €.', a:true},
    {t:'order', q:'Ordena los pasos para resolver: «5 kg cuestan 10 €; ¿cuánto cuestan 8 kg?».', steps:['Calculo lo que cuesta 1 kg: 10 : 5 = 2 €','Multiplico por 8: 2 × 8 = 16 €','Escribo la solución: 8 kg cuestan 16 €']},
  ]
},
{
  id: 'porcentajes', num: 3, title: 'Porcentajes',
  hint: 'El 25 % es 25 de cada 100. Para calcular el 25 % de 300: 25 × 300 : 100.',
  questions: [
    {t:'fill', q:'Completa.', text:'Un [porcentaje] representa una parte de un total dividido en 100 partes iguales. El total se representa como el [100] %.', extra:['10','decimal']},
    {t:'match', q:'Une cada porcentaje con lo que significa.', pairs:[['25 %','25 de cada 100'],['50 %','50 de cada 100'],['75 %','75 de cada 100'],['15 %','15 de cada 100']]},
    {t:'num', q:'Escribe en forma decimal.', lines:['15 % = [0,15]','50 % = [0,5]','75 % = [0,75]']},
    {t:'num', q:'Escribe la fracción irreducible.', lines:['25 % = [1/4]','50 % = [1/2]','75 % = [3/4]'], hint:'25 % = 25/100. Simplifica.'},
    {t:'num', q:'¿Qué porcentaje falta para llegar al 100 %?', lines:['62 % + [38] % = 100 %','59 % + [41] % = 100 %']},
    {t:'num', paper:true, q:'En un parque hay 350 árboles y el 42 % son magnolios. ¿Qué porcentaje no lo son?', lines:['No son magnolios el [58] %.']},
    {t:'num', paper:true, q:'Calcula.', lines:['25 % de 1 000 = [250]','50 % de 630 = [315]','20 % de 1 950 = [390]'], hint:'Multiplica por el porcentaje y divide entre 100.'},
    {t:'num', paper:true, q:'Calcula.', lines:['25 % de 80 = [20]','5 % de 60 = [3]','90 % de 500 = [450]']},
    {t:'num', q:'Calcula mentalmente.', lines:['8 % de 300 = [24]','30 % de 200 = [60]','14 % de 100 = [14]','10 % de 500 = [50]']},
    {t:'num', paper:true, q:'En un colegio de 300 alumnos, el 25 % come en casa. ¿Cuántos comen en casa?', lines:['Comen en casa [75] alumnos.'], info:'25 % = 1/4 → 300 : 4 = 75.'},
    {t:'choice', q:'El portátil de Curro tiene un 25 % de batería. ¿Cuánta ha gastado?', a:'El 75 %', w:['El 25 %','El 100 %','El 50 %']},
    {t:'tf', q:'Si el portátil tiene un 25 % de batería, al cargarlo puede aumentar un 80 %.', a:false, info:'25 + 80 = 105 %, y el total no puede pasar del 100 %.'},
    {t:'spot', q:'Cada casilla es el 5 % de la cuadrícula. Colorea el 35 %.', svg:CUAD(20, 5), count:7, hint:'35 : 5 = ?'},
    {t:'spot', q:'Cada casilla es el 10 %. Colorea el 40 % de la cuadrícula.', svg:CUAD(10, 5), count:4},
    {t:'choice', q:'¿Qué porcentaje de la barra está coloreado?', vis:BAR(3, 4), a:'75 %', w:['25 %','34 %','3 %'], info:'3/4 = 75/100 = 75 %.'},
    {t:'num', paper:true, q:'Se ha coloreado el 10 %, el 15 %, el 25 % y el 20 % de una figura. ¿Qué porcentaje queda sin colorear?', lines:['Queda sin colorear el [30] %.']},
    {t:'match', q:'Une cada fracción con su porcentaje.', pairs:[['1/2','50 %'],['1/4','25 %'],['3/4','75 %'],['1/10','10 %']]},
    {t:'write', q:'¿Cómo se lee «25 %»?', a:['25 por ciento','veinticinco por ciento']},
    {t:'choice', q:'¿Qué es mayor: el 50 % de 40 o el 25 % de 100?', a:'El 25 % de 100', w:['El 50 % de 40','Son iguales'], info:'50 % de 40 = 20 y 25 % de 100 = 25.'},
  ],
  exam: [
    {t:'match', q:'Une cada porcentaje con su fracción.', pairs:[['10 %','1/10'],['20 %','1/5'],['50 %','1/2'],['75 %','3/4']]},
    {t:'num', q:'Escribe en forma decimal.', lines:['45 % = [0,45]','90 % = [0,9]','5 % = [0,05]']},
    {t:'num', q:'Escribe la fracción irreducible.', lines:['30 % = [3/10]','40 % = [2/5]','10 % = [1/10]']},
    {t:'num', q:'¿Qué porcentaje falta para llegar al 100 %?', lines:['58 % + [42] % = 100 %','35 % + [65] % = 100 %']},
    {t:'num', paper:true, q:'Calcula.', lines:['25 % de 400 = [100]','10 % de 350 = [35]','60 % de 50 = [30]']},
    {t:'num', paper:true, q:'Calcula.', lines:['20 % de 150 = [30]','75 % de 200 = [150]','5 % de 80 = [4]']},
    {t:'num', paper:true, q:'En una clase de 25 alumnos, el 40 % va al cole en bici. ¿Cuántos van en bici?', lines:['Van en bici [10] alumnos.']},
    {t:'spot', q:'Cada casilla es el 5 %. Colorea el 60 % de la cuadrícula.', svg:CUAD(20, 5), count:12},
    {t:'choice', q:'¿Qué porcentaje de la barra está coloreado?', vis:BAR(1, 4), a:'25 %', w:['14 %','75 %','4 %']},
    {t:'choice', q:'¿Qué significa «el 30 % de los alumnos»?', a:'30 de cada 100 alumnos', w:['30 alumnos en total','3 de cada 100 alumnos','La tercera parte']},
    {t:'tf', q:'El total de algo se representa como el 100 %.', a:true},
    {t:'write', q:'¿Cómo se lee «100 %»?', a:['cien por cien','100 por cien','cien por ciento','100 por ciento']},
    {t:'num', paper:true, q:'El 58 % de las personas de una ciudad vive de alquiler. ¿Qué porcentaje no?', lines:['No vive de alquiler el [42] %.']},
    {t:'choice', q:'¿Qué es mayor: el 10 % de 300 o el 50 % de 50?', a:'El 10 % de 300', w:['El 50 % de 50','Son iguales'], info:'10 % de 300 = 30 y 50 % de 50 = 25.'},
    {t:'num', q:'Calcula mentalmente.', lines:['50 % de 90 = [45]','10 % de 70 = [7]','25 % de 40 = [10]']},
  ]
},
{
  id: 'aumentos', num: 4, title: 'Aumentos y descuentos',
  hint: 'Calcula el porcentaje del precio inicial. En un descuento, réstalo; en un aumento (IVA, intereses), súmalo.',
  questions: [
    {t:'num', paper:true, q:'Tienes 60 puntos y te aumentan un 15 % por resolver el enigma sin errores.', lines:['Aumento: [9] puntos.','Puntuación final: [69] puntos.']},
    {t:'num', paper:true, q:'Tienes 60 puntos y te descuentan un 10 % por un error.', lines:['Descuento: [6] puntos.','Puntuación final: [54] puntos.']},
    {t:'num', paper:true, q:'Una mochila de 42 € tiene un 5 % de descuento.', lines:['Descuento: [2,10] €','Precio final: [39,90] €']},
    {t:'num', paper:true, q:'Un altavoz de 34 € tiene un 10 % de descuento.', lines:['Descuento: [3,40] €','Precio final: [30,60] €']},
    {t:'num', paper:true, q:'Un maletín de pintura de 86,50 € está rebajado un 50 %.', lines:['Precio final: [43,25] €']},
    {t:'num', paper:true, q:'Calcula el precio final.', lines:['Peluche de 30 € con un 50 % → [15] €','Paraguas de 35 € con un 25 % → [26,25] €','Gorra de 15 € con un 10 % → [13,50] €']},
    {t:'choice', paper:true, q:'¿Qué oferta es más barata: un estuche de 130 € con un 10 % de descuento o uno de 180 € con un 40 %?', a:'El de 180 € con un 40 %: cuesta 108 €', w:['El de 130 € con un 10 %: cuesta 117 €','Cuestan lo mismo'],
      info:'130 − 13 = 117 € y 180 − 72 = 108 €.'},
    {t:'num', paper:true, q:'El IVA se suma al precio. Calcula el precio final.', lines:['Gafas de 135 € con IVA del 10 % → [148,50] €','Barra de pan de 1 € con IVA del 4 % → [1,04] €']},
    {t:'num', paper:true, q:'Un ordenador cuesta 830 € más un 21 % de IVA.', lines:['IVA: [174,30] €','Precio final: [1 004,30] €']},
    {t:'num', paper:true, q:'Kevin paga una tableta de 435 € a plazos, con un interés del 10 %. ¿Cuánto pagará en total?', lines:['Interés: [43,50] €','Total: [478,50] €']},
    {t:'num', paper:true, q:'Una clase leía 10 horas a la semana y ha aumentado ese tiempo un 15 %. ¿Cuántas horas lee ahora?', lines:['Ahora lee [11,5] horas.'], info:'15 % de 10 = 1,5 horas → 10 + 1,5 = 11,5 horas (11 h y media).'},
    {t:'fill', q:'Completa.', text:'En un descuento, se [resta] la cantidad al precio inicial. En un aumento, como el IVA, se [suma].', extra:['multiplica','divide']},
    {t:'choice', q:'¿Qué significa IVA?', a:'Impuesto del Valor Añadido', w:['Interés de Venta Anual','Importe de Ventas Aplazadas','Índice de Valor Actual']},
    {t:'num', paper:true, q:'Una manta de 92 € tiene un 21 % de IVA. ¿Cuál es el precio final?', lines:['Precio final: [111,32] €']},
    {t:'num', paper:true, q:'Un electrodoméstico de 465 € está rebajado un 25 %. ¿Cuál es el precio final?', lines:['Precio final: [348,75] €']},
    {t:'num', paper:true, q:'Un abrigo rebajado un 50 % cuesta 24 €. ¿Cuánto costaba al principio?', lines:['Costaba [48] €.'], info:'Si el 50 % (la mitad) son 24 €, el total es el doble.'},
    {t:'classify', q:'¿Es un aumento o un descuento?', bins:['Aumento (se suma)','Descuento (se resta)'], items:[['El IVA',0],['Los intereses de un pago a plazos',0],['Las rebajas',1],['Una oferta del 20 %',1]]},
    {t:'tf', q:'Rebajar un precio significa hacerle un descuento.', a:true},
  ],
  exam: [
    {t:'num', paper:true, q:'Unas zapatillas de 60 € están rebajadas un 20 %.', lines:['Descuento: [12] €','Precio final: [48] €']},
    {t:'num', paper:true, q:'Una camiseta de 25 € tiene un 10 % de descuento.', lines:['Precio final: [22,50] €']},
    {t:'num', paper:true, q:'Un libro de 18 € más un 4 % de IVA.', lines:['IVA: [0,72] €','Precio final: [18,72] €']},
    {t:'num', paper:true, q:'Una bici de 200 € más un 21 % de IVA.', lines:['Precio final: [242] €']},
    {t:'num', paper:true, q:'Tienes 80 puntos y te aumentan un 25 %.', lines:['Puntuación final: [100] puntos.']},
    {t:'num', paper:true, q:'Un patinete de 150 € se paga a plazos con un 10 % de interés. ¿Cuánto se paga en total?', lines:['Total: [165] €']},
    {t:'choice', paper:true, q:'¿Qué oferta es más barata: 50 € con un 20 % de descuento o 60 € con un 50 %?', a:'60 € con un 50 %: cuesta 30 €', w:['50 € con un 20 %: cuesta 40 €','Cuestan lo mismo']},
    {t:'num', paper:true, q:'Un juego rebajado un 50 % cuesta 15 €. ¿Cuánto costaba antes?', lines:['Costaba [30] €.']},
    {t:'classify', q:'¿Es un aumento o un descuento?', bins:['Aumento (se suma)','Descuento (se resta)'], items:[['Le suman el IVA',0],['Le cobran intereses',0],['Está de rebajas',1],['Tiene un 15 % menos',1]]},
    {t:'choice', q:'Un precio de 40 € sube un 10 %. ¿Cuánto cuesta ahora?', a:'44 €', w:['50 €','36 €','40,10 €']},
    {t:'choice', q:'Un precio de 40 € baja un 10 %. ¿Cuánto cuesta ahora?', a:'36 €', w:['30 €','44 €','39,90 €']},
    {t:'tf', q:'El IVA hace que el precio final sea mayor que el precio inicial.', a:true},
    {t:'num', paper:true, q:'Un equipo entrenaba 8 horas a la semana y aumenta el tiempo un 25 %. ¿Cuántas horas entrena ahora?', lines:['Entrena [10] horas.']},
    {t:'fill', q:'Completa.', text:'Para calcular el precio final con un descuento, calculo el porcentaje del precio [inicial] y se lo [resto].', extra:['final','sumo']},
    {t:'num', paper:true, q:'Una tablet de 300 € está rebajada un 15 %. ¿Cuál es el precio final?', lines:['Precio final: [255] €']},
  ]
},
{
  id: 'escala', num: 5, title: 'La escala',
  hint: 'Escala 1 : 50 → 1 cm del plano son 50 cm de la realidad. Multiplica la medida del plano por 50.',
  questions: [
    {t:'fill', q:'Completa.', text:'La escala 1 : 50 significa que 1 cm en el plano son [50] cm en la realidad. La escala indica la relación entre las longitudes del [plano] y las reales.', extra:['5','dibujo']},
    {t:'num', paper:true, q:'En un plano a escala 1 : 50, el salón mide 6 cm de ancho y 9 cm de largo. ¿Cuánto mide de verdad?', lines:['Ancho: [300] cm = [3] m','Largo: [450] cm = [4,5] m']},
    {t:'match', q:'Une cada escala con lo que significa.', pairs:[['1 : 100','1 cm son 1 m'],['1 : 3 000','1 cm son 30 m'],['1 : 50 000','1 cm son 500 m'],['1 : 100 000','1 cm son 1 km']]},
    {t:'num', paper:true, q:'Un parque rectangular mide en el plano 5,5 cm por 2,9 cm. La escala es 1 : 1 000.', lines:['Largo real: [55] m','Ancho real: [29] m','Perímetro real: [168] m']},
    {t:'num', paper:true, q:'En un mapa a escala 1 : 50 000, dos pueblos están a 8 cm. ¿Qué distancia real hay?', lines:['Hay [4] km.'], info:'8 × 50 000 = 400 000 cm = 4 000 m = 4 km.'},
    {t:'choice', q:'En una escala gráfica, cada tramo de 1 cm vale 5 km. ¿Qué escala numérica es?', a:'1 : 500 000', w:['1 : 5 000 000','1 : 5 000','1 : 50'], info:'5 km = 500 000 cm.'},
    {t:'match', q:'Une cada escala gráfica (lo que vale 1 cm) con su escala numérica.', pairs:[['1 cm = 5 km','1 : 500 000'],['1 cm = 10 km','1 : 1 000 000'],['1 cm = 20 km','1 : 2 000 000']]},
    {t:'num', paper:true, q:'En un croquis, 1 cm son 1 km. Del refugio al lago hay 5 cm y del lago a la montaña, 2,3 cm.', lines:['Refugio–lago: [5] km','Lago–montaña: [2,3] km']},
    {t:'num', paper:true, q:'Si en ese croquis 1 cm fueran 5 km:', lines:['Refugio–lago (5 cm): [25] km','Lago–montaña (2,3 cm): [11,5] km']},
    {t:'num', paper:true, q:'En un mapa, cada tramo de la escala gráfica son 200 km. De Madrid a Lisboa hay 3 tramos y de Madrid a Sevilla, 2,5.', lines:['Madrid–Lisboa: [600] km','Madrid–Sevilla: [500] km']},
    {t:'num', q:'¿Qué distancia real es 1 cm en cada escala? Escríbela en metros.', lines:['1 : 10 000 → [100] m','1 : 100 000 → [1 000] m','1 : 1 000 000 → [10 000] m']},
    {t:'num', q:'En un plano a escala 1 : 100, ¿cuántos centímetros reales son 2 cm?', lines:['Son [200] cm reales.']},
    {t:'num', paper:true, q:'Un cuadrado de 50 cm de lado está dibujado a escala 1 : 10. ¿Cuánto mide el lado en la realidad?', lines:['[500] cm, es decir, [5] m.']},
    {t:'choice', q:'¿Qué escala es la más adecuada para dibujar el plano de tu clase en un folio?', a:'1 : 50', w:['1 : 1 000 000','1 : 2','1 : 50 000 000'], info:'Con 1 : 50, un aula de 8 m ocupa 16 cm en el papel.'},
    {t:'tf', q:'La escala permite representar distancias muy grandes en un tamaño más pequeño.', a:true},
  ],
  exam: [
    {t:'num', paper:true, q:'En un plano a escala 1 : 50, una habitación mide 8 cm de largo y 6 cm de ancho. ¿Cuánto mide de verdad?', lines:['Largo: [4] m','Ancho: [3] m']},
    {t:'match', q:'Une cada escala con lo que significa.', pairs:[['1 : 200','1 cm son 2 m'],['1 : 1 000','1 cm son 10 m'],['1 : 10 000','1 cm son 100 m'],['1 : 1 000 000','1 cm son 10 km']]},
    {t:'num', paper:true, q:'En un mapa a escala 1 : 100 000, dos ciudades están a 6 cm. ¿Qué distancia real hay?', lines:['Hay [6] km.']},
    {t:'num', paper:true, q:'En un mapa a escala 1 : 200 000, un río mide 7,5 cm. ¿Cuántos km mide en la realidad?', lines:['Mide [15] km.']},
    {t:'choice', q:'En una escala gráfica, 1 cm vale 20 km. ¿Qué escala numérica es?', a:'1 : 2 000 000', w:['1 : 20 000 000','1 : 20 000','1 : 200']},
    {t:'num', paper:true, q:'Un patio rectangular mide en el plano 4 cm por 3 cm, a escala 1 : 500.', lines:['Largo real: [20] m','Ancho real: [15] m','Perímetro real: [70] m']},
    {t:'num', paper:true, q:'En un croquis, 1 cm son 2 km. Dos pueblos están a 4,5 cm. ¿Qué distancia real hay?', lines:['Hay [9] km.']},
    {t:'choice', q:'¿Qué significa la escala 1 : 25?', a:'Que 1 cm del dibujo son 25 cm reales', w:['Que 25 cm del dibujo son 1 cm real','Que el dibujo mide 25 cm','Que 1 m del dibujo son 25 m']},
    {t:'tf', q:'Con una escala 1 : 100, un objeto de 3 cm en el plano mide 3 m en la realidad.', a:true},
    {t:'num', q:'En un plano a escala 1 : 20, ¿cuántos cm reales son 4 cm?', lines:['Son [80] cm.']},
    {t:'choice', q:'¿Qué escala usarías para el mapa de España en una hoja?', a:'1 : 5 000 000', w:['1 : 50','1 : 2','1 : 100']},
    {t:'fill', q:'Completa.', text:'Para pasar una medida del plano a la realidad, se [multiplica] por el número de la escala. Por ejemplo, con 1 : 50, 2 cm son [100] cm.', extra:['divide','52']},
    {t:'num', paper:true, q:'Cada tramo de una escala gráfica son 50 km. Entre dos ciudades hay 4 tramos.', lines:['Hay [200] km.']},
    {t:'num', q:'¿Qué distancia real es 1 cm en cada escala? Escríbela en metros.', lines:['1 : 5 000 → [50] m','1 : 20 000 → [200] m']},
    {t:'choice', q:'¿Qué indica una escala?', a:'La relación entre las longitudes de un plano o mapa y las reales', w:['El tamaño del papel','La altura de las montañas','El norte del mapa']},
  ]
},
{
  id: 'esquema', num: 6, title: 'Lo resuelvo sin problema: hago un esquema', peso: 0.4,
  hint: 'Dibuja dos círculos que se cruzan: en el centro van los que hacen las dos cosas. Resta, suma y compara con el 100 %.',
  questions: [
    {t:'num', paper:true, q:'El 56 % de la clase estudia con ordenador y el 20 %, con tableta. El 7 % usa los dos.', lines:['Solo ordenador: [49] %','Solo tableta: [13] %','Ni ordenador ni tableta: [31] %'],
      info:'56 − 7 = 49 · 20 − 7 = 13 · 100 − (49 + 13 + 7) = 31.'},
    {t:'num', paper:true, q:'El 40 % de un país habla francés y el 16 %, alemán. El 5 % habla los dos.', lines:['Solo francés: [35] %','Solo alemán: [11] %','Ni francés ni alemán: [49] %']},
    {t:'num', paper:true, q:'El 60 % de la clase juega al fútbol y el 30 %, al baloncesto. El 10 % juega a los dos.', lines:['Solo fútbol: [50] %','Solo baloncesto: [20] %','Ninguno de los dos: [20] %']},
    {t:'order', q:'Ordena los pasos para resolver un problema con un esquema de dos círculos.', steps:['Dibujo dos círculos que se cruzan','Pongo en el centro el porcentaje que hace las dos cosas','Resto ese porcentaje a cada grupo','Sumo todo y lo resto del 100 %','Compruebo que todo suma 100 %']},
    {t:'tf', q:'Si los puntos de una gráfica forman una línea recta que sale del 0, las magnitudes son proporcionales.', a:true},
    {t:'order', q:'Ordena los pasos para saber con una gráfica si dos magnitudes son proporcionales.', steps:['Observo los datos de la tabla','Dibujo unos ejes de coordenadas','Represento cada pareja de datos como un punto','Uno los puntos con una regla','Si forman una línea recta, son proporcionales']},
    {t:'choice', q:'En un esquema de dos círculos, ¿qué va en la zona donde se cruzan?', a:'Lo que cumplen las dos cosas a la vez', w:['Lo que no cumple ninguna','El total','Solo los de un grupo']},
    {t:'num', paper:true, q:'El 45 % lee cómics y el 35 % lee novelas. El 15 % lee las dos cosas. ¿Qué porcentaje no lee ni cómics ni novelas?', lines:['No lee ninguna de las dos: [35] %'], info:'Solo cómics 30, solo novelas 20, las dos 15 → 65 → 100 − 65 = 35.'},
  ],
  exam: [
    {t:'num', paper:true, q:'El 70 % de un grupo tiene perro y el 20 %, gato. El 10 % tiene los dos.', lines:['Solo perro: [60] %','Solo gato: [10] %','Ninguno: [20] %']},
    {t:'num', paper:true, q:'El 50 % toca la flauta y el 25 %, la guitarra. El 5 % toca las dos.', lines:['Ni flauta ni guitarra: [30] %']},
    {t:'choice', q:'¿Son proporcionales los datos de esta gráfica?', vis:GRAF([[2, 3], [4, 6], [6, 9], [8, 12]], 8, 12, 'Horas', 'Kilómetros', true),
      a:'Sí: los puntos forman una línea recta que sale del 0', w:['No: los puntos no están alineados']},
    {t:'tf', q:'En un problema de porcentajes con dos grupos, todo junto debe sumar el 100 %.', a:true},
    {t:'num', paper:true, q:'El 30 % hace natación y el 40 %, judo. El 10 % hace las dos cosas. ¿Qué porcentaje no hace ninguna?', lines:['No hace ninguna: [40] %']},
  ]
},
];

/* Ficha de clase (como «¿Qué he aprendido?»): preguntas fijas, con nota. sec = apartado */
const FICHAS_DATA = [
  [
    {sec:'proporcionales', t:'classify', q:'¿Son magnitudes proporcionales?', bins:['Sí','No'], items:[['Los litros de leche y el número de batidos',0],['Las horas de estudio y la nota del examen',1]]},
    {sec:'proporcionales', t:'num', q:'Completa la tabla de proporcionalidad.', lines:['1 → 12','2 → [24]','5 → [60]','9 → [108]']},
    {sec:'unidad', t:'num', paper:true, q:'Cuatro entradas de cine cuestan 26 €. Reduce a la unidad.', lines:['1 entrada → [6,50] €','5 entradas → [32,50] €']},
    {sec:'unidad', t:'num', paper:true, q:'Una cuña de 850 g de queso cuesta 8,50 €. Con la regla de tres, ¿cuánto cuesta una de 625 g?', lines:['Cuesta [6,25] €.']},
    {sec:'porcentajes', t:'num', q:'Calcula mentalmente.', lines:['8 % de 300 = [24]','30 % de 200 = [60]','14 % de 100 = [14]','10 % de 500 = [50]']},
    {sec:'aumentos', t:'num', paper:true, q:'Calcula el precio final.', lines:['Manta de 92 € + 21 % de IVA → [111,32] €','Electrodoméstico de 465 € rebajado un 25 % → [348,75] €']},
    {sec:'escala', t:'num', paper:true, q:'En un mapa a escala 1 : 50 000, dos pueblos están a 8 cm. ¿Qué distancia real hay?', lines:['Hay [4] km.']},
  ],
];
