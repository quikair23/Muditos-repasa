/* =====================================================================
   DATOS DEL TEMA  ·  Ciencias de la Naturaleza 6º · Tema 4
   Los ecosistemas
   ---------------------------------------------------------------------
   Tipos de pregunta: choice, multi, tf, tflist, classify, match, order,
   fill, num, write, spot (tocar en un esquema: a:'id' o a:['id1','id2']).
   ===================================================================== */
const CONFIG = {
  clave: 'rep6_cn_t4',
  asignatura: 'Ciencias Naturales', curso: '6º de Primaria', tema: 4,
  titulo: 'Los ecosistemas',
  sub: 'Biotopo y biocenosis, niveles tróficos y cadenas alimentarias, relaciones entre especies, adaptaciones, tipos de ecosistemas y su protección.',
  hero: '🌳',
  ronda: 6,
  examenes: 5,
};

/* ---- Cadena trófica para tocar: 4 eslabones arriba y el descomponedor abajo ----
   ids: p (productor), c1 (consumidor primario), c2 y c3 (consumidores secundarios), d (descomponedor) */
const CADENA = (n) => {
  const ids = ['p', 'c1', 'c2', 'c3'], W = 112, H = 58, X = [8, 146, 284, 422], Y = 24;
  const caja = (id, x, y, txt) => `<g data-z="${id}" aria-label="${txt}"><rect x="${x}" y="${y}" width="${W}" height="${H}" rx="12"/><text x="${x + W / 2}" y="${y + 36}" text-anchor="middle" style="pointer-events:none">${txt}</text></g>`;
  const flecha = (x1, x2, y) => `<path class="deco" d="M${x1} ${y} H${x2} M${x2 - 9} ${y - 7} L${x2} ${y} L${x2 - 9} ${y + 7}" fill="none" stroke-width="3"/>`;
  let s = `<svg class="fig" viewBox="0 0 542 200" width="540" role="group" aria-label="Cadena trófica">`;
  ids.forEach((id, i) => { s += caja(id, X[i], Y, n[i]); if (i < 3) s += flecha(X[i] + W + 2, X[i + 1] - 4, Y + H / 2); });
  s += `<path class="deco" d="M271 ${Y + H + 10} V128" fill="none" stroke-dasharray="6 5" stroke-width="2"/>`;
  s += `<text x="40" y="118" style="font-size:13px;pointer-events:none">los restos van a…</text>`;
  s += caja('d', 215, 132, n[4]);
  return s + `</svg>`;
};
const CAD_A = () => CADENA(['Hierba', 'Saltamontes', 'Lagarto', 'Águila', 'Hongos']);
const CAD_B = () => CADENA(['Algas', 'Camarón', 'Pez', 'Gaviota', 'Bacterias']);
const CAD_C = () => CADENA(['Bellotas', 'Ratón', 'Serpiente', 'Búho', 'Bacterias']);

