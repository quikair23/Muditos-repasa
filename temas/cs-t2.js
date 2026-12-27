/* =====================================================================
   DATOS DEL TEMA  ·  Ciencias Sociales 6º · Tema 2
   La población, la organización de España y la Unión Europea
   ---------------------------------------------------------------------
   Tipos de pregunta: choice, multi, tf, tflist, classify, match, order,
   fill, num, write, spot (tocar en un esquema: a:'id' o a:['id1','id2']).
   Nota: en el esquema de la separación de poderes, el libro pone «Senado»
   bajo el poder judicial. Se corrige como en clase: lo forman los jueces y
   tribunales; su órgano de gobierno lo eligen el Congreso y el Senado.
   ===================================================================== */
const CONFIG = {
  clave: 'rep6_cs_t2',
  asignatura: 'Ciencias Sociales', curso: '6º de Primaria', tema: 2,
  titulo: 'La población, España y la Unión Europea',
  sub: 'Variables demográficas y crecimiento, gráficos de población, migraciones, población urbana y rural, la Constitución y la organización de España, la Unión Europea y la ciudadanía.',
  hero: '👥',
  ronda: 6,
  examenes: 5,
};

/* ---- Esquemas para tocar (SVG) ---- */
const ZG = (id, nombre, x, y, w, h, dentro) => `<g data-z="${id}" aria-label="${nombre}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/><g style="pointer-events:none">${dentro}</g></g>`;
/* Barras de una pirámide: anchos de abajo arriba (mitad), centro cx, base y0 */
const BARRAS = (cx, y0, anchos, alto) => anchos.map((a, i) => { const y = y0 - (i + 1) * (alto + 2);
  return `<rect x="${cx - a}" y="${y}" width="${a}" height="${alto}" style="fill:#5aa9e6;stroke-width:1"/><rect x="${cx}" y="${y}" width="${a}" height="${alto}" style="fill:#f0905f;stroke-width:1"/>`; }).join('');
