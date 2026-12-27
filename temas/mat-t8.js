/* =====================================================================
   DATOS DEL TEMA  ·  Matemáticas 6º · Tema 8 · Ángulos
   ---------------------------------------------------------------------
   Tipos de pregunta: choice, multi, tf, tflist, classify, match, order,
   fill, num (teclado numérico: los huecos son solo números), write, spot.
   Notación: ° grados, ′ minutos, ″ segundos (en el libro: ' y '').
   Campos opcionales: hint, info, vis, paper. Apartados: peso, exam:[…].
   El cálculo mental (series adaptativas) lo pone el motor.
   ===================================================================== */
const CONFIG = {
  clave: 'rep6_mat_t8',
  asignatura: 'Matemáticas', curso: '6º de Primaria', tema: 8,
  titulo: 'Ángulos',
  sub: 'Clasificar ángulos por su amplitud y su posición, bisectriz, grados, minutos y segundos, y sumar y restar ángulos y tiempos.',
  hero: '∠',
  ronda: 6,
  examenes: 5,
};

/* ---- Dibujos ---- */
/* Un ángulo de «g» grados (no se escribe la medida) */
const ANG = g => { const R = 150, x0 = g > 100 ? 190 : 50, y0 = 165, a = g * Math.PI / 180;
  const ex = (x0 + R * Math.cos(a)).toFixed(1), ey = (y0 - R * Math.sin(a)).toFixed(1);
  const ax = (x0 + 38 * Math.cos(a)).toFixed(1), ay = (y0 - 38 * Math.sin(a)).toFixed(1);
  return `<svg class="fig" viewBox="0 0 360 180" width="380" role="img" aria-label="Un ángulo">
    <path class="f-on" d="M${x0} ${y0} L${x0 + 38} ${y0} A38 38 0 ${g > 180 ? 1 : 0} 0 ${ax} ${ay} Z"/>
    <line class="deco" x1="${x0}" y1="${y0}" x2="${x0 + R}" y2="${y0}" style="stroke-width:3"/>
    <line class="deco" x1="${x0}" y1="${y0}" x2="${ex}" y2="${ey}" style="stroke-width:3"/>
    <circle cx="${x0}" cy="${y0}" r="4" class="f-on"/></svg>`; };
/* Dos rectas que se cortan: ángulos Â, B̂, Ĉ y D̂ para tocar (θ = medida de Â) */
const CRUZ = (th = 60, tocar = true) => { const C = [170, 110], R = 92, rad = d => d * Math.PI / 180;
  const P = (d, r) => `${(C[0] + r * Math.cos(rad(d))).toFixed(1)} ${(C[1] - r * Math.sin(rad(d))).toFixed(1)}`;
  const sec = (d0, d1, id) => `<path class="f-off" d="M${C[0]} ${C[1]} L${P(d0, R)} A${R} ${R} 0 0 0 ${P(d1, R)} Z"${tocar ? ` data-z="${id}" aria-label="Ángulo ${id}"` : ''}/>`;
  const txt = (d, l) => `<text x="${(C[0] + 52 * Math.cos(rad(d))).toFixed(1)}" y="${(C[1] - 52 * Math.sin(rad(d)) + 6).toFixed(1)}" text-anchor="middle">${l}</text>`;
  return `<svg class="fig" viewBox="0 0 340 220" width="400" role="${tocar ? 'group' : 'img'}" aria-label="Dos rectas que se cortan">
    ${sec(0, th, 'A')}${sec(th, 180, 'B')}${sec(180, 180 + th, 'C')}${sec(180 + th, 360, 'D')}
    <line class="deco" x1="${C[0] - 120}" y1="${C[1]}" x2="${C[0] + 120}" y2="${C[1]}" style="stroke-width:3"/>
    <line class="deco" x1="${(C[0] - 120 * Math.cos(rad(th))).toFixed(1)}" y1="${(C[1] + 120 * Math.sin(rad(th))).toFixed(1)}" x2="${(C[0] + 120 * Math.cos(rad(th))).toFixed(1)}" y2="${(C[1] - 120 * Math.sin(rad(th))).toFixed(1)}" style="stroke-width:3"/>
    ${txt(th / 2, 'Â')}${txt(90 + th / 2, 'B̂')}${txt(180 + th / 2, 'Ĉ')}${txt(270 + th / 2, 'D̂')}</svg>`; };