const UNITS = [
{
  id: 'componentes', num: 1, title: 'Las partes de un ecosistema',
  hint: 'Ecosistema = biotopo (lo no vivo) + biocenosis (los seres vivos) + las relaciones entre ellos.',
  questions: [
    {t:'fill', q:'Completa.', text:'Un ecosistema está formado por un lugar y sus condiciones físicas, llamado [biotopo]; por una comunidad de seres vivos, llamada [biocenosis]; y por las [relaciones] que se dan entre ellos.', extra:['biosfera','población']},
    {t:'classify', q:'¿Forma parte del biotopo o de la biocenosis?', bins:['Biotopo (no vivo)','Biocenosis (seres vivos)'], items:[['La luz del sol',0],['Las rocas',0],['El agua',0],['La temperatura',0],['La humedad',0],['Las gacelas',1],['Las acacias',1],['Los hongos',1],['Las bacterias',1]]},
    {t:'write', q:'¿Cómo se llama el conjunto de todos los seres vivos que habitan la Tierra?', a:['biosfera','la biosfera']},
    {t:'match', q:'Une cada término con su definición.', pairs:[['Población','Individuos de la misma especie que viven en un lugar'],['Especie','Individuos parecidos que pueden tener descendientes fértiles'],['Comunidad','Conjunto de poblaciones de un lugar'],['Biotopo','Componentes no vivos del ecosistema']]},
    {t:'choice', q:'Todas las cebras que viven en una zona de la sabana forman…', a:'una población', w:['una especie','un biotopo','la biosfera']},
    {t:'choice', q:'Las gacelas, las cebras, las acacias y los leones de una sabana forman…', a:'la biocenosis o comunidad', w:['el biotopo','una población','una especie']},
    {t:'order', q:'Ordena de menor a mayor complejidad.', steps:['Individuo','Población','Comunidad','Ecosistema','Bioma','Ecosfera']},
    {t:'order', q:'Ordena de menor a mayor complejidad.', steps:['Célula','Tejido','Órgano','Aparato o sistema','Individuo']},
    {t:'tf', q:'Un ecosistema es solo la suma del biotopo y la biocenosis.', a:false, info:'También incluye todas las relaciones entre sus elementos.'},
    {t:'multi', q:'¿Cuáles son componentes del biotopo? Marca todos.', a:['El aire','La altitud','La profundidad','El suelo'], w:['Las algas','Los peces']},
    {t:'tf', q:'Todos los elementos de un ecosistema están relacionados y dependen unos de otros.', a:true},
    {t:'choice', q:'¿Qué es un bioma?', a:'Un grupo de ecosistemas terrestres con clima, vegetación y fauna parecidos', w:['Un ser vivo aislado','El conjunto de individuos de una especie','Una roca']},
    {t:'write', q:'¿Cómo se llama la parte no viva de un ecosistema?', a:['biotopo','el biotopo']},
  ],
  exam: [
    {t:'choice', q:'¿Qué es el biotopo?', a:'El conjunto de componentes no vivos de un ecosistema', w:['El conjunto de seres vivos','Un ser vivo','Todos los ecosistemas del planeta']},
    {t:'choice', q:'¿Qué es la biocenosis?', a:'El conjunto de seres vivos de un ecosistema', w:['El suelo y el agua','Un grupo de rocas','La luz del sol']},
    {t:'classify', q:'¿Biotopo o biocenosis?', bins:['Biotopo','Biocenosis'], items:[['El aire',0],['La salinidad del agua',0],['La arena',0],['Los pinos',1],['Los conejos',1],['Las setas',1]]},
    {t:'write', q:'¿Cómo se llama el conjunto de individuos de la misma especie que viven en un lugar?', a:['población','una población','la población']},
    {t:'order', q:'Ordena de menor a mayor.', steps:['Individuo','Población','Comunidad','Ecosistema']},
    {t:'fill', q:'Completa.', text:'Una [especie] es el conjunto de individuos con características similares que pueden reproducirse entre sí y tener descendientes [fértiles].', extra:['población','enfermos']},
    {t:'choice', q:'Los pinos de un bosque forman…', a:'una población', w:['un biotopo','la biosfera','un bioma']},
    {t:'tf', q:'Las relaciones entre los seres vivos y el biotopo también forman parte del ecosistema.', a:true},
    {t:'multi', q:'¿Qué forma un ecosistema? Marca todo.', a:['El biotopo','La biocenosis','Las relaciones entre ellos'], w:['Solo los animales','Solo las plantas']},
    {t:'tf', q:'La biosfera es el conjunto de todos los seres vivos de la Tierra.', a:true},
    {t:'match', q:'Une.', pairs:[['Biosfera','Todos los seres vivos de la Tierra'],['Ecosfera','Todos los ecosistemas del planeta'],['Individuo','Un ser vivo considerado de forma independiente']]},
    {t:'choice', q:'¿Cuál NO forma parte del biotopo?', a:'Los hongos', w:['La temperatura','El agua','Las rocas']},
    {t:'choice', q:'¿Qué es una comunidad?', a:'El conjunto de poblaciones de distintas especies que viven en un lugar', w:['Un solo individuo','El suelo de un lugar','Un grupo de rocas']},
    {t:'write', q:'¿Qué otro nombre recibe la biocenosis?', a:['comunidad','la comunidad']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['La humedad es un componente del biotopo.', true],['Una población está formada por individuos de distintas especies.', false],['Un ecosistema puede ser tan pequeño como una charca.', true]]},
  ]
},
{
  id: 'alimentacion', num: 2, title: 'Niveles tróficos, cadenas y redes',
  hint: 'Productores (autótrofos: fotosíntesis) → consumidores primarios (herbívoros) → secundarios (carnívoros u omnívoros). Descomponedores: hongos y bacterias.',
  questions: [
    {t:'fill', q:'Completa.', text:'Las relaciones alimentarias también se llaman relaciones [tróficas]. Los niveles tróficos son los productores, los [consumidores] y los [descomponedores].', extra:['químicas','depredadores']},
    {t:'spot', q:'Toca el *productor*.', svg:CAD_A(), a:'p', info:'Fabrica su alimento con la fotosíntesis.'},
    {t:'spot', q:'Toca el *consumidor primario* (herbívoro).', svg:CAD_A(), a:'c1'},
    {t:'spot', q:'Toca los *consumidores secundarios*.', svg:CAD_A(), a:['c2','c3']},
    {t:'spot', q:'Toca el *descomponedor*.', svg:CAD_B(), a:'d', info:'Descompone los restos de seres vivos en sustancias sencillas que vuelven al medio.'},
    {t:'spot', q:'Toca el *productor*.', svg:CAD_B(), a:'p'},
    {t:'classify', q:'¿En qué nivel trófico está?', bins:['Productores','Consumidores','Descomponedores'], items:[['plantas',0],['algas',0],['herbívoros',1],['carnívoros',1],['omnívoros',1],['hongos',2],['muchas bacterias',2]]},
    {t:'classify', q:'¿Nutrición autótrofa o heterótrofa?', bins:['Autótrofa','Heterótrofa'], items:[['productores',0],['consumidores primarios',1],['consumidores secundarios',1],['descomponedores',1]]},
    {t:'multi', q:'¿Qué necesitan los productores para hacer la fotosíntesis? Marca todo.', a:['La luz del sol','El agua','Las sales del suelo'], w:['Otros animales','Restos de seres vivos']},
    {t:'choice', q:'¿Por qué los productores son la base del ecosistema?', a:'Porque son los únicos que fabrican alimento', w:['Porque son los más grandes','Porque comen a los demás','Porque descomponen los restos']},
    {t:'order', q:'Ordena la cadena trófica.', steps:['Planta','Saltamontes','Lagarto','Águila']},
    {t:'choice', q:'En una cadena trófica, ¿hacia dónde apuntan las flechas?', a:'Hacia el ser vivo que obtiene el alimento', w:['Hacia el ser vivo que es comido','Hacia el sol','Hacia abajo siempre']},
    {t:'match', q:'Une cada consumidor con lo que come.', pairs:[['Herbívoro','Solo productores'],['Carnívoro','Solo otros animales'],['Omnívoro','Animales y productores']]},
    {t:'tf', q:'Una red trófica representa varias cadenas tróficas relacionadas y se ajusta más a la realidad.', a:true},
    {t:'write', q:'¿Cómo se llama el proceso con el que las plantas fabrican su alimento?', a:['fotosíntesis','la fotosíntesis']},
  ],
  exam: [
    {t:'spot', q:'Toca el *consumidor primario*.', svg:CAD_C(), a:'c1'},
    {t:'spot', q:'Toca el *productor*.', svg:CAD_C(), a:'p'},
    {t:'spot', q:'Toca los *consumidores secundarios*.', svg:CAD_C(), a:['c2','c3']},
    {t:'spot', q:'Toca el *descomponedor*.', svg:CAD_C(), a:'d'},
    {t:'order', q:'Ordena la cadena trófica.', steps:['Algas','Camarón','Pez','Gaviota']},
    {t:'choice', q:'¿Qué tipo de nutrición tienen los productores?', a:'Autótrofa', w:['Heterótrofa','Parásita','No se alimentan']},
    {t:'choice', q:'Los hongos y muchas bacterias son…', a:'descomponedores', w:['productores','consumidores primarios','herbívoros']},
    {t:'choice', q:'Un conejo que come hierba es un consumidor…', a:'primario', w:['secundario','productor','descomponedor']},
    {t:'choice', q:'Un oso que come bayas y peces es…', a:'omnívoro', w:['herbívoro','productor','descomponedor']},
    {t:'tf', q:'Los descomponedores devuelven al medio sustancias sencillas que usan otros seres vivos.', a:true},
    {t:'tf', q:'Los consumidores fabrican su propio alimento.', a:false, info:'Son heterótrofos: se alimentan de otros seres vivos.'},
    {t:'classify', q:'¿Productor, consumidor o descomponedor?', bins:['Productor','Consumidor','Descomponedor'], items:[['encina',0],['alga',0],['zorro',1],['ciervo',1],['seta',2]]},
    {t:'fill', q:'Completa.', text:'Las relaciones alimentarias se representan con cadenas y [redes] tróficas, donde las [flechas] indican cómo circula el alimento.', extra:['círculos','raíces']},
    {t:'write', q:'¿Cómo se llama un consumidor primario que solo come plantas?', a:['herbívoro','herbivoro','un herbívoro']},
    {t:'multi', q:'¿Quiénes son heterótrofos? Marca todos.', a:['Herbívoros','Carnívoros','Descomponedores'], w:['Plantas','Algas']},
  ]
},
{
  id: 'relaciones', num: 3, title: 'Otras relaciones entre especies',
  hint: 'Misma especie: grupos y sociedades. Distintas especies: mutualismo (ganan las dos), comensalismo (uno gana, al otro no le afecta), parasitismo (uno gana, el otro pierde) y depredación.',
  questions: [
    {t:'classify', q:'¿Relación dentro de la misma especie o entre especies diferentes?', bins:['Misma especie','Especies diferentes'], items:[['Manada de cebras',0],['Colmena de abejas',0],['Banco de peces',0],['Colibrí y flor',1],['Garrapata y lirón',1],['Ave que caza insectos',1]]},
    {t:'choice', q:'¿En qué se diferencia una sociedad de un grupo?', a:'En la sociedad hay individuos de varios tipos que se reparten las tareas', w:['En la sociedad hay menos individuos','En el grupo hay individuos de varias especies','No hay diferencia']},
    {t:'match', q:'Une cada individuo de la colmena con su nombre.', pairs:[['La que pone los huevos','Reina'],['Los machos','Zánganos'],['Las que trabajan','Obreras']]},
    {t:'match', q:'Une cada relación con su definición.', pairs:[['Mutualismo','Las dos especies se benefician'],['Comensalismo','Una se beneficia y a la otra no le perjudica'],['Parasitismo','Una se beneficia y la otra sale perjudicada'],['Depredación','Una especie caza y se come a la otra']]},
    {t:'classify', q:'¿Qué tipo de relación es?', bins:['Mutualismo','Comensalismo','Parasitismo','Depredación'], items:[['El colibrí toma néctar y poliniza la flor',0],['Las hormigas protegen a los pulgones y estos les dan melaza',0],['El escarabajo pelotero se alimenta de excrementos',1],['La garrapata chupa la sangre del lirón',2],['El ave se come los insectos que caza',3],['El lobo caza conejos',3]]},
    {t:'fill', q:'Completa.', text:'En la depredación, el que caza se llama [depredador] y el que es cazado se llama [presa].', extra:['parásito','huésped']},
    {t:'multi', q:'¿Para qué forman grupos los individuos de una especie? Marca todo.', a:['Para defenderse de los depredadores','Para buscar alimento','Para reproducirse'], w:['Para hacer la fotosíntesis','Para cambiar de especie']},
    {t:'choice', q:'En el parasitismo, ¿quién sale perjudicado?', a:'El ser vivo al que se une el parásito', w:['El parásito','Ninguno','Los dos']},
    {t:'tf', q:'En el mutualismo, las dos especies salen beneficiadas.', a:true},
    {t:'write', q:'¿Cómo se llama la relación en la que una especie caza y se alimenta de otra?', a:['depredación','la depredación','depredacion']},
    {t:'choice', q:'Las bandadas de aves y los rebaños son ejemplos de…', a:'grupos de individuos de la misma especie', w:['sociedades con reina','parasitismo','mutualismo']},
  ],
  exam: [
    {t:'choice', q:'Un piojo que vive en la cabeza de una persona y se alimenta de su sangre es un caso de…', a:'parasitismo', w:['mutualismo','comensalismo','depredación']},
    {t:'choice', q:'Una abeja toma néctar de una flor y la poliniza. Es un caso de…', a:'mutualismo', w:['parasitismo','comensalismo','depredación']},
    {t:'choice', q:'Un búho caza un ratón. Es un caso de…', a:'depredación', w:['mutualismo','comensalismo','parasitismo']},
    {t:'choice', q:'Un pájaro hace su nido en un árbol sin dañarlo. Es un caso de…', a:'comensalismo', w:['parasitismo','depredación','mutualismo']},
    {t:'classify', q:'¿Grupo o sociedad?', bins:['Grupo','Sociedad'], items:[['Manada de lobos',0],['Banco de sardinas',0],['Colmena de abejas',1],['Hormiguero',1]]},
    {t:'match', q:'Une.', pairs:[['Parásito','Se beneficia y perjudica al otro'],['Presa','Es cazada por otra especie'],['Depredador','Caza a otros animales']]},
    {t:'tf', q:'En el comensalismo, una especie sale perjudicada.', a:false, info:'Una se beneficia y a la otra no le perjudica.'},
    {t:'tf', q:'Las abejas forman sociedades con reina, zánganos y obreras.', a:true},
    {t:'multi', q:'¿Cuáles son relaciones entre especies diferentes? Marca todas.', a:['Mutualismo','Parasitismo','Depredación','Comensalismo'], w:['Manada','Colmena']},
    {t:'fill', q:'Completa.', text:'En una [sociedad] hay individuos de varios tipos que se especializan en tareas, como en la colmena las [obreras].', extra:['manada','presas']},
    {t:'write', q:'¿Cómo se llama la relación en la que las dos especies se benefician?', a:['mutualismo','el mutualismo']},
    {t:'choice', q:'Las cebras forman manadas para…', a:'defenderse de los depredadores y buscar alimento', w:['hacer la fotosíntesis','parasitar a otros animales','cambiar de ecosistema']},
    {t:'classify', q:'¿Quién se beneficia?', bins:['Las dos especies','Solo una (la otra pierde)'], items:[['Mutualismo',0],['Colibrí y flor',0],['Parasitismo',1],['Garrapata y perro',1]]},
    {t:'choice', q:'¿Qué hacen las hormigas con los pulgones?', a:'Los protegen y a cambio reciben melaza', w:['Se los comen siempre','Los parasitan','No se relacionan']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['Un banco de peces es una relación entre especies diferentes.', false],['El escarabajo pelotero se alimenta de excrementos: es comensalismo.', true],['La garrapata es un depredador.', false]]},
  ]
},
{
  id: 'adaptaciones', num: 4, title: 'Las adaptaciones y el equilibrio',
  hint: 'Adaptaciones corporales (partes del cuerpo: aletas, branquias…) y de comportamiento (acciones: emigrar, excavar madrigueras…).',
  questions: [
    {t:'fill', q:'Completa.', text:'Las [adaptaciones] son las características de los seres vivos que les permiten sobrevivir en su ecosistema. Pueden ser [corporales] o de comportamiento.', extra:['relaciones','químicas']},
    {t:'classify', q:'¿Adaptación corporal o de comportamiento?', bins:['Corporal','De comportamiento'], items:[['Las aletas para nadar',0],['Las branquias para respirar en el agua',0],['La lengua larga del camaleón',0],['Tallos gruesos que guardan agua',0],['Hojas convertidas en espinas',0],['Emigrar en invierno',1],['Excavar una madriguera',1],['El pavo real extiende su cola para atraer a la hembra',1]]},
    {t:'match', q:'Une cada adaptación con su utilidad.', pairs:[['Partes luminosas de peces de las profundidades','Atrapar presas en la oscuridad'],['Lengua larga y prensil del camaleón','Cazar insectos a distancia'],['Hojas en forma de espinas','Perder menos agua'],['Emigrar','Evitar el frío']]},
    {t:'multi', q:'¿Para qué sirven las adaptaciones? Marca todo.', a:['Para soportar las condiciones del biotopo','Para conseguir alimento','Para defenderse','Para obtener oxígeno'], w:['Para cambiar de especie']},
    {t:'fill', q:'Completa.', text:'Un ecosistema está en [equilibrio] si sus relaciones son estables y permiten la supervivencia de sus poblaciones. Puede perderlo si hay un cambio [brusco] en el biotopo o en alguna población.', extra:['peligro','lento']},
    {t:'choice', q:'¿Qué puede pasar cuando un ecosistema se desequilibra?', a:'Puede recuperar el equilibrio con el tiempo o ser sustituido por otro', w:['Nunca cambia nada','Siempre se recupera en un día','Se convierte en un desierto siempre']},
    {t:'tf', q:'Si las actividades humanas alteran mucho un entorno, las adaptaciones de las especies pueden dejar de ser eficaces.', a:true},
    {t:'choice', q:'Las plantas de lugares muy secos tienen tallos gruesos para…', a:'almacenar agua', w:['atraer insectos','correr más','hacer sombra']},
    {t:'write', q:'¿Cómo se llaman las partes del pez que le permiten obtener oxígeno del agua?', a:['branquias','las branquias']},
    {t:'choice', q:'Las aves que viajan a lugares más cálidos en invierno tienen una adaptación…', a:'de comportamiento', w:['corporal','de alimentación','química']},
  ],
  exam: [
    {t:'choice', q:'¿Qué es una adaptación?', a:'Una característica que permite a un ser vivo sobrevivir en su ecosistema', w:['Una enfermedad','Un tipo de ecosistema','Un nivel trófico']},
    {t:'classify', q:'¿Corporal o de comportamiento?', bins:['Corporal','De comportamiento'], items:[['El pelo grueso del oso polar',0],['Las patas palmeadas del pato',0],['Hibernar en invierno',1],['Construir un nido',1]]},
    {t:'choice', q:'Las aletas de un pez son una adaptación…', a:'corporal', w:['de comportamiento','de alimentación','de reproducción']},
    {t:'choice', q:'Excavar una madriguera es una adaptación…', a:'de comportamiento', w:['corporal','trófica','química']},
    {t:'tf', q:'Un ecosistema en equilibrio tiene relaciones estables.', a:true},
    {t:'tf', q:'Un ecosistema nunca puede perder su equilibrio.', a:false, info:'Lo puede perder con un cambio brusco en el biotopo o en una población.'},
    {t:'choice', q:'¿Por qué los cactus tienen espinas en lugar de hojas grandes?', a:'Para perder menos agua por evaporación', w:['Para atraer insectos','Para hacer más fotosíntesis','Para moverse']},
    {t:'multi', q:'¿Qué puede desequilibrar un ecosistema? Marca todo.', a:['Un incendio','Una sequía muy fuerte','La desaparición de una especie'], w:['Que todo siga igual']},
    {t:'fill', q:'Completa.', text:'Las adaptaciones [corporales] son partes del cuerpo; las de [comportamiento] son acciones del ser vivo.', extra:['químicas','tróficas']},
    {t:'choice', q:'El camaleón tiene una lengua larga y prensil para…', a:'cazar insectos a distancia sin moverse', w:['beber agua','respirar','asustar a otros']},
    {t:'write', q:'¿Cómo se llama el estado de un ecosistema cuyas relaciones son estables?', a:['equilibrio','en equilibrio','el equilibrio']},
    {t:'choice', q:'¿Por qué el pavo real extiende su cola en la época de reproducción?', a:'Para atraer a la hembra', w:['Para volar','Para asustar a los depredadores','Para darse sombra']},
    {t:'match', q:'Une cada adaptación con su tipo.', pairs:[['Branquias','Corporal'],['Emigrar','De comportamiento']]},
    {t:'tf', q:'Los peces de las profundidades tienen partes luminosas para atrapar a sus presas en la oscuridad.', a:true},
    {t:'choice', q:'Cuando un ecosistema se desequilibra…', a:'puede recuperarse con el tiempo o ser sustituido por otro', w:['siempre desaparece al instante','no le pasa nada','se convierte en ciudad']},
  ]
},
{
  id: 'tipos', num: 5, title: 'Tipos de ecosistemas',
  hint: 'Terrestres (el biotopo no está cubierto de agua), acuáticos (continentales o marinos) y mixtos (contacto entre agua y tierra). Naturales o humanizados.',
  questions: [
    {t:'classify', q:'¿Qué tipo de ecosistema es?', bins:['Terrestre','Acuático continental','Marino','Mixto'], items:[['Bosque',0],['Pradera',0],['Ciudad',0],['Río',1],['Lago',1],['Laguna',1],['Arrecife',2],['Mar abierto',2],['Fosa abisal',2],['Litoral',3],['Humedal',3]]},
    {t:'match', q:'Une cada tipo con su descripción.', pairs:[['Terrestre','El biotopo no está cubierto por el agua'],['Acuático','Los seres vivos desarrollan su actividad en el agua'],['Mixto','Zona de contacto entre el agua y la tierra']]},
    {t:'classify', q:'¿Acuático continental o marino?', bins:['Continental','Marino'], items:[['Salinidad muy baja',0],['Poca profundidad',0],['Ríos y lagos',0],['Salinidad alta',1],['Olas, corrientes y mareas',1],['Ocupa la mayor parte del planeta',1]]},
    {t:'classify', q:'¿Agua en movimiento o estancada?', bins:['En movimiento','Quieta o estancada'], items:[['Río',0],['Arroyo',0],['Mar',0],['Laguna',1],['Lago',1]]},
    {t:'classify', q:'¿Natural o humanizado?', bins:['Natural','Humanizado'], items:[['Bosque',0],['Desierto',0],['Río',0],['Ciudad',1],['Campo de cultivo',1]]},
    {t:'fill', q:'Completa.', text:'Los ecosistemas [naturales] se desarrollan sin intervención del ser humano. En los [humanizados] el ser humano controla parte o todas las condiciones.', extra:['marinos','mixtos']},
    {t:'multi', q:'¿Qué hace cambiar mucho a los ecosistemas terrestres? Marca todo.', a:['La temperatura','La humedad','El tipo de suelo','La cantidad de luz solar'], w:['Las mareas']},
    {t:'choice', q:'Un humedal es…', a:'una zona llana de interior con el suelo inundado', w:['un mar muy profundo','una montaña','una ciudad']},
    {t:'write', q:'¿Cómo se llama el ecosistema donde se juntan el mar y la tierra?', a:['litoral','el litoral','ecosistema litoral']},
    {t:'tf', q:'Los ecosistemas marinos tienen una salinidad alta.', a:true},
    {t:'choice', q:'¿Dónde vivirían mejor una lapa y unos cangrejos que soportan la subida de la marea?', a:'En el litoral', w:['En el bosque','En la ciudad','En una charca']},
  ],
  exam: [
    {t:'choice', q:'Un lago es un ecosistema…', a:'acuático continental', w:['marino','terrestre','mixto']},
    {t:'choice', q:'Un arrecife de coral es un ecosistema…', a:'marino', w:['continental','terrestre','mixto']},
    {t:'choice', q:'Un humedal es un ecosistema…', a:'mixto', w:['terrestre','marino','humanizado']},
    {t:'choice', q:'Una pradera es un ecosistema…', a:'terrestre', w:['acuático','mixto','marino']},
    {t:'classify', q:'¿Terrestre, acuático o mixto?', bins:['Terrestre','Acuático','Mixto'], items:[['Bosque',0],['Ciudad',0],['Río',1],['Océano',1],['Litoral',2],['Humedal',2]]},
    {t:'tf', q:'Los ríos y los lagos tienen una salinidad muy baja.', a:true},
    {t:'tf', q:'Una ciudad es un ecosistema natural.', a:false, info:'Es humanizado.'},
    {t:'choice', q:'¿Qué mueve el agua de los mares y océanos?', a:'Las olas, las corrientes y las mareas', w:['Solo el viento de los ríos','Nada, está quieta','Los peces']},
    {t:'classify', q:'¿Natural o humanizado?', bins:['Natural','Humanizado'], items:[['Selva',0],['Laguna',0],['Huerto',1],['Parque de la ciudad',1]]},
    {t:'write', q:'¿Cómo se llaman los ecosistemas en los que el ser humano controla las condiciones?', a:['humanizados','humanizado','ecosistemas humanizados']},
    {t:'multi', q:'¿Cuáles son ecosistemas acuáticos continentales? Marca todos.', a:['Río','Lago','Laguna'], w:['Mar','Arrecife']},
    {t:'fill', q:'Completa.', text:'Los ecosistemas acuáticos se dividen en [continentales] y [marinos].', extra:['terrestres','mixtos']},
    {t:'choice', q:'¿En qué se diferencian un río y una laguna?', a:'En el río el agua está en movimiento; en la laguna, quieta', w:['El río es salado','La laguna es marina','No se diferencian']},
    {t:'choice', q:'¿Qué ecosistemas ocupan la mayor parte del planeta?', a:'Los marinos', w:['Los terrestres','Los continentales','Las ciudades']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['El litoral es un ecosistema mixto.', true],['En los ecosistemas terrestres el biotopo está cubierto por el agua.', false],['Una fosa abisal es un ecosistema marino.', true]]},
  ]
},
{
  id: 'proteccion', num: 6, title: 'El ser humano y los ecosistemas',
  hint: 'Usamos recursos naturales. Los dañamos (sobreexplotación, contaminación, residuos, ocupación, especies exóticas) y hay que protegerlos con un desarrollo sostenible.',
  questions: [
    {t:'classify', q:'¿Para qué usamos estos recursos?', bins:['Para subsistir','Materias primas','Recursos no materiales'], items:[['El agua que bebemos',0],['El oxígeno',0],['Los alimentos',0],['La madera',1],['Los minerales',1],['Las fibras',1],['La belleza de un paisaje',2],['El placer de aprender en la naturaleza',2]]},
    {t:'match', q:'Une cada daño con su definición.', pairs:[['Sobreexplotación','Consumir recursos más rápido de lo que se regeneran'],['Contaminación','Echar sustancias perjudiciales al aire, al agua o al suelo'],['Especie exótica','Especie llevada desde otro ecosistema'],['Desertificación','Transformación de zonas en desiertos']]},
    {t:'classify', q:'¿Es un daño o una consecuencia?', bins:['Daño (causa)','Consecuencia'], items:[['Sobreexplotar los recursos',0],['Contaminar',0],['Acumular residuos',0],['Introducir especies exóticas',0],['Pérdida de biodiversidad',1],['Cambio climático',1],['Desertificación',1]]},
    {t:'choice', q:'¿Por qué está en peligro el visón europeo?', a:'Porque se ha introducido el visón americano, que lo desplaza', w:['Porque hace demasiado frío','Porque come demasiado','Porque no tiene depredadores']},
    {t:'choice', q:'¿Qué gas de la contaminación del aire está causando el calentamiento de la atmósfera?', a:'El dióxido de carbono', w:['El oxígeno','El nitrógeno','El vapor de agua de las nubes']},
    {t:'fill', q:'Completa.', text:'El [desarrollo] sostenible permite cubrir las necesidades de todas las personas sin destruir la [naturaleza], para que las generaciones futuras también puedan disfrutarla.', extra:['consumo','ciudad']},
    {t:'match', q:'Une cada objetivo con una medida.', pairs:[['Proteger la biodiversidad','Crear parques nacionales'],['Detener el cambio climático','Reducir las emisiones de dióxido de carbono'],['Frenar la desertificación','Reforestar zonas sin vegetación']]},
    {t:'match', q:'Une cada eslogan con su medida.', pairs:[['¡Plantemos y plantemos!','Reforestar'],['¡No a la caza y la pesca furtivas!','Regular la caza y la pesca'],['¡No derrochéis ni una gota!','Regular el uso del agua dulce'],['¡No nos invadáis!','Evitar especies exóticas']]},
    {t:'classify', q:'¿Qué «R» es?', bins:['Reducir','Reutilizar','Reciclar'], items:[['Ducharse en lugar de bañarse',0],['Apagar los aparatos que no usamos',0],['Usar un bote de plástico como lapicero',1],['Separar el vidrio y el papel en su contenedor',2]]},
    {t:'multi', q:'¿Qué actividades humanas provocan la extinción de especies? Marca todas.', a:['La caza y la pesca abusivas','La alteración de los ecosistemas','Introducir especies ajenas'], w:['Crear parques nacionales']},
    {t:'tf', q:'La extinción de especies se ha acelerado en los últimos años por algunas actividades humanas.', a:true},
    {t:'write', q:'¿Cómo se llama la especie que llega a un ecosistema desde otro lugar?', a:['exótica','especie exótica','invasora','especie invasora']},
    {t:'choice', q:'¿Por qué la vegetación y las algas marinas ayudan contra el cambio climático?', a:'Porque absorben dióxido de carbono en la fotosíntesis', w:['Porque dan sombra','Porque producen calor','Porque alejan a los animales']},
  ],
  exam: [
    {t:'choice', q:'¿Qué es un recurso natural?', a:'Algo que obtenemos de los ecosistemas, como agua, madera u oxígeno', w:['Un objeto fabricado en una fábrica','Un tipo de ecosistema','Un ser vivo extinguido']},
    {t:'classify', q:'¿Para subsistir o materia prima?', bins:['Para subsistir','Materia prima'], items:[['El agua para beber',0],['Las plantas que comemos',0],['La madera para muebles',1],['Las rocas para construir',1]]},
    {t:'choice', q:'Pescar tantos peces que no les da tiempo a reproducirse es…', a:'sobreexplotación', w:['reciclaje','desarrollo sostenible','reforestación']},
    {t:'choice', q:'Echar los desechos de una fábrica al río es…', a:'contaminación', w:['reutilización','sobreexplotación','reforestación']},
    {t:'choice', q:'¿Cuál es una consecuencia de los daños a los ecosistemas?', a:'La pérdida de biodiversidad', w:['Los parques nacionales','El reciclaje','La educación ambiental']},
    {t:'tf', q:'Las especies exóticas pueden desplazar a las especies autóctonas.', a:true},
    {t:'tf', q:'Solo los gobiernos pueden ayudar a proteger el planeta.', a:false, info:'También los ciudadanos, con sus acciones diarias.'},
    {t:'match', q:'Une cada medida con su objetivo.', pairs:[['Riego eficiente y reciclaje de agua','Frenar la desertificación'],['Usar menos combustibles contaminantes','Detener el cambio climático'],['Regular la tala de árboles','Proteger la biodiversidad']]},
    {t:'classify', q:'¿Qué «R» es?', bins:['Reducir','Reutilizar','Reciclar'], items:[['Ir en bici en lugar de en coche',0],['Donar los juguetes que no usas',1],['Echar el cartón al contenedor azul',2]]},
    {t:'write', q:'¿Cómo se llama el desarrollo que cubre nuestras necesidades sin destruir la naturaleza?', a:['sostenible','desarrollo sostenible','el desarrollo sostenible']},
    {t:'multi', q:'¿Qué puedes hacer tú para proteger los ecosistemas? Marca todo.', a:['Cerrar el grifo','Reciclar','No salirte de los caminos en el campo','Usar el transporte público'], w:['Dejar los cargadores enchufados']},
    {t:'choice', q:'La desertificación se produce por…', a:'la explotación excesiva del agua y la pérdida de suelo y vegetación', w:['el exceso de lluvia','la creación de parques','el reciclaje']},
    {t:'fill', q:'Completa.', text:'Ocupar territorio con cultivos o ciudades deja sin [espacio] a muchos seres vivos. Acumular [residuos] como plásticos y pilas daña los ecosistemas.', extra:['agua','flores']},
    {t:'choice', q:'¿Qué es un recurso no material?', a:'Algo con valor estético, cultural o científico, como la belleza de un paisaje', w:['La madera','El petróleo','El agua']},
    {t:'choice', q:'¿Qué consigue el desarrollo sostenible?', a:'Que las generaciones futuras también puedan disfrutar de la naturaleza', w:['Gastar todos los recursos ya','Construir más ciudades','Que no haya animales']},
  ]
},
];