/* Tres pirámides sin nombre. ids: vieja (envejecida), joven (alta natalidad), estable */
const PIRAMIDES = () => `<svg class="fig" viewBox="0 0 600 250" width="560" role="group" aria-label="Tres pirámides de población">
  ${ZG('vieja', 'Pirámide de una población envejecida', 8, 8, 188, 216, BARRAS(102, 206, [30, 34, 40, 50, 60, 68, 66, 58, 42, 22], 15))}
  ${ZG('joven', 'Pirámide de una población joven', 206, 8, 188, 216, BARRAS(300, 206, [84, 74, 65, 56, 47, 38, 30, 22, 14, 7], 15))}
  ${ZG('estable', 'Pirámide de una población estable', 404, 8, 188, 216, BARRAS(498, 206, [56, 56, 55, 55, 54, 52, 49, 42, 30, 14], 15))}
  <text x="300" y="244" text-anchor="middle" style="font-size:13px">azul: hombres · naranja: mujeres</text>
</svg>`;
/* Cuatro tipos de gráfico. ids: sectores, lineal, piramide, mapa */
const SECTOR = (cx, cy, r, a0, a1, color) => { const p = a => [(cx + r * Math.cos(a)).toFixed(1), (cy + r * Math.sin(a)).toFixed(1)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `<path d="M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1} ${y1} Z" style="fill:${color}"/>`; };
const GRAFICOS = () => { const T = Math.PI * 2, a0 = -Math.PI / 2, a1 = a0 + T * 0.662, a2 = a1 + T * 0.141;
  const sect = SECTOR(78, 100, 52, a0, a1, '#5aa9e6') + SECTOR(78, 100, 52, a1, a2, '#7cc47f') + SECTOR(78, 100, 52, a2, a0 + T, '#f0905f');
  const lin = `<path class="deco" d="M176 40 V164 H280"/><polyline points="184,150 200,144 216,136 232,122 248,104 264,86 276,74" style="fill:none;stroke:#5aa9e6;stroke-width:3"/>`
    + [[184,150],[200,144],[216,136],[232,122],[248,104],[264,86],[276,74]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" style="fill:#5aa9e6;stroke-width:1"/>`).join('');
  const pir = BARRAS(378, 168, [44, 46, 48, 50, 50, 46, 40, 32, 22, 10], 10);
  const mapa = `<path d="M470 52 L520 40 L560 56 L570 96 L548 120 L520 112 Z" style="fill:#2e7d32"/><path d="M470 52 L520 112 L500 150 L468 146 L464 100 Z" style="fill:#7cc47f"/>
    <path d="M520 112 L548 120 L570 96 L578 140 L540 162 L500 150 Z" style="fill:#c5e1a5"/>
    <rect x="472" y="166" width="10" height="10" style="fill:#2e7d32;stroke-width:1"/><rect x="490" y="166" width="10" height="10" style="fill:#7cc47f;stroke-width:1"/><rect x="508" y="166" width="10" height="10" style="fill:#c5e1a5;stroke-width:1"/>`;
  return `<svg class="fig" viewBox="0 0 600 196" width="580" role="group" aria-label="Cuatro tipos de gráficos">
    ${ZG('sectores', 'Gráfico de sectores', 8, 8, 140, 180, sect)}
    ${ZG('lineal', 'Gráfico lineal', 158, 8, 140, 180, lin)}
    ${ZG('piramide', 'Pirámide de población', 308, 8, 140, 180, pir)}
    ${ZG('mapa', 'Mapa temático', 458, 8, 134, 180, mapa)}
  </svg>`; };

const UNITS = [
{
  id: 'poblacion', num: 1, title: 'Las variables demográficas y el crecimiento',
  hint: 'Crecimiento natural = nacimientos − fallecimientos. Crecimiento real = crecimiento natural + inmigrantes − emigrantes.',
  questions: [
    {t:'match', q:'Une cada variable demográfica con su definición.', pairs:[['Natalidad','Personas que nacen en un lugar y tiempo concretos'],['Mortalidad','Personas que fallecen en un lugar y tiempo concretos'],['Emigración','Salida de personas de su lugar para vivir en otro'],['Inmigración','Llegada de personas a un lugar para vivir en él']]},
    {t:'write', q:'¿Cómo se llaman los datos que nos informan de cómo cambia la población de un territorio?', a:['variables demográficas','las variables demográficas','variables demograficas']},
    {t:'multi', q:'¿Qué variables tiene en cuenta el crecimiento natural? Marca todas.', a:['Natalidad','Mortalidad'], w:['Emigración','Inmigración']},
    {t:'multi', q:'¿Qué variables tiene en cuenta el crecimiento real? Marca todas.', a:['Natalidad','Mortalidad','Emigración','Inmigración'], w:['Densidad de población']},
    {t:'num', q:'En un pueblo nacen 120 personas y fallecen 90 en un año. ¿Cuál es su crecimiento natural?', lines:['Crecimiento natural = [30] personas'], info:'120 − 90 = 30. Es positivo.'},
    {t:'num', q:'Una ciudad tiene un crecimiento natural de 30 personas. Llegan 50 inmigrantes y se van 20 emigrantes. ¿Cuál es su crecimiento real?', lines:['Crecimiento real = [60] personas'], info:'30 + 50 − 20 = 60.'},
    {t:'choice', q:'En un pueblo nacen 40 personas y fallecen 65. ¿Cómo es su crecimiento natural?', a:'Negativo: hay más fallecimientos que nacimientos', w:['Positivo: hay más nacimientos','Nulo','No se puede saber']},
    {t:'fill', q:'Completa.', text:'El crecimiento es [positivo] si la población crece y [negativo] si la población disminuye.', extra:['real','natural']},
    {t:'choice', q:'Esteban ve en las noticias a personas que querían entrar en España a vivir. ¿De qué está hablando?', a:'De inmigración', w:['De emigración','De natalidad','De mortalidad']},
    {t:'choice', q:'Elsa está de vacaciones viajando en coche por España. ¿Es una migración?', a:'No, porque no cambia de residencia', w:['Sí, es emigración','Sí, es inmigración']},
    {t:'classify', q:'Desde el punto de vista de España, ¿emigración o inmigración?', bins:['Emigración','Inmigración'], items:[['Una enfermera española se va a trabajar a Alemania',0],['Un joven de Valencia se muda a Londres',0],['Una familia de Colombia llega a vivir a Madrid',1],['Un pintor italiano se instala en Sevilla',1]]},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['La natalidad es el número de personas que fallecen.', false],['Todas las personas que viven en un lugar forman su población.', true],['El crecimiento real tiene en cuenta las migraciones.', true]]},
  ],
  exam: [
    {t:'choice', q:'¿Qué es la mortalidad?', a:'El número de personas que fallecen en un lugar y tiempo concretos', w:['El número de personas que nacen','La salida de personas de un lugar','La llegada de personas a un lugar']},
    {t:'choice', q:'¿Qué es la inmigración?', a:'La llegada de personas a un lugar para vivir en él', w:['La salida de personas de su lugar','El número de nacimientos','Un viaje de vacaciones']},
    {t:'write', q:'¿Cómo se llama la salida de personas del lugar donde viven para ir a residir a otro?', a:['emigración','la emigración','emigracion']},
    {t:'num', q:'En una ciudad nacen 200 personas y fallecen 150. ¿Cuál es su crecimiento natural?', lines:['Crecimiento natural = [50] personas'], info:'200 − 150 = 50.'},
    {t:'num', q:'Un pueblo tiene un crecimiento natural de 50 personas. Llegan 30 inmigrantes y se van 40 emigrantes. ¿Cuál es su crecimiento real?', lines:['Crecimiento real = [40] personas'], info:'50 + 30 − 40 = 40.'},
    {t:'choice', q:'Si en un lugar hay más fallecimientos que nacimientos, el crecimiento natural es…', a:'negativo', w:['positivo','real']},
    {t:'fill', q:'Completa.', text:'Crecimiento natural = número de [nacimientos] − número de [fallecimientos].', extra:['inmigrantes','emigrantes']},
    {t:'fill', q:'Completa.', text:'Crecimiento real = crecimiento natural + [inmigrantes] − [emigrantes].', extra:['nacimientos','fallecimientos']},
    {t:'tf', q:'El crecimiento natural tiene en cuenta la emigración y la inmigración.', a:false, info:'Solo tiene en cuenta la natalidad y la mortalidad.'},
    {t:'match', q:'Une.', pairs:[['Natalidad','Nacimientos'],['Mortalidad','Fallecimientos'],['Inmigración','Llegadas'],['Emigración','Salidas']]},
    {t:'choice', q:'¿Qué dos tipos de crecimiento de la población existen?', a:'El real y el natural', w:['El rápido y el lento','El urbano y el rural','El alto y el bajo']},
    {t:'classify', q:'¿Hace crecer o disminuir la población?', bins:['La hace crecer','La hace disminuir'], items:[['Los nacimientos',0],['Los inmigrantes',0],['Los fallecimientos',1],['Los emigrantes',1]]},
    {t:'tf', q:'Irse de excursión un fin de semana a otra ciudad es una migración.', a:false, info:'Para que sea migración tiene que haber un cambio de residencia.'},
    {t:'multi', q:'¿Cuáles son variables demográficas? Marca todas.', a:['Natalidad','Mortalidad','Emigración','Inmigración'], w:['Altitud','Temperatura']},
    {t:'choice', q:'Un pueblo tiene un crecimiento real positivo. Eso significa que…', a:'su población crece', w:['su población disminuye','no nace nadie','todos emigran']},
  ]
},
{
  id: 'graficos', num: 2, title: 'La representación de la población',
  hint: 'Pirámide: población por edad y sexo. Sectores: un círculo dividido. Lineal: puntos unidos por líneas. Mapa temático: un fenómeno sobre un mapa.',
  questions: [
    {t:'spot', q:'Toca el *gráfico de sectores*.', svg:GRAFICOS(), a:'sectores'},
    {t:'spot', q:'Toca la *pirámide de población*.', svg:GRAFICOS(), a:'piramide'},
    {t:'spot', q:'Toca el *gráfico lineal*.', svg:GRAFICOS(), a:'lineal'},
    {t:'spot', q:'Toca el *mapa temático*.', svg:GRAFICOS(), a:'mapa'},
    {t:'match', q:'Une cada gráfico con su descripción.', pairs:[['Pirámide de población','Barras horizontales según la edad y el sexo'],['Mapa temático','Un fenómeno geográfico sobre un mapa'],['Gráfico de sectores','Datos en un diagrama circular dividido'],['Gráfico lineal','Puntos unidos por líneas']]},
    {t:'multi', q:'¿Qué nos puede decir una pirámide de población? Marca todo.', a:['Si la población está envejeciendo','Si hay equilibrio entre sexos','Cómo se reparte la población por edades'], w:['La temperatura media','La altura de las montañas']},
    {t:'spot', q:'Samir viene de un pueblo con *alta natalidad* y una *esperanza de vida muy baja*. Toca la pirámide de su pueblo.', svg:PIRAMIDES(), a:'joven', info:'Base muy ancha (muchos niños y niñas) y cima muy estrecha (pocas personas mayores).'},
    {t:'spot', q:'Toca la pirámide de una población *envejecida*, con pocos nacimientos.', svg:PIRAMIDES(), a:'vieja', info:'Base estrecha y muchas personas adultas y mayores, como en España.'},
    {t:'match', q:'Población de España por edades (gráfico de sectores). Une cada grupo con su porcentaje.', pairs:[['De 0 a 14 años','14,1 %'],['De 15 a 64 años','66,2 %'],['De 65 y más años','19,7 %']]},
    {t:'choice', q:'Según el gráfico de sectores, ¿qué grupo de edad es el más numeroso en España?', a:'De 15 a 64 años', w:['De 0 a 14 años','De 65 y más años']},
    {t:'tf', q:'En España hay más personas de 65 años o más que menores de 15.', a:true, info:'19,7 % frente a 14,1 %.'},
    {t:'choice', q:'Para mostrar cómo ha cambiado la población urbana de España de 1860 a 2020, lo mejor es un…', a:'gráfico lineal', w:['gráfico de sectores','mapa temático','pirámide de población']},
    {t:'choice', q:'Un mapa que colorea cada país de Europa según su tasa de natalidad es un…', a:'mapa temático', w:['gráfico lineal','gráfico de sectores','pirámide de población']},
  ],
  exam: [
    {t:'spot', q:'Toca el gráfico que representa los datos en un *diagrama circular*.', svg:GRAFICOS(), a:'sectores'},
    {t:'spot', q:'Toca el gráfico que representa un *fenómeno geográfico sobre un mapa*.', svg:GRAFICOS(), a:'mapa'},
    {t:'spot', q:'Toca la pirámide de un lugar con *muchos nacimientos* y *pocas personas mayores*.', svg:PIRAMIDES(), a:'joven'},
    {t:'spot', q:'Toca la pirámide que más se parece a la de España: *pocos nacimientos* y *muchas personas adultas y mayores*.', svg:PIRAMIDES(), a:'vieja'},
    {t:'choice', q:'¿Qué gráfico muestra cómo se distribuye la población según la edad y el sexo?', a:'La pirámide de población', w:['El gráfico de sectores','El gráfico lineal','El mapa temático']},
    {t:'choice', q:'¿Qué representa un gráfico de sectores?', a:'Datos estadísticos en un diagrama circular', w:['Puntos unidos por líneas','Un fenómeno sobre un mapa','Barras según la edad y el sexo']},
    {t:'write', q:'¿Cómo se llama el gráfico formado por puntos unidos por líneas?', a:['gráfico lineal','lineal','grafico lineal','el gráfico lineal']},
    {t:'num', q:'En el gráfico de sectores, de 0 a 14 años es el 14,1 % y de 65 años o más, el 19,7 %. ¿Qué porcentaje tiene de 15 a 64 años?', lines:['[66,2] %'], info:'100 − 14,1 − 19,7 = 66,2 %.'},
    {t:'tf', q:'Las pirámides de población sirven para comparar poblaciones, analizar el pasado o predecir el futuro.', a:true},
    {t:'match', q:'Une.', pairs:[['Barras horizontales por edad y sexo','Pirámide'],['Diagrama circular','Sectores'],['Puntos unidos por líneas','Lineal']]},
    {t:'choice', q:'Una pirámide con la base muy ancha indica que…', a:'nacen muchos niños y niñas', w:['hay muchas personas mayores','la población está envejecida','nacen pocos niños y niñas']},
    {t:'choice', q:'Una pirámide con la base estrecha indica que…', a:'nacen pocos niños y niñas', w:['nacen muchos niños y niñas','hay pocas personas adultas','la esperanza de vida es baja']},
    {t:'tf', q:'Un mapa temático representa un fenómeno geográfico, como las principales aglomeraciones de España.', a:true},
    {t:'choice', q:'Según el gráfico de sectores, ¿qué grupo de edad es el menos numeroso en España?', a:'De 0 a 14 años', w:['De 15 a 64 años','De 65 y más años']},
    {t:'multi', q:'¿Según qué datos reparte la población una pirámide? Marca los dos.', a:['La edad','El sexo'], w:['El país de origen','La profesión']},
  ]
},
{
  id: 'evolucion', num: 3, title: 'La evolución de la población y las migraciones',
  hint: 'Hoy: pocos hijos y más tarde, vivimos más años, hay más igualdad y familias muy diversas.',
  questions: [
    {t:'classify', q:'¿Pasado o actualidad?', bins:['Pasado','Actualidad'], items:[['Las mujeres tienen pocos hijos y a una edad más avanzada',1],['Hay gran diversidad de familias',1],['La esperanza de vida es alta',1],['Las mujeres se encargan sobre todo de la casa y los hijos',0],['De media, una mujer de 25 años ya tiene tres hijos',0]]},
    {t:'fill', q:'Completa.', text:'En 2020, los hombres vivían una media de [80] años y las mujeres, de [85] años.', extra:['60','95']},
    {t:'choice', q:'¿Por qué ha aumentado la esperanza de vida?', a:'Por las mejoras en el ámbito médico y laboral', w:['Por la autarquía','Porque nacen más niños','Por la emigración']},
    {t:'multi', q:'¿Por qué las familias retrasan la edad de tener hijos? Marca todo.', a:['Cambios en los estilos de vida','Los estudios y el trabajo','La dificultad de acceso a la vivienda'], w:['La falta de hospitales','El buen tiempo']},
    {t:'match', q:'Une cada tipo de familia con su descripción.', pairs:[['Monoparental','Un solo padre o una sola madre con sus hijos'],['Homoparental','Dos padres o dos madres con sus hijos'],['Reconstruida','Una pareja con hijos de relaciones anteriores']]},
    {t:'write', q:'¿Cómo se llama la diferencia entre quienes tienen acceso a internet y las nuevas tecnologías y quienes no?', a:['brecha digital','la brecha digital']},
    {t:'order', q:'Ordena estos movimientos migratorios de los españoles, del más antiguo al más reciente.', steps:['Descubrimiento de América','Guerra civil española','Éxodo rural a las ciudades','Comienzo de la crisis económica']},
    {t:'match', q:'Une cada fecha con su movimiento migratorio.', pairs:[['1492','Descubrimiento de América'],['1936-1939','Guerra civil'],['1950-1975','Éxodo rural'],['2008','Crisis económica']]},
    {t:'multi', q:'¿De qué países procedían principalmente las personas extranjeras que vivían en España en 2022? Marca todos.', a:['Marruecos','Rumanía','Reino Unido','Colombia','Italia'], w:['Japón','Australia']},
    {t:'choice', q:'¿Cuál es la razón fundamental por la que muchas personas españolas emigran hoy?', a:'Las condiciones laborales', w:['El clima','Las vacaciones','La natalidad']},
    {t:'fill', q:'Completa.', text:'En las zonas más pobladas de España hay gran diversidad [lingüística], religiosa y gastronómica. Esto tiene ventajas, aunque hay que seguir luchando contra la [discriminación].', extra:['natalidad','emigración']},
    {t:'tf', q:'Los movimientos migratorios pueden ayudar al equilibrio de nuestra pirámide de población.', a:true},
    {t:'choice', q:'Esther dice que en su barrio hay gran diversidad cultural. ¿Qué quiere decir?', a:'Que conviven personas de distintas culturas, lenguas y costumbres', w:['Que todos tienen la misma cultura','Que hay muchos museos','Que no vive nadie']},
  ],
  exam: [
    {t:'tf', q:'Actualmente la natalidad en España es muy baja.', a:true},
    {t:'choice', q:'En 1960, de media, una mujer de 25 años ya tenía…', a:'tres hijos o hijas', w:['un hijo o hija','ningún hijo','diez hijos o hijas']},
    {t:'choice', q:'En 2020, de media, una mujer de 31 años tenía…', a:'un hijo o hija', w:['tres hijos o hijas','cinco hijos o hijas','diez hijos o hijas']},
    {t:'classify', q:'¿Pasado o actualidad?', bins:['Pasado','Actualidad'], items:[['Gran diversidad de familias',1],['La mujer podía optar a muy pocos trabajos',0],['Internet en la mayoría de los hogares',1],['Familias con muchos hijos a edad temprana',0]]},
    {t:'write', q:'¿Cómo se llama el movimiento de población del campo a la ciudad entre 1950 y 1975?', a:['éxodo rural','exodo rural','el éxodo rural']},
    {t:'choice', q:'¿En qué año tuvo lugar el mayor éxodo rural?', a:'1975', w:['1492','2008','1936']},
    {t:'tf', q:'Hoy en España existe plena igualdad entre hombres y mujeres.', a:false, info:'Han cambiado muchas cosas, pero sigue sin existir plena igualdad.'},
    {t:'choice', q:'¿Qué es una migración?', a:'Desplazarse a otro lugar cambiando de residencia', w:['Viajar de vacaciones','Nacer en un lugar','Visitar a la familia']},
    {t:'fill', q:'Completa.', text:'En 2022 residían en España casi 5,42 millones de personas [extranjeras]. En los primeros seis meses de 2022, casi 220 000 personas nacidas en España [abandonaron] el país.', extra:['jubiladas','visitaron']},
    {t:'multi', q:'¿Qué tipos de familias hay en España? Marca todos.', a:['Convencionales','Reconstruidas','Monoparentales','Homoparentales'], w:['Estamentales']},
    {t:'tf', q:'El divorcio ha aumentado en las últimas décadas.', a:true},
    {t:'choice', q:'En 2020 se vivía, de media, unos… más que en 1960.', a:'casi 13 años', w:['2 años','30 años','0 años']},
    {t:'order', q:'Ordena del más antiguo al más reciente.', steps:['Guerra civil española','Éxodo rural a las ciudades','Comienzo de la crisis económica']},
    {t:'choice', q:'¿Qué ventaja tiene la diversidad cultural?', a:'Nos acerca a otras culturas y puntos de vista', w:['Que todos piensen igual','Que haya menos población','Que desaparezcan las lenguas']},
    {t:'tf', q:'Internet está presente en la mayoría de los hogares, pero sigue existiendo una brecha digital.', a:true},
  ]
},
{
  id: 'urbana', num: 4, title: 'La población urbana y la rural',
  hint: 'Urbana: ciudades, mucha densidad y servicios. Rural: aldeas y pueblos, poca densidad y menos servicios.',
  questions: [
    {t:'classify', q:'¿Zona urbana o rural?', bins:['Urbana','Rural'], items:[['Elevada densidad de población',0],['Más posibilidades de trabajo',0],['Buenas comunicaciones',0],['Fácil acceso a servicios públicos',0],['Baja densidad de población',1],['Falta de empleo',1],['Menos variedad de comercios',1]]},
    {t:'fill', q:'Completa.', text:'La población es [urbana] si vive en ciudades y [rural] si vive en pequeñas aldeas o pueblos.', extra:['activa','joven']},
    {t:'write', q:'¿Cómo se llama el conjunto de pueblos que se dedicaban al sector primario y que se despueblan desde 1960?', a:['españa vaciada','la españa vaciada','espana vaciada']},
    {t:'choice', q:'¿Desde cuándo se despueblan los pueblos de la «España vaciada»?', a:'Desde 1960, con el éxodo rural', w:['Desde 1492','Desde 2008','Desde 1978']},
    {t:'choice', q:'¿Qué significa que un lugar tiene alta densidad de población?', a:'Que tiene muchos habitantes en pocos metros cuadrados', w:['Que tiene pocos habitantes en mucho espacio','Que nacen muchos niños','Que llegan muchos inmigrantes']},
    {t:'fill', q:'Completa.', text:'El desarrollo urbano [sostenible] cubre las necesidades de la población sin poner en riesgo las de las generaciones [futuras].', extra:['rural','pasadas']},
    {t:'order', q:'Ordena los pasos que debe seguir un territorio según la Agenda Urbana Española.', steps:['Hacer un diagnóstico del territorio','Estudiar la situación con el análisis DAFO','Trazar las líneas de actuación']},
    {t:'match', q:'¿Qué significa cada letra del análisis DAFO?', pairs:[['D','Debilidades'],['A','Amenazas'],['F','Fortalezas'],['O','Oportunidades']]},
    {t:'choice', q:'¿Qué es la Agenda Urbana Española?', a:'Un documento, sin carácter normativo, que promueve el desarrollo sostenible de las ciudades', w:['Una ley que obliga a vivir en el campo','Un calendario escolar','Un mapa de carreteras']},
    {t:'multi', q:'¿Cuáles son objetivos de la Agenda Urbana Española? Marca todos.', a:['Garantizar el acceso a la vivienda','Prevenir los efectos del cambio climático','Fomentar la cohesión social','Favorecer la movilidad sostenible'], w:['Aumentar la dispersión urbana']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['La población de España se reparte de forma muy igualada.', false],['En las zonas rurales hay muchos metros cuadrados para poca población.', true],['La falta de jóvenes y de servicios aumenta la soledad de los mayores en el campo.', true]]},
    {t:'match', q:'¿Qué podemos aportarnos?', pairs:[['Las personas mayores a las jóvenes','Mostrar cómo era el pueblo en el pasado'],['Las personas jóvenes a las mayores','Enseñar a usar una red social']]},
    {t:'choice', q:'¿Cuántos objetivos plantea la Agenda Urbana Española?', a:'10', w:['3','27','50']},
  ],
  exam: [
    {t:'choice', q:'Una ciudad con muchos habitantes en poco espacio tiene…', a:'elevada densidad de población', w:['baja densidad de población','población rural','crecimiento negativo']},
    {t:'classify', q:'¿Zona urbana o rural?', bins:['Urbana','Rural'], items:[['Más variedad de comercios',0],['Más posibilidades de trabajo',0],['Menos acceso a servicios públicos',1],['Baja densidad de población',1]]},
    {t:'tf', q:'La «España vaciada» son pueblos que se están despoblando desde 1960.', a:true},
    {t:'write', q:'¿Cómo se llama la población que vive en ciudades?', a:['urbana','población urbana','la población urbana']},
    {t:'write', q:'¿Cómo se llama la población que vive en aldeas y pueblos?', a:['rural','población rural','la población rural']},
    {t:'choice', q:'Los pueblos de la «España vaciada» se dedicaban sobre todo al…', a:'sector primario', w:['sector industrial','turismo','comercio']},
    {t:'choice', q:'¿Qué significa la «A» del análisis DAFO?', a:'Amenazas', w:['Ayudas','Aldeas','Agenda']},
    {t:'fill', q:'Completa.', text:'El análisis DAFO estudia las [debilidades], amenazas, [fortalezas] y oportunidades de un territorio.', extra:['distancias','familias']},
    {t:'tf', q:'La Agenda Urbana Española es una ley obligatoria.', a:false, info:'Es un documento sin carácter normativo.'},
    {t:'choice', q:'¿Qué busca el desarrollo urbano sostenible?', a:'Cubrir las necesidades de hoy sin poner en riesgo las de las generaciones futuras', w:['Construir lo más rápido posible','Que todo el mundo se vaya al campo','Gastar todos los recursos']},
    {t:'order', q:'Ordena los pasos de la Agenda Urbana Española.', steps:['Diagnóstico del territorio','Análisis DAFO','Líneas de actuación']},
    {t:'multi', q:'¿Cuáles son objetivos de la Agenda Urbana Española? Marca todos.', a:['Evitar la dispersión urbana','Hacer una gestión sostenible de los recursos','Liderar la innovación digital'], w:['Dificultar el acceso a la vivienda','Aumentar la contaminación']},
    {t:'choice', q:'¿Qué aumenta la sensación de soledad de las personas mayores en el entorno rural?', a:'La escasez de población joven y de servicios públicos', w:['El exceso de comercios','La alta densidad de población','El tráfico']},
    {t:'tf', q:'En las zonas urbanas hay buenas comunicaciones y fácil acceso a los servicios públicos.', a:true},
    {t:'choice', q:'¿Qué medida ayudaría a que la «España vaciada» vuelva a tener población?', a:'Mejorar internet, los servicios y el empleo en los pueblos', w:['Cerrar las escuelas rurales','Quitar los autobuses','Cerrar los centros de salud']},
  ]
},
{
  id: 'espana', num: 5, title: 'La Constitución y la organización de España',
  hint: 'Municipio < provincia < comunidad autónoma < país. Ejecutivo: ejecuta las leyes; legislativo: las hace; judicial: vigila que se cumplan.',
  questions: [
    {t:'fill', q:'Completa.', text:'La Constitución española se aprobó el 6 de diciembre de [1978]. Establece la [monarquía] parlamentaria como forma de gobierno.', extra:['1975','república']},
    {t:'multi', q:'¿Qué establece la Constitución? Marca todo.', a:['Los derechos, libertades y deberes de la ciudadanía','La división de poderes','La organización en comunidades autónomas','El castellano como idioma oficial'], w:['Las notas del colegio','El precio del pan']},
    {t:'order', q:'Ordena del territorio más pequeño al más grande.', steps:['Municipio','Provincia','Comunidad autónoma','País']},
    {t:'match', q:'¿Cuántos hay en España?', pairs:[['Municipios','8 117'],['Provincias','50'],['Comunidades autónomas','17'],['Ciudades autónomas','2']]},
    {t:'write', q:'¿Cómo se llama la ley principal de cada comunidad autónoma?', a:['estatuto de autonomía','el estatuto de autonomía','estatutos de autonomía','los estatutos de autonomía','estatuto de autonomia']},
    {t:'classify', q:'¿De qué territorio se encarga cada institución?', bins:['Comunidad autónoma','Provincia','Municipio'], items:[['Parlamento autonómico',0],['Tribunal Superior de Justicia',0],['Diputación provincial',1],['Ayuntamiento',2]]},
    {t:'fill', q:'Completa.', text:'El [ayuntamiento] está compuesto por la alcaldesa o el [alcalde] y las concejalas y los concejales.', extra:['presidente','diputado']},
    {t:'match', q:'Une cada poder con su función.', pairs:[['Poder ejecutivo','Ejecuta las leyes'],['Poder legislativo','Elabora y aprueba las leyes'],['Poder judicial','Vigila que se cumplan las leyes']]},
    {t:'classify', q:'¿A qué poder pertenece?', bins:['Ejecutivo','Legislativo','Judicial'], items:[['La presidenta o el presidente del Gobierno',0],['Las ministras y los ministros',0],['El Congreso',1],['El Senado',1],['Los jueces y tribunales',2]]},
    {t:'fill', q:'Completa.', text:'El poder judicial lo forman los [jueces] y tribunales. Su órgano de gobierno, el Consejo General del Poder Judicial, lo eligen el Congreso y el [Senado].', extra:['ministros','alcaldes']},
    {t:'choice', q:'¿Quién elige al Congreso y al Senado?', a:'La ciudadanía mayor de 18 años', w:['El presidente del Gobierno','Los ministros','Los jueces']},
    {t:'choice', q:'¿Quién elige a las ministras y los ministros?', a:'La presidenta o el presidente del Gobierno', w:['La ciudadanía','Los jueces','Los ayuntamientos']},
    {t:'classify', q:'¿Comunidad uniprovincial o pluriprovincial?', bins:['Uniprovincial','Pluriprovincial'], items:[['Comunidad de Madrid',0],['Región de Murcia',0],['La Rioja',0],['Andalucía',1],['Castilla y León',1],['Galicia',1]]},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['Una provincia está formada por varios municipios.', true],['Un municipio está gobernado por la diputación provincial.', false],['Ceuta y Melilla son ciudades autónomas.', true]],
      info:'El municipio lo gobierna el ayuntamiento.'},
  ],
  exam: [
    {t:'choice', q:'¿Cuál es la ley fundamental de España?', a:'La Constitución', w:['El estatuto de autonomía','La Agenda Urbana','La Carta de los Derechos Fundamentales']},
    {t:'choice', q:'¿Qué forma de gobierno establece la Constitución?', a:'La monarquía parlamentaria', w:['La república','La dictadura','La autarquía']},
    {t:'order', q:'Ordena del territorio más grande al más pequeño.', steps:['País','Comunidad autónoma','Provincia','Municipio']},
    {t:'write', q:'¿Cuántas comunidades autónomas hay en España?', a:['17','diecisiete']},
    {t:'choice', q:'¿Cuántas provincias hay en España?', a:'50', w:['17','27','8 117']},
    {t:'match', q:'Une cada institución con su territorio.', pairs:[['Ayuntamiento','Municipio'],['Diputación provincial','Provincia'],['Parlamento autonómico','Comunidad autónoma']]},
    {t:'choice', q:'¿Qué hace el Parlamento autonómico?', a:'Hace las leyes autonómicas, aprueba los presupuestos y controla al gobierno', w:['Juzga los delitos','Administra un pueblo','Elige al alcalde']},
    {t:'tf', q:'El Tribunal Superior de Justicia es el máximo órgano de justicia de la comunidad autónoma.', a:true},
    {t:'choice', q:'¿Qué poder elabora y aprueba las leyes?', a:'El poder legislativo', w:['El poder ejecutivo','El poder judicial']},
    {t:'choice', q:'¿Qué poder vigila que se cumplan las leyes?', a:'El poder judicial', w:['El poder ejecutivo','El poder legislativo']},
    {t:'match', q:'Une cada poder con quién lo forma.', pairs:[['Poder ejecutivo','Presidente o presidenta y ministros'],['Poder legislativo','Congreso y Senado'],['Poder judicial','Jueces y tribunales']]},
    {t:'fill', q:'Completa.', text:'El poder legislativo está formado por el [Congreso] y el [Senado].', extra:['Gobierno','Ayuntamiento']},
    {t:'classify', q:'¿Comunidad uniprovincial o pluriprovincial?', bins:['Uniprovincial','Pluriprovincial'], items:[['Cantabria',0],['Principado de Asturias',0],['Cataluña',1],['Aragón',1]]},
    {t:'tf', q:'Una comunidad autónoma con una sola provincia se llama pluriprovincial.', a:false, info:'Se llama uniprovincial.'},
    {t:'multi', q:'¿Quiénes forman el ayuntamiento? Marca todos.', a:['La alcaldesa o el alcalde','Las concejalas y los concejales'], w:['Las ministras y los ministros','Las eurodiputadas y los eurodiputados']},
  ]
},
{
  id: 'europa', num: 6, title: 'Europa y la Unión Europea',
  hint: 'UE: 27 países. Parlamento Europeo (leyes), Consejo (representa a los países), Comisión (ejecutivo), Tribunal de Justicia (judicial).',
  questions: [
    {t:'fill', q:'Completa.', text:'Europa está formada por [50] países y más de 750 millones de habitantes. La Unión Europea está formada por [27] países.', extra:['17','100']},
    {t:'classify', q:'¿Europa Occidental u Oriental?', bins:['Occidental','Oriental'], items:[['Alemania',0],['España',0],['Francia',0],['Bulgaria',1],['Polonia',1],['Rumanía',1]]},
    {t:'choice', q:'¿Qué zona de Europa tiene mayor desarrollo económico y está más poblada?', a:'La Europa Occidental', w:['La Europa Oriental']},
    {t:'match', q:'Une cada institución con su función.', pairs:[['Parlamento Europeo','Elabora las leyes y los presupuestos'],['Consejo de la UE','Representa a los países y adopta las leyes'],['Comisión Europea','Órgano ejecutivo: hace que se cumplan las leyes'],['Tribunal de Justicia','Garantiza que las leyes se apliquen igual en todos los países']]},
    {t:'match', q:'Une cada institución con quién la compone.', pairs:[['Parlamento Europeo','705 eurodiputadas y eurodiputados'],['Consejo de la UE','Ministros de cada país según el tema'],['Comisión Europea','Un comisario o comisaria por país'],['Tribunal de Justicia','Un juez o jueza por país y once abogados']]},
    {t:'write', q:'¿Qué ciudad se considera la capital de la Unión Europea?', a:['bruselas']},
    {t:'multi', q:'¿Cuáles son fines de la Unión Europea? Marca todos.', a:['Crear normas comunes para un espacio de libertad y justicia','Tener una posición importante en el mundo','Favorecer el desarrollo económico y social'], w:['Cerrar las fronteras entre sus países']},
    {t:'choice', q:'¿Qué protege la Carta de los Derechos Fundamentales de la Unión Europea?', a:'Los derechos y las libertades de la ciudadanía de la Unión', w:['Las fronteras de cada país','Los bosques de Europa','Los precios de los productos']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['España está en el hemisferio norte.', true],['La población de Europa está repartida de forma igual.', false],['El Parlamento Europeo es el órgano judicial.', false]],
      info:'La población se reparte de forma desigual. El Parlamento es el órgano legislativo.'},
    {t:'classify', q:'¿Institución de España o de la Unión Europea?', bins:['España','Unión Europea'], items:[['Congreso y Senado',0],['Ayuntamiento',0],['Parlamento Europeo',1],['Comisión Europea',1]]},
    {t:'multi', q:'¿Cuáles de estos países forman parte de la Unión Europea? Marca todos.', a:['Portugal','Italia','Grecia','Suecia'], w:['Noruega','Suiza']},
    {t:'choice', q:'¿Qué institución es el órgano ejecutivo de la Unión Europea?', a:'La Comisión Europea', w:['El Parlamento Europeo','El Tribunal de Justicia','El Consejo de la UE']},
  ],
  exam: [
    {t:'choice', q:'¿Cuántos países forman la Unión Europea?', a:'27', w:['50','17','12']},
    {t:'choice', q:'¿Qué es la Unión Europea?', a:'Una asociación de países que colaboran en su economía y sus políticas para mejorar la vida de la ciudadanía', w:['Un país de Europa','Un continente','Una ciudad']},
    {t:'write', q:'¿Qué institución de la UE está formada por 705 eurodiputados y eurodiputadas?', a:['parlamento europeo','el parlamento europeo','parlamento']},
    {t:'choice', q:'¿Qué institución garantiza que las leyes se aplican igual en todos los países de la UE?', a:'El Tribunal de Justicia', w:['La Comisión Europea','El Consejo de la UE','El Parlamento Europeo']},
    {t:'match', q:'Une cada institución con su papel.', pairs:[['Parlamento Europeo','Legislativo'],['Comisión Europea','Ejecutivo'],['Tribunal de Justicia','Judicial']]},
    {t:'tf', q:'La Europa Oriental está muy poblada y tiene un mayor desarrollo económico.', a:false, info:'Está poco poblada y su desarrollo económico es inferior.'},
    {t:'classify', q:'¿Europa Occidental u Oriental?', bins:['Occidental','Oriental'], items:[['Francia',0],['Alemania',0],['Polonia',1],['Bulgaria',1]]},
    {t:'tf', q:'Bruselas, capital de Bélgica, alberga las principales instituciones de la UE.', a:true},
    {t:'choice', q:'¿Quiénes componen el Consejo de la Unión Europea?', a:'Ministras y ministros de cada país, según el tema', w:['705 eurodiputados','Un juez por país','Los alcaldes']},
    {t:'fill', q:'Completa.', text:'La Comisión Europea tiene un [comisario] o comisaria por cada país y es el órgano [ejecutivo].', extra:['judicial','alcalde']},
    {t:'tf', q:'Europa tiene más de 750 millones de habitantes.', a:true},
    {t:'choice', q:'¿En qué hemisferio está Europa?', a:'En el hemisferio norte', w:['En el hemisferio sur']},
    {t:'multi', q:'¿Qué países forman parte de la Unión Europea? Marca todos.', a:['España','Francia','Alemania'], w:['Reino Unido','Noruega']},
    {t:'choice', q:'¿Cómo se llama el documento que protege los derechos y libertades de la ciudadanía de la UE?', a:'La Carta de los Derechos Fundamentales de la UE', w:['La Constitución española','La Agenda Urbana Española','El estatuto de autonomía']},
    {t:'choice', q:'¿Cuál es un fin de la Unión Europea?', a:'Crear un espacio de libertad y justicia con normas comunes', w:['Que cada país tenga leyes opuestas','Cerrar las fronteras','Separar a los países']},
  ]
},
{
  id: 'ciudadania', num: 7, title: 'Ciudadanía, estereotipos e igualdad',
  hint: 'Estereotipo = idea preconcebida sobre un grupo. Rol = comportamiento que se espera de alguien.',
  questions: [
    {t:'multi', q:'¿De dónde emanan los derechos y deberes de la ciudadanía española? Marca todos.', a:['La Constitución española','El estatuto de autonomía','La Unión Europea'], w:['Las redes sociales']},
    {t:'choice', q:'¿Desde qué edad se puede votar en las elecciones?', a:'Desde los 18 años', w:['Desde los 16 años','Desde los 21 años','Desde los 12 años']},
    {t:'match', q:'Une cada palabra con su significado.', pairs:[['Estereotipo','Idea u opinión preconcebida sobre un grupo social'],['Rol','Comportamiento que se espera de una persona según su situación'],['Segregación','Separar, aislar o discriminar a una persona o colectivo']]},
    {t:'classify', q:'¿Qué tipo de rol es?', bins:['Cultural','De género','De edad','De profesión'], items:[['Se espera que te comportes de una forma según dónde naces y vives',0],['Se espera algo distinto de un hombre que de una mujer',1],['Se espera que hagas ciertas cosas según tus años',2],['Se espera que actúes de una forma según tu trabajo',3]]},
    {t:'fill', q:'Completa.', text:'Los estereotipos suelen dar lugar a [prejuicios] que pueden llevar a la [discriminación].', extra:['leyes','votaciones']},
    {t:'choice', q:'¿Qué es la igualdad de género?', a:'Que todas las personas tengan los mismos derechos, oportunidades y responsabilidades sin importar su sexo', w:['Que hombres y mujeres hagan siempre lo mismo','Que solo trabajen los hombres','Que no haya leyes']},
    {t:'multi', q:'¿Con qué barreras se siguen encontrando las mujeres en el trabajo? Marca todas.', a:['Menores salarios','Dificultad para llegar a puestos directivos'], w:['Mayores salarios','Más puestos directivos']},
    {t:'classify', q:'¿Es un estereotipo?', bins:['Es un estereotipo','No es un estereotipo'], items:[['Las personas mayores están siempre tristes',0],['Los chicos juegan mejor al fútbol que las chicas',0],['A las personas mayores les cuesta adaptarse a los cambios',0],['Las personas mayores pueden aprender cosas nuevas',1],['Cada persona tiene sus propios gustos',1]]},
    {t:'multi', q:'¿Cómo debe convivir la ciudadanía? Marca todo.', a:['De forma pacífica','Respetando la diversidad cultural y lingüística','Cumpliendo las normas, derechos y deberes'], w:['Discriminando a quien es diferente']},
    {t:'tf', q:'Los estereotipos siempre son negativos.', a:false, info:'No siempre son negativos, aunque suelen dar lugar a prejuicios.'},
    {t:'write', q:'¿Cómo se llama la convivencia de personas de distintas culturas en un mismo lugar?', a:['multiculturalidad','la multiculturalidad','diversidad cultural','la diversidad cultural']},
    {t:'choice', q:'¿Para qué sirve romper los estereotipos?', a:'Para que las personas desarrollen sus capacidades reales, no según su edad, género, cultura o profesión', w:['Para que todos piensen igual','Para separar a las personas','Para que nadie cambie']},
    {t:'tf', q:'En 2022 vivían en España aproximadamente 47,6 millones de personas.', a:true},
  ],
  exam: [
    {t:'choice', q:'¿Qué es un estereotipo?', a:'Una idea u opinión preconcebida sobre un grupo social', w:['Una ley','Un tipo de familia','Un comportamiento obligatorio']},
    {t:'choice', q:'¿Qué es un rol?', a:'El comportamiento que se espera de una persona según su situación y características', w:['Un idioma','Un derecho','Una institución']},
    {t:'write', q:'¿Cómo se llama el acto de separar, aislar o discriminar a una persona por su origen, sexo, ideas…?', a:['segregación','la segregación','segregacion']},
    {t:'classify', q:'¿Qué tipo de rol es?', bins:['Cultural','De género','De edad','De profesión'], items:[['Se espera que una niña juegue con muñecas',1],['Se espera que un médico vista de forma seria',3],['Se espera que una persona mayor no use el móvil',2],['Se espera que te comportes de cierta forma por el país donde vives',0]]},
    {t:'tf', q:'La ciudadanía mayor de 18 años puede votar para elegir a sus líderes políticos.', a:true},
    {t:'multi', q:'Marca los estereotipos sobre las personas mayores.', a:['Están tristes con frecuencia','Llevan una vida aburrida','Pierden la creatividad'], w:['Cada persona mayor es diferente']},
    {t:'fill', q:'Completa.', text:'La igualdad de [género] significa que todas las personas tienen los mismos derechos y [oportunidades] sin importar su sexo.', extra:['edad','salarios']},
    {t:'tf', q:'Hoy las mujeres cobran siempre lo mismo que los hombres y acceden igual a los puestos directivos.', a:false, info:'Siguen existiendo menores salarios y dificultades para llegar a puestos directivos.'},
    {t:'choice', q:'¿Qué debe hacer la ciudadanía ante una situación de discriminación?', a:'Detectarla, actuar para prevenirla y buscar soluciones', w:['Ignorarla','Participar en ella','Reírse']},
    {t:'choice', q:'¿Qué ha contribuido a la gran diversidad de pueblos y ciudades?', a:'Las migraciones', w:['La autarquía','La Revolución Industrial','La desamortización']},
    {t:'match', q:'Une.', pairs:[['Estereotipo','«Los chicos juegan mejor al fútbol»'],['Rol de género','Lo que se espera de un hombre o de una mujer'],['Segregación','Aislar a alguien por su origen']]},
    {t:'tf', q:'Los estereotipos pueden llevar a la discriminación.', a:true},
    {t:'multi', q:'¿De dónde emanan los derechos y deberes de la ciudadanía? Marca todos.', a:['La Constitución','El estatuto de autonomía','La Unión Europea'], w:['Los anuncios']},
    {t:'choice', q:'¿Qué han hecho gobiernos y organizaciones para lograr la igualdad de género?', a:'Aprobar leyes y otras medidas', w:['Nada','Prohibir que las mujeres trabajen','Separar a niños y niñas']},
    {t:'choice', q:'Rosa piensa que su nuevo vecino extranjero será peligroso, sin conocerlo. Se está dejando llevar por…', a:'un estereotipo', w:['un rol de profesión','la igualdad','la Constitución']},
  ]
},
];