const UNITS = [
{
  id: 'amplitud', num: 1, title: 'Clasifico ángulos según su amplitud',
  hint: 'Agudo: menos de 90°. Recto: 90°. Obtuso: más de 90°. Llano: 180°. Completo: 360°.',
  questions: [
    {t:'choice', q:'¿Cómo es este ángulo según su amplitud?', vis:ANG(45), a:'Agudo', w:['Recto','Obtuso','Llano']},
    {t:'choice', q:'¿Cómo es este ángulo según su amplitud?', vis:ANG(90), a:'Recto', w:['Agudo','Obtuso','Llano']},
    {t:'choice', q:'¿Cómo es este ángulo según su amplitud?', vis:ANG(135), a:'Obtuso', w:['Agudo','Recto','Llano']},
    {t:'choice', q:'¿Cómo es este ángulo según su amplitud?', vis:ANG(180), a:'Llano', w:['Recto','Obtuso','Completo']},
    {t:'match', q:'Une cada tipo de ángulo con su medida.', pairs:[['Recto','90°'],['Agudo','Menos de 90°'],['Obtuso','Más de 90° (y menos de 180°)'],['Llano','180°'],['Completo','360°']]},
    {t:'classify', q:'Clasifica estos ángulos según su amplitud.', bins:['Agudo','Recto','Obtuso'], items:[['35°',0],['60°',0],['89°',0],['90°',1],['118°',2],['155°',2]]},
    {t:'fill', q:'Completa.', text:'Los elementos de un ángulo son el [vértice], los [lados] y la [amplitud].', extra:['radio','centro']},
    {t:'fill', q:'Completa.', text:'El vértice es el [punto] donde se cortan los lados. Los lados son dos [semirrectas]. La amplitud es la [abertura] de los lados.', extra:['curvas','longitud']},
    {t:'classify', q:'¿Son complementarios o suplementarios?', bins:['Complementarios (suman 90°)','Suplementarios (suman 180°)'],
      items:[['50° y 40°',0],['70° y 20°',0],['45° y 45°',0],['60° y 120°',1],['90° y 90°',1],['165° y 15°',1]]},
    {t:'num', q:'Calcula sin transportador.', lines:['Â y B̂ son complementarios. Si Â = 35°, B̂ = [55]°','Ĉ y D̂ son suplementarios. Si Ĉ = 115°, D̂ = [65]°']},
    {t:'num', q:'Calcula.', lines:['Dos ángulos complementarios e iguales miden [45]° cada uno.','Dos ángulos suplementarios e iguales miden [90]° cada uno.']},
    {t:'num', q:'Calcula.', lines:['El complementario de 60° mide [30]°.','El suplementario de 70° mide [110]°.','El suplementario de 140° mide [40]°.']},
    {t:'choice', q:'¿Cómo se coloca el transportador para medir un ángulo?', a:'Con el centro sobre el vértice y la línea del 0 sobre uno de los lados', w:['Con el 90 sobre el vértice','En cualquier sitio del ángulo','Con el borde curvo sobre un lado']},
    {t:'write', q:'Completa: la unidad que usamos para medir ángulos es el grado…', a:['sexagesimal']},
    {t:'tf', q:'Dos ángulos agudos siempre son complementarios.', a:false, info:'15° y 30° son agudos, pero suman 45°, no 90°.'},
    {t:'tf', q:'Un ángulo obtuso y otro agudo siempre son suplementarios.', a:false, info:'95° y 30° suman 125°, no 180°.'},
    {t:'multi', q:'¿Qué ángulos son obtusos? Marca todos.', a:['100°','135°','170°'], w:['90°','45°','180°']},
  ],
  exam: [
    {t:'choice', q:'Observa el ángulo. ¿Cómo es según su amplitud?', vis:ANG(30), a:'Agudo', w:['Recto','Obtuso','Llano']},
    {t:'choice', q:'Observa el ángulo. ¿Cómo es según su amplitud?', vis:ANG(120), a:'Obtuso', w:['Agudo','Recto','Llano']},
    {t:'choice', q:'Observa el ángulo. ¿Cómo es según su amplitud?', vis:ANG(70), a:'Agudo', w:['Recto','Obtuso','Completo']},
    {t:'match', q:'Une cada medida con su tipo de ángulo.', pairs:[['180°','Llano'],['360°','Completo'],['90°','Recto'],['30°','Agudo']]},
    {t:'classify', q:'Clasifica estos ángulos según su amplitud.', bins:['Agudo','Recto','Obtuso'], items:[['15°',0],['75°',0],['90°',1],['91°',2],['150°',2]]},
    {t:'classify', q:'¿Son complementarios o suplementarios?', bins:['Complementarios','Suplementarios'], items:[['30° y 60°',0],['10° y 80°',0],['100° y 80°',1],['135° y 45°',1]]},
    {t:'num', q:'Calcula sin transportador.', lines:['Â y B̂ son complementarios. Si Â = 25°, B̂ = [65]°','Ĉ y D̂ son suplementarios. Si Ĉ = 140°, D̂ = [40]°']},
    {t:'num', q:'Calcula.', lines:['El complementario de 75° mide [15]°.','El suplementario de 35° mide [145]°.']},
    {t:'fill', q:'Completa.', text:'Dos ángulos son [complementarios] si suman 90° y [suplementarios] si suman 180°.', extra:['opuestos','adyacentes']},
    {t:'tf', q:'Un ángulo recto mide 90°.', a:true},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['Un ángulo obtuso mide más de 90°.', true],['Un ángulo llano mide 360°.', false],['El vértice es el punto donde se cortan los lados.', true]]},
    {t:'choice', q:'Dos ángulos suplementarios no pueden ser los dos agudos porque…', a:'dos ángulos menores de 90° suman menos de 180°', w:['los agudos no se pueden sumar','siempre suman 90°','los agudos miden más de 90°']},
    {t:'multi', q:'¿Qué ángulos son agudos? Marca todos.', a:['20°','45°','89°'], w:['90°','120°','180°']},
    {t:'write', q:'¿Cómo se llama el instrumento que usamos para medir ángulos?', a:['transportador','el transportador','transportador de ángulos']},
    {t:'choice', q:'¿Cuánto mide un ángulo completo?', a:'360°', w:['180°','90°','100°']},
  ]
},
{
  id: 'posicion', num: 2, title: 'Ángulos según su posición y bisectriz',
  hint: 'Consecutivos: vértice y un lado en común. Adyacentes: consecutivos que suman 180°. Opuestos por el vértice: son iguales.',
  questions: [
    {t:'fill', q:'Completa.', text:'Los ángulos [consecutivos] tienen el vértice y un lado en común. Los consecutivos que suman 180° se llaman [adyacentes].', extra:['opuestos','complementarios']},
    {t:'fill', q:'Completa.', text:'Los ángulos opuestos por el vértice tienen el vértice común y sus lados son la [prolongación] de los del otro. Siempre son [iguales].', extra:['mitad','distintos']},
    {t:'spot', q:'Toca el ángulo opuesto por el vértice a Â.', svg:CRUZ(60), a:'C'},
    {t:'spot', q:'Toca los dos ángulos adyacentes a Â.', svg:CRUZ(60), a:['B','D']},
    {t:'num', q:'Dos rectas se cortan y Â mide 60°. ¿Cuánto miden los demás?', vis:CRUZ(60, false), lines:['B̂ = [120]°','Ĉ = [60]°','D̂ = [120]°'],
      hint:'Â y B̂ son adyacentes (suman 180°). Â y Ĉ son opuestos por el vértice (son iguales).'},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['Todos los ángulos adyacentes son consecutivos.', true],['Los ángulos opuestos por el vértice son iguales.', true],
      ['Si dos ángulos adyacentes son iguales, los dos son rectos.', true],['Dos ángulos adyacentes pueden ser los dos agudos.', false]]},
    {t:'num', q:'Calcula.', lines:['Â y B̂ son adyacentes. Si Â = 60°, B̂ = [120]°','Ĉ y D̂ son opuestos por el vértice. Si Ĉ = 30°, D̂ = [30]°']},
    {t:'num', q:'Dos rectas se cortan. Uno de los ángulos mide 135°. ¿Cuánto miden los otros tres?', lines:['Su adyacente: [45]°','Su opuesto por el vértice: [135]°','El otro: [45]°']},
    {t:'fill', q:'Completa.', text:'La [bisectriz] de un ángulo es la semirrecta que pasa por su vértice y lo divide en dos ángulos [iguales].', extra:['mediatriz','distintos']},
    {t:'num', q:'Trazas la bisectriz. ¿Cuánto mide cada ángulo que se forma?', lines:['De un ángulo de 100° → [50]°','De un ángulo de 90° → [45]°','De un ángulo de 120° → [60]°']},
    {t:'order', q:'Ordena los pasos para trazar la bisectriz con compás.', steps:['Pincho el compás en el vértice y trazo un arco que corte los dos lados','Desde cada punto de corte, con la misma abertura, trazo otro arco','Con la regla, trazo la recta que pasa por el vértice y por el punto donde se cortan los arcos']},
    {t:'choice', q:'¿Cómo son los dos ángulos que forma la bisectriz?', a:'Consecutivos e iguales', w:['Opuestos por el vértice','Adyacentes y distintos','Complementarios siempre']},
    {t:'tf', q:'Dos ángulos adyacentes no pueden ser los dos agudos.', a:true, info:'Tienen que sumar 180°, y dos agudos suman menos.'},
    {t:'choice', q:'Dos ángulos de 90° adyacentes forman entre los dos…', a:'un ángulo llano', w:['un ángulo completo','un ángulo recto','un ángulo agudo']},
    {t:'classify', q:'En la figura de dos rectas que se cortan, ¿cómo son estos pares?', bins:['Adyacentes','Opuestos por el vértice'], items:[['Â y B̂',0],['B̂ y Ĉ',0],['Ĉ y D̂',0],['Â y Ĉ',1],['B̂ y D̂',1]]},
  ],
  exam: [
    {t:'spot', q:'Toca el ángulo opuesto por el vértice a B̂.', svg:CRUZ(50), a:'D'},
    {t:'spot', q:'Toca los dos ángulos adyacentes a Ĉ.', svg:CRUZ(50), a:['B','D']},
    {t:'num', q:'Dos rectas se cortan y Â mide 50°. ¿Cuánto miden los demás?', vis:CRUZ(50, false), lines:['B̂ = [130]°','Ĉ = [50]°','D̂ = [130]°']},
    {t:'num', q:'Calcula.', lines:['Â y B̂ son adyacentes. Si Â = 75°, B̂ = [105]°','Ĉ y D̂ son opuestos por el vértice. Si Ĉ = 110°, D̂ = [110]°']},
    {t:'num', q:'Trazas la bisectriz. ¿Cuánto mide cada ángulo que se forma?', lines:['De 80° → [40]°','De 150° → [75]°','De 180° → [90]°']},
    {t:'match', q:'Une cada posición con su definición.', pairs:[['Consecutivos','Tienen el vértice y un lado en común'],['Adyacentes','Son consecutivos y suman 180°'],['Opuestos por el vértice','Sus lados son la prolongación de los del otro']]},
    {t:'tf', q:'Los ángulos opuestos por el vértice miden lo mismo.', a:true},
    {t:'tf', q:'Si dos ángulos son adyacentes, ninguno de los dos puede medir 180°.', a:true, info:'Los dos juntos suman 180°, así que cada uno mide menos.'},
    {t:'choice', q:'¿Qué es la bisectriz de un ángulo?', a:'La semirrecta que lo divide en dos ángulos iguales', w:['El lado más largo del ángulo','La recta que pasa por el centro del transportador','Un ángulo de 90°']},
    {t:'fill', q:'Completa.', text:'Todos los ángulos [adyacentes] son consecutivos, pero no todos los [consecutivos] son adyacentes.', extra:['opuestos','iguales']},
    {t:'classify', q:'¿Cómo son estos pares de ángulos?', bins:['Adyacentes','Opuestos por el vértice'], items:[['Suman 180° y comparten un lado',0],['Son iguales y solo comparten el vértice',1],['Uno de 40° y otro de 140°, juntos',0],['Dos de 70° enfrentados',1]]},
    {t:'choice', q:'Si dos ángulos adyacentes son iguales, ¿cuánto mide cada uno?', a:'90°', w:['45°','180°','60°']},
    {t:'num', q:'Dos rectas se cortan. Uno de los ángulos mide 90°. ¿Cuánto miden los otros tres?', lines:['[90]°, [90]° y [90]°']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['Dos ángulos consecutivos tienen un lado en común.', true],['La bisectriz de 60° forma dos ángulos de 20°.', false],['Dos adyacentes pueden ser uno agudo y otro obtuso.', true]]},
    {t:'order', q:'Ordena cómo se traza la bisectriz.', steps:['Arco con centro en el vértice','Dos arcos desde los puntos de corte, con la misma abertura','Recta del vértice al cruce de los arcos']},
  ]
},
{
  id: 'sexagesimal', num: 3, title: 'Grados, minutos y segundos',
  hint: '1° = 60′ y 1′ = 60″. Por eso 1° = 3 600″. Hacia una unidad menor, multiplica por 60; hacia una mayor, divide entre 60.',
  questions: [
    {t:'fill', q:'Completa.', text:'1 grado son [60] minutos y 1 minuto son 60 segundos. Las unidades aumentan y disminuyen de [60] en 60: es el sistema [sexagesimal].', extra:['100','decimal']},
    {t:'match', q:'Une cada unidad con su símbolo.', pairs:[['grado','°'],['minuto','′'],['segundo','″']]},
    {t:'num', q:'Transforma.', lines:['2° = [120]′','10′ = [600]″','5° = [18 000]″','420′ = [7]°']},
    {t:'choice', q:'¿Qué operación haces para pasar de grados a segundos?', a:'Multiplicar por 3 600', w:['Multiplicar por 60','Dividir entre 3 600','Multiplicar por 100']},
    {t:'choice', q:'¿Qué operación haces para pasar de segundos a grados?', a:'Dividir entre 3 600', w:['Dividir entre 60','Multiplicar por 3 600','Dividir entre 100']},
    {t:'num', paper:true, q:'Expresa en segundos.', lines:['1° 18′ 26″ = [4 706]″','2° 45′ 9″ = [9 909]″'], info:'1° 18′ 26″ = 3 600 + 1 080 + 26 = 4 706″.'},
    {t:'num', paper:true, q:'Expresa en segundos.', lines:['3° 37′ = [13 020]″','14′ 50″ = [890]″']},
    {t:'num', paper:true, q:'Expresa en grados, minutos y segundos.', lines:['8 375″ = [2]° [19]′ [35]″','90 560″ = [25]° [9]′ [20]″'], hint:'Divide entre 60: el resto son los segundos. Vuelve a dividir el cociente entre 60.'},
    {t:'num', paper:true, q:'Expresa de forma compleja.', lines:['43 540″ = [12]° [5]′ [40]″','5 620′ = [93]° [40]′']},
    {t:'order', q:'Ordena de mayor a menor amplitud.', steps:['87′ 3″','1° 25′ 93″','5 100″'], info:'87′ 3″ = 5 223″ · 1° 25′ 93″ = 5 193″ · 5 100″.'},
    {t:'classify', q:'¿Es agudo, recto u obtuso?', bins:['Agudo','Recto','Obtuso'], items:[['5 329′ 74″',0],['87° 178′ 120″',1],['87° 243′ 12″',2]],
      hint:'Pasa los minutos y segundos que sobren a grados.', info:'87° 178′ 120″ = 87° 180′ = 90°.'},
    {t:'num', paper:true, q:'¿Cuántos segundos son? ¿Qué observas?', lines:['1° 27′ 34″ = [5 254]″','1 h 27 min 34 s = [5 254] s'], info:'Ángulos y tiempo usan el mismo sistema sexagesimal.'},
    {t:'tf', q:'El sistema sexagesimal se usa para medir ángulos y también el tiempo.', a:true},
    {t:'num', q:'Escribe con números: setenta grados, diecisiete minutos y cuatro segundos.', lines:['[70]° [17]′ [4]″']},
    {t:'num', q:'Una rampa debe tener 750′ de inclinación. Pasa 12° 30′ a minutos.', lines:['12° 30′ = [750]′ (¡está bien construida!)']},
    {t:'classify', q:'¿Expresión compleja o incompleja?', bins:['Compleja (varias unidades)','Incompleja (una unidad)'], items:[['15° 10′ 30″',0],['3° 37′',0],['54 630″',1],['890″',1]]},
    {t:'num', q:'Expresa en segundos.', lines:['10° = [36 000]″','30° = [108 000]″']},
  ],
  exam: [
    {t:'num', q:'Transforma.', lines:['3° = [180]′','5′ = [300]″','2° = [7 200]″','300′ = [5]°']},
    {t:'num', paper:true, q:'Expresa en segundos.', lines:['3° 24′ 7″ = [12 247]″','34′ 23″ = [2 063]″']},
    {t:'num', paper:true, q:'Expresa en grados, minutos y segundos.', lines:['21 889″ = [6]° [4]′ [49]″','10 862″ = [3]° [1]′ [2]″']},
    {t:'num', paper:true, q:'Expresa en segundos.', lines:['62° 31′ 40″ = [225 100]″','18° 15′ 21″ = [65 721]″']},
    {t:'choice', q:'¿Cuántos segundos tiene un grado?', a:'3 600″', w:['60″','100″','360″']},
    {t:'match', q:'Une cada equivalencia.', pairs:[['1°','60′'],['1′','60″'],['2′','120″'],['2°','7 200″']]},
    {t:'choice', q:'¿Qué operación haces para pasar de minutos a segundos?', a:'Multiplicar por 60', w:['Dividir entre 60','Multiplicar por 3 600','Multiplicar por 100']},
    {t:'order', q:'Ordena de menor a mayor amplitud.', steps:['18° 15′ 21″','3 040′ 52″','62° 31′ 40″'], info:'65 721″ < 182 452″ < 225 100″.'},
    {t:'classify', q:'¿Expresión compleja o incompleja?', bins:['Compleja','Incompleja'], items:[['40° 12′',0],['2° 5′ 30″',0],['7 200″',1],['95′',1]]},
    {t:'num', q:'Escribe con números: ciento catorce grados y cincuenta y ocho segundos.', lines:['[114]° [58]″']},
    {t:'num', q:'Expresa en minutos.', lines:['30° = [1 800]′','2° 15′ = [135]′']},
    {t:'tf', q:'Para pasar de segundos a minutos se divide entre 60.', a:true},
    {t:'num', paper:true, q:'Pasa a grados y minutos.', lines:['250′ = [4]° [10]′']},
    {t:'choice', q:'¿Por qué se parece medir ángulos a medir el tiempo?', a:'Porque los dos usan el sistema sexagesimal (de 60 en 60)', w:['Porque los dos usan el metro','Porque los dos van de 10 en 10','No se parecen en nada']},
    {t:'num', q:'Expresa en segundos.', lines:['50° = [180 000]″']},
  ]
},
{
  id: 'sumar', num: 4, title: 'Sumo ángulos y tiempos',
  hint: 'Suma grados con grados, minutos con minutos y segundos con segundos. Si pasas de 60″, añade 1′; si pasas de 60′, añade 1°.',
  questions: [
    {t:'order', q:'Ordena los pasos para sumar ángulos.', steps:['Coloco y sumo grados, minutos y segundos por separado','Si los segundos llegan a 60 o más, los paso a minutos','Si los minutos llegan a 60 o más, los paso a grados','Escribo el resultado']},
    {t:'num', paper:true, q:'Suma.', lines:['13° 11′ 17″ + 6° 29′ 42″ = [19]° [40]′ [59]″']},
    {t:'num', paper:true, q:'Suma.', lines:['8° 41′ 30″ + 3° 6′ 50″ = [11]° [48]′ [20]″'], info:'11° 47′ 80″ → 80″ = 1′ 20″ → 11° 48′ 20″.'},
    {t:'num', paper:true, q:'Suma.', lines:['27° 9′ 52″ + 53° 18′ 26″ = [80]° [28]′ [18]″']},
    {t:'num', paper:true, q:'Suma.', lines:['20° 13′ 38″ + 49° 55′ 4″ = [70]° [8]′ [42]″'], info:'69° 68′ 42″ → 68′ = 1° 8′ → 70° 8′ 42″.'},
    {t:'num', paper:true, q:'Suma.', lines:['36° 34′ + 10° 5′ = [46]° [39]′','36° 34′ + 8° 26′ = [45]°','8° 26′ + 81° 34′ = [90]°']},
    {t:'tf', q:'Si cambias el orden en que sumas dos ángulos, el resultado es el mismo.', a:true},
    {t:'choice', q:'¿Cuál es el complementario de 45° 16′ 33″?', a:'44° 43′ 27″', w:['43° 43′ 27″','134° 43′ 27″'], info:'45° 16′ 33″ + 44° 43′ 27″ = 89° 59′ 60″ = 90°.'},
    {t:'choice', q:'¿Cuál es el suplementario de 45° 16′ 33″?', a:'134° 43′ 27″', w:['134° 44′ 27″','44° 43′ 27″']},
    {t:'num', paper:true, q:'Macarena tarda 4 min 12 s en ducharse y Cayetana, 2 min 40 s más que ella.', lines:['Cayetana tarda [6] min [52] s.','Las dos juntas tardan [11] min [4] s.']},
    {t:'num', paper:true, q:'Lolo va en tren 5 h 27 min y luego en autobús 34 min. ¿Cuánto tarda en total?', lines:['Tarda [6] h [1] min.']},
    {t:'num', paper:true, q:'Ana coge el tren a las 16:30 y el viaje dura 2 h 45 min. ¿A qué hora llega?', lines:['Llega a las [19] h [15] min.']},
    {t:'num', paper:true, q:'Suma.', lines:['22° 31′ 35″ + 21° 33′ 4″ = [44]° [4]′ [39]″','17° 45′ 25″ + 16° 30′ 37″ = [34]° [16]′ [2]″']},
    {t:'tf', q:'Los ángulos de un triángulo de 34° 13′ 42″, 34° 13′ 42″ y 111° 32′ 36″ suman 180°.', a:true, info:'68° 27′ 24″ + 111° 32′ 36″ = 179° 59′ 60″ = 180°.'},
  ],
  exam: [
    {t:'num', paper:true, q:'Suma.', lines:['25° 40′ 30″ + 14° 25′ 45″ = [40]° [6]′ [15]″']},
    {t:'num', paper:true, q:'Suma.', lines:['12° 15′ 20″ + 30° 30′ 30″ = [42]° [45]′ [50]″']},
    {t:'num', paper:true, q:'Suma.', lines:['45° 50′ + 20° 20′ = [66]° [10]′']},
    {t:'num', paper:true, q:'Suma.', lines:['33° 33′ 33″ + 22° 26′ 27″ = [56]°']},
    {t:'num', paper:true, q:'Suma.', lines:['10° 47′ 55″ + 5° 12′ 10″ = [16]° [0]′ [5]″']},
    {t:'num', paper:true, q:'Suma.', lines:['60° 30′ + 29° 30′ = [90]°']},
    {t:'num', paper:true, q:'Un vídeo dura 3 min 45 s y otro, 2 min 30 s. ¿Cuánto duran juntos?', lines:['[6] min [15] s']},
    {t:'num', paper:true, q:'Una excursión empieza a las 9 h 45 min y dura 1 h 30 min. ¿A qué hora termina?', lines:['A las [11] h [15] min.']},
    {t:'num', paper:true, q:'Comprueba si son complementarios.', lines:['43° 12′ 10″ + 46° 47′ 50″ = [90]°']},
    {t:'choice', q:'¿Cuál es el complementario de 30° 20′?', a:'59° 40′', w:['60° 20′','149° 40′','59° 20′']},
    {t:'num', paper:true, q:'Suma.', lines:['5 h 40 min + 1 h 35 min = [7] h [15] min']},
    {t:'tf', q:'Al sumar ángulos, 60″ se convierten en 1′.', a:true},
    {t:'order', q:'Ordena los pasos para sumar 8° 41′ 30″ + 3° 6′ 50″.', steps:['Sumo: 11° 47′ 80″','Paso 60″ a 1′: 11° 48′ 20″','Escribo el resultado']},
    {t:'choice', q:'¿Cuál es el suplementario de 100° 20′?', a:'79° 40′', w:['80° 20′','79° 20′','89° 40′']},
    {t:'num', paper:true, q:'Suma.', lines:['50° 25′ 40″ + 30° 34′ 20″ = [81]°']},
  ]
},
{
  id: 'restar', num: 5, title: 'Resto ángulos y tiempos',
  hint: 'Si arriba hay menos minutos o segundos que abajo, convierte 1° en 60′ (o 1′ en 60″) antes de restar.',
  questions: [
    {t:'num', paper:true, q:'Resta.', lines:['89° 56′ 17″ − 23° 20′ 15″ = [66]° [36]′ [2]″']},
    {t:'num', paper:true, q:'Resta.', lines:['48° 31′ 8″ − 6° 27′ 42″ = [42]° [3]′ [26]″'], info:'31′ 8″ = 30′ 68″ → 68″ − 42″ = 26″.'},
    {t:'num', paper:true, q:'Resta.', lines:['116° 7′ 43″ − 70° 10′ 31″ = [45]° [57]′ [12]″']},
    {t:'num', paper:true, q:'Resta.', lines:['90° 13′ 18″ − 50° 15′ 20″ = [39]° [57]′ [58]″']},
    {t:'num', paper:true, q:'Resta.', lines:['92° 5′ 44″ − 19° 7′ 15″ = [72]° [58]′ [29]″']},
    {t:'num', paper:true, q:'¿Qué ángulo falta?', lines:['110° 24′ 13″ + ? = 125° 2′ 52″ → ? = [14]° [38]′ [39]″']},
    {t:'num', paper:true, q:'Calcula.', lines:['El complementario de 45° 12′ = [44]° [48]′','El suplementario de 117° 3′ 11″ = [62]° [56]′ [49]″']},
    {t:'num', paper:true, q:'Los dos ángulos iguales de un triángulo isósceles miden 36° 25′. ¿Cuánto mide el tercero?', lines:['Mide [107]° [10]′.'], info:'180° − 72° 50′ = 107° 10′.'},
    {t:'num', paper:true, q:'Un huerto con forma de cuadrilátero tiene dos ángulos rectos y otro de 62° 7′ 44″. ¿Cuánto mide el cuarto?', lines:['Mide [117]° [52]′ [16]″.']},
    {t:'num', paper:true, q:'Una noria ha girado 246° 47′ 52″. ¿Cuánto le falta para completar una vuelta?', lines:['Le faltan [113]° [12]′ [8]″.']},
    {t:'num', paper:true, q:'Rebeca llega 18 min 26 s tarde a un entrenamiento de hora y media. ¿Cuánto entrenará?', lines:['Entrenará [1] h [11] min [34] s.']},
    {t:'num', paper:true, q:'Marcos tarda 58 min 27 s en hacer un bizcocho; 14 min 52 s son de preparación. ¿Cuánto tiempo está en el horno?', lines:['[43] min [35] s']},
    {t:'num', paper:true, q:'Marc sale de viaje a las 12 h 45 min y llega a las 16 h 33 min. ¿Cuánto ha durado el viaje?', lines:['[3] h [48] min']},
    {t:'fill', q:'Completa.', text:'La suma de los ángulos de un triángulo es [180]° y la de un cuadrilátero, [360]°.', extra:['90','270']},
    {t:'num', q:'Para dibujar un ángulo mayor que el llano, dibujas un llano y le añades el resto.', lines:['220° = 180° + [40]°','255° = 180° + [75]°']},
    {t:'num', paper:true, q:'Diego y Sol comparten una pizza: la porción de Diego mide 86° 45′ y la de Sol, 89° 10′. ¿Cuánto mide lo que sobra?', lines:['Sobra [184]° [5]′.'], info:'86° 45′ + 89° 10′ = 175° 55′ → 360° − 175° 55′ = 184° 5′.'},
    {t:'num', paper:true, q:'Las aspas de un molino han girado 160° 58′. ¿Cuánto les falta para completar media vuelta?', lines:['Les faltan [19]° [2]′.']},
    {t:'num', paper:true, q:'Johana tarda 2 h 17 min 48 s en llegar a Málaga y Pedro, 3 h. ¿Cuánto antes llega Johana?', lines:['[42] min [12] s antes']},
  ],
  exam: [
    {t:'num', paper:true, q:'Resta.', lines:['75° 40′ 50″ − 30° 20′ 30″ = [45]° [20]′ [20]″']},
    {t:'num', paper:true, q:'Resta.', lines:['60° 3′ 45″ − 31° 15′ 40″ = [28]° [48]′ [5]″']},
    {t:'num', paper:true, q:'Resta.', lines:['93° 37′ 12″ − 39° 25′ 25″ = [54]° [11]′ [47]″']},
    {t:'num', paper:true, q:'Resta.', lines:['107° 55′ 51″ − 106° 59′ 59″ = [55]′ [52]″']},
    {t:'num', paper:true, q:'Calcula el complementario.', lines:['90° − 35° 17′ 30″ = [54]° [42]′ [30]″']},
    {t:'num', paper:true, q:'Calcula el suplementario.', lines:['180° − 100° 30′ 15″ = [79]° [29]′ [45]″']},
    {t:'num', q:'Dos ángulos de un triángulo miden 40° y 68°. ¿Cuánto mide el tercero?', lines:['Mide [72]°.']},
    {t:'num', paper:true, q:'Dos ángulos de un triángulo miden 50° 30′ y 60° 15′. ¿Cuánto mide el tercero?', lines:['Mide [69]° [15]′.']},
    {t:'num', paper:true, q:'Un tiovivo ha girado 200° 30′. ¿Cuánto le falta para dar una vuelta completa?', lines:['Le faltan [159]° [30]′.']},
    {t:'num', paper:true, q:'Una carrera dura 2 h. Llevamos 45 min 20 s. ¿Cuánto falta?', lines:['Falta [1] h [14] min [40] s.']},
    {t:'num', paper:true, q:'Una película dura 1 h 50 min y ya han pasado 1 h 12 min 30 s. ¿Cuánto queda?', lines:['Quedan [37] min [30] s.']},
    {t:'num', paper:true, q:'¿Qué ángulo falta?', lines:['? − 35° 17′ 30″ = 90° → ? = [125]° [17]′ [30]″']},
    {t:'num', q:'Un cuadrilátero tiene dos ángulos rectos y otro de 100°. ¿Cuánto mide el cuarto?', lines:['Mide [80]°.']},
    {t:'num', q:'Un cuadrilátero tiene tres ángulos de 100°. ¿Cuánto mide el cuarto?', lines:['Mide [60]°.']},
    {t:'num', paper:true, q:'Calcula el complementario de 25° 40′ 30″.', lines:['[64]° [19]′ [30]″']},
  ]
},
{
  id: 'dibujo', num: 6, title: 'Lo resuelvo sin problema: hago un dibujo', peso: 0.4,
  hint: 'Dibuja la figura con regla y transportador y mide lo que te piden. Recuerda: los ángulos de un triángulo suman 180°.',
  questions: [
    {t:'num', q:'La base de un triángulo isósceles mide 5 cm y los dos ángulos de la base miden 50°. ¿Cuánto mide el otro ángulo?', lines:['Mide [80]°.'], info:'180° − (50° + 50°) = 80°.'},
    {t:'order', q:'Ordena los pasos para dibujar un triángulo si conoces un lado de 6 cm y los ángulos de 40° y 60° que lo comparten.',
      steps:['Trazo con la regla un segmento AB de 6 cm','Con el transportador, dibujo un ángulo de 40° con vértice en A','Dibujo un ángulo de 60° con vértice en B','El punto donde se cortan los lados es el tercer vértice','Mido los otros dos lados con la regla']},
    {t:'tf', q:'En un triángulo, la suma de dos lados cualesquiera siempre es mayor que el tercer lado.', a:true},
    {t:'choice', q:'Un triángulo tiene dos ángulos de 40° y 60°. ¿Cuánto mide el tercero?', a:'80°', w:['100°','90°','20°']},
    {t:'order', q:'Ordena los pasos para demostrar con papel que los ángulos de un triángulo suman 180°.', steps:['Dibujo y recorto un triángulo','Corto sus tres esquinas','Las coloco juntas, con los vértices en el mismo punto','Veo que forman un ángulo llano: 180°']},
    {t:'choice', q:'¿Por qué conviene hacer un dibujo para resolver problemas de geometría?', a:'Porque así podemos medir y comprobar los datos que no conocemos', w:['Porque no hace falta pensar','Porque el dibujo da la solución sin medir','Porque así no hay que usar la regla']},
  ],
  exam: [
    {t:'num', q:'Un triángulo tiene dos ángulos de 45° y 75°. ¿Cuánto mide el tercero?', lines:['Mide [60]°.']},
    {t:'tf', q:'Los ángulos de un cuadrilátero suman 360°.', a:true},
    {t:'choice', q:'Un triángulo tiene una base de 5 cm y dos ángulos iguales de 50° sobre ella. ¿Qué tipo de triángulo es?', a:'Isósceles', w:['Equilátero','Escaleno','Rectángulo']},
    {t:'order', q:'Ordena los pasos para dibujar un triángulo conociendo un lado y los dos ángulos que lo comparten.', steps:['Dibujo el lado con la regla','Dibujo el primer ángulo en un extremo','Dibujo el segundo ángulo en el otro extremo','Marco el punto donde se cortan']},
    {t:'num', q:'En un triángulo isósceles, el ángulo desigual mide 40°. ¿Cuánto mide cada uno de los otros dos?', lines:['Miden [70]° cada uno.']},
  ]
},
];