const FICHAS_DATA = [
  [
    {sec:'componentes', t:'classify', q:'¿Biotopo o biocenosis?', bins:['Biotopo','Biocenosis'], items:[['agua',0],['rocas',0],['luz',0],['acacias',1],['gacelas',1]]},
    {sec:'alimentacion', t:'order', q:'Ordena la cadena trófica.', steps:['Hierba','Saltamontes','Lagarto','Águila']},
    {sec:'relaciones', t:'match', q:'Une cada relación con su ejemplo.', pairs:[['Mutualismo','Colibrí y flor'],['Parasitismo','Garrapata y lirón'],['Comensalismo','Escarabajo pelotero'],['Depredación','Ave que caza insectos']]},
    {sec:'adaptaciones', t:'classify', q:'¿Corporal o de comportamiento?', bins:['Corporal','De comportamiento'], items:[['branquias',0],['aletas',0],['emigrar',1],['excavar una madriguera',1]]},
    {sec:'tipos', t:'classify', q:'¿Qué tipo de ecosistema es?', bins:['Terrestre','Acuático','Mixto'], items:[['bosque',0],['río',1],['mar',1],['litoral',2]]},
    {sec:'proteccion', t:'write', q:'¿Cómo se llama el desarrollo que respeta la naturaleza para las generaciones futuras?', a:['sostenible','desarrollo sostenible']},
  ],
];