const FICHAS_DATA = [
  [
    {sec:'poblacion', t:'num', q:'Nacen 80 personas y fallecen 50. ¿Crecimiento natural?', lines:['[30] personas']},
    {sec:'graficos', t:'spot', q:'Toca la pirámide de una población *joven*.', svg:PIRAMIDES(), a:'joven'},
    {sec:'evolucion', t:'match', q:'Une.', pairs:[['1492','Descubrimiento de América'],['1950-1975','Éxodo rural'],['2008','Crisis económica']]},
    {sec:'urbana', t:'classify', q:'¿Urbana o rural?', bins:['Urbana','Rural'], items:[['alta densidad',0],['muchos servicios',0],['baja densidad',1],['falta de empleo',1]]},
    {sec:'espana', t:'order', q:'Ordena de menor a mayor.', steps:['Municipio','Provincia','Comunidad autónoma','País']},
    {sec:'europa', t:'match', q:'Une.', pairs:[['Parlamento Europeo','Legislativo'],['Comisión Europea','Ejecutivo'],['Tribunal de Justicia','Judicial']]},
    {sec:'ciudadania', t:'match', q:'Une.', pairs:[['Estereotipo','Idea preconcebida sobre un grupo'],['Rol','Comportamiento que se espera de alguien']]},
  ],
];