/* Ficha de clase (como «¿Qué he aprendido?»): preguntas fijas, con nota. sec = apartado */
const FICHAS_DATA = [
  [
    {sec:'amplitud', t:'num', q:'Completa sin usar el transportador.', lines:['B̂ es complementario de 25°: B̂ = [65]°','Ĉ es suplementario de 140°: Ĉ = [40]°']},
    {sec:'posicion', t:'spot', q:'Toca el ángulo opuesto por el vértice a Â.', svg:CRUZ(70), a:'C'},
    {sec:'sexagesimal', t:'num', paper:true, q:'Expresa en grados, minutos y segundos.', lines:['21 889″ = [6]° [4]′ [49]″','10 862″ = [3]° [1]′ [2]″']},
    {sec:'restar', t:'num', q:'Dos ángulos de un triángulo miden 40° y 68°. ¿Cuánto mide el tercero?', lines:['Mide [72]°.']},
    {sec:'restar', t:'num', paper:true, q:'La porción de pizza de Diego mide 86° 45′ y la de Sol, 89° 10′. ¿Cuánto mide lo que sobra?', lines:['Sobra [184]° [5]′.']},
    {sec:'restar', t:'num', paper:true, q:'Las aspas de un molino han girado 160° 58′. ¿Cuánto deben girar para completar media vuelta?', lines:['[19]° [2]′']},
    {sec:'restar', t:'num', paper:true, q:'Johana tarda 2 h 17 min 48 s y Pedro, 3 h. Si salen a la vez, ¿cuánto antes llega Johana?', lines:['[42] min [12] s antes']},
  ],
];
