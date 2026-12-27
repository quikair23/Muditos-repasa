/* =====================================================================
   DATOS DEL TEMA  ·  Ciencias Sociales 6º · Tema 3
   La actividad económica y los sectores económicos
   ---------------------------------------------------------------------
   Tipos de pregunta: choice, multi, tf, tflist, classify, match, order,
   fill, num, write, spot (tocar en un esquema: a:'id' o a:['id1','id2']).
   ===================================================================== */
const CONFIG = {
  clave: 'rep6_cs_t3',
  asignatura: 'Ciencias Sociales', curso: '6º de Primaria', tema: 3,
  titulo: 'La actividad económica',
  sub: 'Producción, distribución y consumo, el dinero y los impuestos, el consumo responsable, los tipos de empresa y los sectores primario, secundario y terciario.',
  hero: '💶',
  ronda: 6,
  examenes: 5,
};

/* ---- Esquemas para tocar (SVG) ---- */
const CAJA = (id, nombre, x, y, w, h, emo, lbl) => `<g data-z="${id}" aria-label="${nombre}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/>`
  + `<text class="emo" x="${x + w / 2}" y="${y + (lbl ? 60 : 72)}" text-anchor="middle">${emo}</text>`
  + (lbl ? `<text class="lbl" x="${x + w / 2}" y="${y + h - 14}" text-anchor="middle">${lbl}</text>` : '') + `</g>`;
/* Las tres fases de la actividad económica (sin nombres). ids: prod, dist, cons */
const FASES = () => {
  const flecha = (x1, x2) => `<path class="deco" d="M${x1} 64 H${x2} M${x2 - 9} 57 L${x2} 64 L${x2 - 9} 71" stroke-width="3"/>`;
  return `<svg class="fig" viewBox="0 0 540 130" width="520" role="group" aria-label="Fases de la actividad económica">
    ${CAJA('prod', 'Producción: se cultiva el trigo', 8, 10, 140, 108, '🌾')}${flecha(152, 192)}
    ${CAJA('dist', 'Distribución: un camión lleva los productos', 196, 10, 140, 108, '🚚')}${flecha(340, 380)}
    ${CAJA('cons', 'Consumo: una familia compra y come', 384, 10, 148, 108, '🛒')}
  </svg>`; };
/* Diez actividades económicas mezcladas */
const ACTIV = () => {
  const a = [['pesca','🎣','Pesca'],['indus','🏭','Industria'],['comer','🛒','Comercio'],['agri','🌾','Agricultura'],['turis','🏖️','Turismo'],
             ['mina','⛏️','Minería'],['gana','🐄','Ganadería'],['trans','🚚','Transporte'],['arte','🏺','Artesanía'],['forest','🌲','Forestal']];
  return `<svg class="fig" viewBox="0 0 600 236" width="580" role="group" aria-label="Actividades económicas">`
    + a.map(([id, e, l], i) => CAJA(id, l, 8 + (i % 5) * 118, 8 + Math.floor(i / 5) * 116, 108, 106, e, l)).join('') + `</svg>`; };

const UNITS = [
{
  id: 'actividad', num: 1, title: 'La actividad económica',
  hint: 'Producción → distribución → consumo. La llevan a cabo las familias, las empresas y el sector público (Estado).',
  questions: [
    {t:'spot', q:'Toca la fase de *distribución*.', svg:FASES(), a:'dist', info:'Es el traslado de los productos desde donde se producen hasta quienes los consumen.'},
    {t:'spot', q:'Toca la fase de *consumo*.', svg:FASES(), a:'cons'},
    {t:'match', q:'Une cada componente con su definición.', pairs:[['Producción','Obtener o elaborar el producto'],['Distribución','Llevar los productos hasta quienes los consumen'],['Consumo','Usar y disfrutar los productos']]},
    {t:'order', q:'Ordena los componentes de la actividad económica.', steps:['Producción','Distribución','Consumo']},
    {t:'classify', q:'¿Materia prima o producto elaborado?', bins:['Materia prima','Producto elaborado'], items:[['Trigo',0],['Algodón',0],['Madera',0],['Pan',1],['Camiseta',1],['Mesa',1]]},
    {t:'match', q:'Une a cada protagonista con lo que hace.', pairs:[['Familias','Compran productos para satisfacer sus necesidades'],['Empresas','Producen, distribuyen y venden bienes y servicios'],['Sector público (Estado)','Establece las reglas de la actividad económica']]},
    {t:'fill', q:'Completa.', text:'Hay que promover la economía [verde], que produce, distribuye y consume respetando el [medioambiente] y el bienestar de la sociedad.', extra:['gris','dinero']},
    {t:'write', q:'¿Cómo se llama el intercambio de bienes y servicios sin usar dinero?', a:['trueque','el trueque']},
    {t:'choice', q:'¿Qué problema tenía el trueque?', a:'Era muy difícil fijar el valor de cada producto', w:['Se necesitaban muchas monedas','Estaba prohibido','Solo se podía hacer por internet']},
    {t:'multi', q:'¿Qué hace el sector público (Estado)? Marca todo.', a:['Establece las reglas de la actividad económica','Distribuye la riqueza mediante los impuestos','Produce bienes con sus empresas públicas'], w:['No interviene en la economía']},
    {t:'choice', q:'¿Para qué se realiza la actividad económica?', a:'Para satisfacer las necesidades de las personas', w:['Solo para divertirse','Para gastar dinero sin más','Para contaminar']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['Las familias trabajan en las empresas a cambio de un salario.', true],['Una empresa siempre está formada por muchas personas.', false],['El Estado también consume bienes de las empresas privadas.', true]],
      info:'Una empresa puede estar formada por una o varias personas.'},
  ],
  exam: [
    {t:'spot', q:'Toca la fase en la que se *obtiene o elabora* el producto.', svg:FASES(), a:'prod'},
    {t:'choice', q:'¿Cuáles son los componentes de la actividad económica?', a:'Producción, distribución y consumo', w:['Compra, venta y ahorro','Agricultura, industria y turismo','Familias, empresas y Estado']},
    {t:'choice', q:'¿Quiénes llevan a cabo la actividad económica?', a:'Las familias, las empresas y el sector público', w:['Solo las empresas','Solo el Estado','Solo los bancos']},
    {t:'write', q:'¿Qué fase consiste en trasladar los productos desde donde se producen hasta quienes los consumen?', a:['distribución','la distribución','distribucion']},
    {t:'classify', q:'¿Materia prima o producto elaborado?', bins:['Materia prima','Producto elaborado'], items:[['Leche',0],['Lana',0],['Queso',1],['Jersey',1]]},
    {t:'tf', q:'La economía verde tiene en cuenta el respeto al medioambiente y el bienestar de la sociedad.', a:true},
    {t:'choice', q:'En la Antigüedad, para conseguir lo que se necesitaba, se usaba…', a:'el trueque', w:['la tarjeta de crédito','el IVA','internet']},
    {t:'match', q:'Une.', pairs:[['Son las consumidoras','Las familias'],['Proporcionan bienes y servicios','Las empresas'],['Establece las reglas','El Estado']]},
    {t:'fill', q:'Completa.', text:'Las [familias] trabajan en las empresas a cambio de un [salario], con el que pagan lo que compran.', extra:['empresas','impuesto']},
    {t:'tf', q:'El Estado solo pone reglas: no produce ni consume nada.', a:false, info:'También produce con sus empresas públicas y consume bienes de las empresas privadas.'},
    {t:'choice', q:'¿Qué es la actividad económica?', a:'Las tareas que se realizan para satisfacer las necesidades de las personas', w:['Ir de compras','Ahorrar','Pagar impuestos']},
    {t:'multi', q:'¿Qué necesidades satisface la actividad económica? Marca todas.', a:['Alimentación','Vestido','Educación','Sanidad'], w:['Ninguna']},
    {t:'order', q:'Ordena la actividad económica del pan.', steps:['Se cultiva el trigo','Un camión lleva la harina y el pan a la tienda','Una familia compra y come el pan']},
    {t:'choice', q:'Un camión lleva naranjas de Valencia a un supermercado de Madrid. ¿Qué fase es?', a:'Distribución', w:['Producción','Consumo']},
    {t:'choice', q:'Lucía se come un yogur en el recreo. ¿Qué fase es?', a:'Consumo', w:['Producción','Distribución']},
  ]
},
{
  id: 'dinero', num: 2, title: 'El dinero, los gastos y los impuestos',
  hint: 'Gastos fijos (cada mes), variables (cambian) e inesperados (imprevistos). Impuestos directos (por lo que ganas o tienes) e indirectos (al comprar, como el IVA).',
  questions: [
    {t:'classify', q:'¿Qué tipo de gasto es?', bins:['Fijo','Variable','Inesperado'], items:[['Recibo de la luz',0],['Factura del agua',0],['Teléfono',0],['Ir al cine',1],['Una cena fuera',1],['Arreglar el coche',2],['Reparar la lavadora',2]]},
    {t:'match', q:'Une cada tipo de gasto con su definición.', pairs:[['Gastos fijos','Se producen todos los meses'],['Gastos variables','Cambian de un mes a otro'],['Gastos inesperados','Son imprevistos']]},
    {t:'fill', q:'Completa.', text:'Los [impuestos] son el dinero que pagan las personas y las empresas a la Administración para tener sanidad, educación, parques y [bibliotecas].', extra:['salarios','tiendas']},
    {t:'classify', q:'¿Impuesto directo o indirecto?', bins:['Directo','Indirecto'], items:[['Se paga por el salario',0],['Se paga por los bienes que posees',0],['Se paga al comprar un producto',1],['El IVA',1]]},
    {t:'write', q:'¿Qué significan las siglas IVA?', a:['impuesto sobre el valor añadido','impuesto de valor añadido','impuesto del valor añadido','impuesto sobre el valor anadido','impuesto de valor anadido']},
    {t:'choice', q:'¿Qué efecto tiene el IVA en el precio de un producto?', a:'Lo aumenta', w:['Lo reduce','No lo cambia']},
    {t:'multi', q:'¿Qué servicios se pagan con los impuestos? Marca todos.', a:['Sanidad pública','Educación pública','Parques','Bibliotecas'], w:['Las vacaciones de cada familia']},
    {t:'choice', q:'Rosa quiere montar un negocio. ¿Qué tipos de gastos tendrá?', a:'Fijos, variables e inesperados', w:['Solo fijos','Solo variables','Ninguno']},
    {t:'multi', q:'¿Qué debe tener en cuenta Rosa para crear su negocio? Marca todo.', a:['Los intereses de las familias','Que debe pagar impuestos al Estado','Pagar un salario a sus trabajadores'], w:['Que no tiene que pagar nada']},
    {t:'tf', q:'El dinero sirve para pagar los productos y servicios que necesitamos.', a:true},
    {t:'choice', q:'Se estropea la nevera y hay que repararla. Es un gasto…', a:'inesperado', w:['fijo','variable']},
  ],
  exam: [
    {t:'classify', q:'¿Qué tipo de gasto es?', bins:['Fijo','Variable','Inesperado'], items:[['El gas',0],['Salir a merendar el fin de semana',1],['Arreglar una rueda pinchada',2]]},
    {t:'choice', q:'¿Qué es un gasto fijo?', a:'El que se produce todos los meses', w:['El que cambia cada mes','El que es imprevisto']},
    {t:'choice', q:'Reparar un electrodoméstico que se ha estropeado es un gasto…', a:'inesperado', w:['fijo','variable']},
    {t:'tf', q:'Los gastos dedicados al ocio suelen ser variables.', a:true},
    {t:'write', q:'¿Cómo se llama el dinero que pagamos a la Administración para tener servicios públicos?', a:['impuestos','los impuestos','impuesto']},
    {t:'choice', q:'¿Qué es un impuesto indirecto?', a:'El que se paga al comprar bienes y productos', w:['El que se paga por el salario','Un gasto inesperado','El sueldo de un trabajador']},
    {t:'choice', q:'¿Qué tipo de impuesto es el IVA?', a:'Indirecto', w:['Directo','Un gasto fijo']},
    {t:'fill', q:'Completa.', text:'Los impuestos [directos] se pagan por el salario o por los bienes que se poseen; los [indirectos] se pagan al comprar.', extra:['fijos','variables']},
    {t:'tf', q:'El IVA hace que baje el precio de un producto.', a:false, info:'El IVA incrementa el precio.'},
    {t:'match', q:'Une.', pairs:[['IVA','Impuesto sobre el valor añadido'],['Gasto fijo','Factura del agua'],['Gasto inesperado','Arreglar el coche']]},
    {t:'multi', q:'¿Quiénes pagan impuestos? Marca todos.', a:['Las personas','Las familias','Las empresas'], w:['Nadie']},
    {t:'choice', q:'¿Para qué sirven los impuestos?', a:'Para tener sanidad, educación, parques, bibliotecas…', w:['Para pagar las vacaciones de cada uno','Para que las empresas ganen más','Para nada']},
    {t:'classify', q:'¿Impuesto directo o indirecto?', bins:['Directo','Indirecto'], items:[['Por el salario que cobras',0],['Al comprar una bicicleta',1]]},
    {t:'choice', q:'El recibo del teléfono que llega cada mes es un gasto…', a:'fijo', w:['inesperado','variable']},
    {t:'tf', q:'Al crear un negocio hay que pagar impuestos al Estado y un salario a los trabajadores.', a:true},
  ]
},
{
  id: 'consumo', num: 3, title: 'El consumo responsable',
  hint: 'Compra solo lo necesario, compara precio y calidad, ahorra y no te creas todo lo que dice la publicidad.',
  questions: [
    {t:'multi', q:'¿Cuáles son pautas para un consumo responsable? Marca todas.', a:['Comprar solo lo necesario','Comparar precio y calidad','Practicar el ahorro','Valorar críticamente la publicidad'], w:['Comprar todo lo que sale en los anuncios']},
    {t:'order', q:'Ordena los pasos que sigue la publicidad.', steps:['Conectar','Persuadir','Convencer','Concienciar']},
    {t:'match', q:'Une cada paso de la publicidad con lo que hace.', pairs:[['Conectar','Un anuncio atractivo capta la atención'],['Persuadir','Acerca el producto con sensaciones y emociones'],['Convencer','Intenta que creas que es el mejor'],['Concienciar','Repite el anuncio en distintos medios']]},
    {t:'choice', q:'¿Quién es el consumidor menos responsable?', a:'Manuel: se compra una camiseta porque sale en la tele', w:['Francisco: busca en varias webs el precio más barato','Marta: lee los comentarios de otros compradores']},
    {t:'match', q:'Une cada derecho de las personas consumidoras con un ejemplo.', pairs:[['Información correcta','Etiquetas, publicidad y precio correctos'],['Reparación de daños','Devolver o reparar un producto defectuoso'],['Salud y seguridad','Instrucciones de uso y advertencias'],['Educación en consumo','Saber cómo nos ayuda y protege la ley']]},
    {t:'classify', q:'¿Derecho o deber de las personas consumidoras?', bins:['Derecho','Deber'], items:[['Recibir información correcta',0],['Devolver un producto defectuoso',0],['Comprar productos seguros',0],['Respetar las normas de las tiendas',1],['Dar un uso adecuado a los productos',1],['Pagar impuestos',1]]},
    {t:'write', q:'¿Cómo se llama el indicador que mide el impacto de las actividades humanas sobre el planeta?', a:['huella ecológica','la huella ecológica','huella ecologica']},
    {t:'order', q:'Ordena de menor a mayor huella ecológica por persona.', steps:['Bangladés','España','Estados Unidos']},
    {t:'choice', q:'Si todos consumiéramos como en España o en Estados Unidos, necesitaríamos…', a:'un planeta al menos tres veces mayor', w:['la mitad del planeta','el mismo planeta','un planeta más pequeño']},
    {t:'fill', q:'Completa.', text:'A cada persona le corresponden [1,8] hectáreas globales. En España, la huella media es de [3,7] hag por persona.', extra:['9,6','0,5']},
    {t:'tf', q:'Si un juguete es defectuoso, tenemos derecho a que nos lo devuelvan o lo reparen.', a:true},
    {t:'choice', q:'¿Por qué hay que valorar el dinero?', a:'Porque se consigue trabajando, con esfuerzo', w:['Porque no se gasta nunca','Porque es de papel','Porque no sirve para nada']},
  ],
  exam: [
    {t:'choice', q:'¿Qué es el consumo?', a:'Comprar o usar productos para satisfacer nuestras necesidades', w:['Fabricar productos','Transportar mercancías','Pagar impuestos']},
    {t:'choice', q:'¿Qué es practicar el ahorro?', a:'Guardar dinero para una necesidad futura', w:['Gastarlo todo','Comprar lo más caro','Pedir dinero prestado']},
    {t:'order', q:'Ordena los tres primeros pasos de la publicidad.', steps:['Conectar','Persuadir','Convencer']},
    {t:'tf', q:'Si un producto sale en un anuncio, seguro que es bueno.', a:false, info:'Hay que valorar críticamente la publicidad.'},
    {t:'classify', q:'¿Derecho o deber?', bins:['Derecho','Deber'], items:[['Que la etiqueta sea correcta',0],['Que el producto sea seguro',0],['Usar bien los productos',1],['Respetar las normas de la tienda',1]]},
    {t:'choice', q:'Un producto trae instrucciones de uso y advertencias. ¿Qué derecho se respeta?', a:'El derecho a la salud y a la seguridad', w:['El derecho a la reparación','El derecho a la educación','Ninguno']},
    {t:'choice', q:'Compras unos zapatos y se rompen al día siguiente. ¿Qué derecho tienes?', a:'A la reparación de daños: devolución o reparación', w:['A la información','A la educación','Ninguno']},
    {t:'write', q:'¿Qué paso de la publicidad consiste en repetir el anuncio en distintos medios?', a:['concienciar','concienciación','concienciacion']},
    {t:'tf', q:'Nuestros hábitos de consumo pueden dañar el medioambiente.', a:true},
    {t:'choice', q:'¿Qué mide la huella ecológica?', a:'El impacto de las actividades humanas sobre el planeta', w:['El tamaño de los pies','El número de habitantes','El dinero que ahorramos']},
    {t:'choice', q:'¿Qué país tiene la mayor huella ecológica por persona?', a:'Estados Unidos', w:['España','Bangladés']},
    {t:'multi', q:'¿Qué hace una persona consumidora responsable? Marca todo.', a:['Compara precio y calidad','Compra solo lo necesario','Ahorra'], w:['Compra por impulso','Se cree siempre la publicidad']},
    {t:'fill', q:'Completa.', text:'Una persona [consumidora] es la que compra productos o contrata un servicio. Además de derechos, tiene [deberes].', extra:['empresaria','vacaciones']},
    {t:'choice', q:'Un anuncio muy atractivo capta la atención de las personas. ¿Qué paso es?', a:'Conectar', w:['Persuadir','Convencer','Concienciar']},
    {t:'tf', q:'Al crear una empresa hay que cumplir con los derechos de las personas consumidoras.', a:true},
  ]
},
{
  id: 'empresas', num: 4, title: 'Los tipos de empresa',
  hint: 'Según su actividad (industriales, de servicios, comerciales), su tamaño (micro, pequeña, mediana, grande), su ámbito (local, nacional, multinacional) y su capital (privada, pública, mixta).',
  questions: [
    {t:'classify', q:'¿Qué tipo de empresa es según su actividad?', bins:['Industrial','De servicios','Comercial'], items:[['Una fábrica de muebles',0],['Una mina',0],['Un hospital',1],['Una academia',1],['Un banco',1],['Una tienda de ropa',2],['Un supermercado',2]]},
    {t:'match', q:'Une cada tamaño con su número de trabajadores.', pairs:[['Microempresa','Menos de 10 personas'],['Pequeña','Menos de 50 personas'],['Mediana','Entre 50 y 250 personas'],['Grande','Más de 250 personas']]},
    {t:'match', q:'Une cada empresa según su ámbito de actuación.', pairs:[['Local','Vende en su localidad'],['Nacional','Vende en todo el país'],['Multinacional','Vende en numerosos países']]},
    {t:'match', q:'Une cada empresa según la procedencia de su capital.', pairs:[['Privada','Su capital es de particulares'],['Pública','Pertenece al Estado, a una comunidad o a un ayuntamiento'],['Mixta','Capital compartido entre particulares y el Estado']]},
    {t:'fill', q:'Completa.', text:'Las empresas comerciales pueden ser [mayoristas], que venden a otras empresas, o [minoristas], que venden al consumidor.', extra:['multinacionales','públicas']},
    {t:'choice', q:'Una empresa con 35 trabajadores es…', a:'pequeña', w:['una microempresa','mediana','grande']},
    {t:'choice', q:'Una empresa que vende en España, Portugal y Francia es…', a:'multinacional', w:['local','nacional']},
    {t:'choice', q:'Una empresa que se dedica a vender bolsos es…', a:'comercial', w:['industrial','de servicios']},
    {t:'match', q:'La empresa de Javier: trabajan él, su padre y su hermana; ofrece excursiones por su localidad y la montó su abuela con sus ahorros. Une.', pairs:[['Tamaño','Microempresa'],['Actividad','De servicios'],['Ámbito','Local'],['Capital','Privada']]},
    {t:'write', q:'¿Cómo se llama la empresa cuyo capital es de las personas que trabajan en ella y que busca atender sus necesidades?', a:['cooperativa','una cooperativa','la cooperativa']},
    {t:'multi', q:'¿Qué responsabilidad social y ambiental tiene una empresa? Marca todo.', a:['Cuidar el uso del agua y la energía','Revisar los embalajes que usa','Ofrecer un trabajo seguro y de calidad'], w:['Contaminar si así gana más dinero']},
    {t:'fill', q:'Completa.', text:'Una empresa es una asociación de una o varias personas para producir bienes y servicios que se venden para conseguir un [beneficio]. Entre las industriales destacan las extractivas y las [manufactureras].', extra:['impuesto','minoristas']},
  ],
  exam: [
    {t:'classify', q:'¿Industrial, de servicios o comercial?', bins:['Industrial','De servicios','Comercial'], items:[['Una fábrica de coches',0],['Una peluquería',1],['Una frutería',2]]},
    {t:'choice', q:'¿Cuántas personas trabajan en una microempresa?', a:'Menos de 10', w:['Entre 50 y 250','Más de 250','Exactamente 100']},
    {t:'choice', q:'Una empresa con 300 trabajadores es…', a:'grande', w:['mediana','pequeña','una microempresa']},
    {t:'tf', q:'Una empresa formada por 35 trabajadores es una microempresa.', a:false, info:'Es pequeña: tiene menos de 50.'},
    {t:'tf', q:'Si una empresa vende en España, Portugal y Francia, es multinacional.', a:true},
    {t:'tf', q:'Una empresa que se dedica a vender bolsos es industrial.', a:false, info:'Es comercial.'},
    {t:'write', q:'¿Cómo se llama la empresa que vende sus productos en numerosos países del mundo?', a:['multinacional','una multinacional','empresa multinacional']},
    {t:'choice', q:'Una empresa que pertenece a un ayuntamiento es…', a:'pública', w:['privada','mixta','multinacional']},
    {t:'choice', q:'Una empresa creada con dinero de particulares y del Estado es…', a:'mixta', w:['privada','pública','local']},
    {t:'choice', q:'Un supermercado que vende a los consumidores es un comercio…', a:'minorista', w:['mayorista','industrial']},
    {t:'match', q:'Une.', pairs:[['Una mina','Industrial extractiva'],['Una fábrica de zapatos','Industrial manufacturera'],['Los autobuses urbanos','De servicios']]},
    {t:'choice', q:'Una panadería que solo vende en su barrio es una empresa…', a:'local', w:['nacional','multinacional']},
    {t:'fill', q:'Completa.', text:'Una empresa [mediana] tiene entre 50 y 250 trabajadores; una [grande], más de 250.', extra:['pequeña','micro']},
    {t:'tf', q:'Las empresas deben preservar y cuidar el medioambiente.', a:true},
    {t:'choice', q:'¿Cuál es el fin de una cooperativa?', a:'Atender las necesidades de quienes trabajan en ella, no solo ganar dinero', w:['Ganar todo el dinero posible','Pertenecer al Estado','Vender en muchos países']},
  ]
},
{
  id: 'primario', num: 5, title: 'El sector primario',
  hint: 'El sector primario obtiene productos de la naturaleza: agricultura, ganadería, pesca y explotación forestal.',
  questions: [
    {t:'spot', q:'Toca todas las actividades del *sector primario*.', svg:ACTIV(), a:['agri','gana','pesca','forest']},
    {t:'fill', q:'Completa.', text:'El sector primario obtiene productos de la [naturaleza]: agricultura, ganadería, pesca y explotación [forestal].', extra:['fábrica','turística']},
    {t:'classify', q:'¿Cultivo de secano o de regadío?', bins:['Secano','Regadío'], items:[['Cereales',0],['Vid',0],['Olivos',0],['Frutas',1],['Verduras',1],['Hortalizas',1]]},
    {t:'choice', q:'¿Qué tipo de agricultura predomina en España?', a:'La de secano', w:['La de regadío']},
    {t:'match', q:'Une cada tipo de ganado con sus animales.', pairs:[['Avícola','Pollos, pavos, patos y gansos'],['Caprino','Cabras'],['Equino','Caballos'],['Ovino','Ovejas'],['Porcino','Cerdos'],['Vacuno','Vacas y toros']]},
    {t:'match', q:'Une.', pairs:[['Ganadería extensiva','Pocos animales por superficie'],['Ganadería intensiva','Muchos animales por superficie']]},
    {t:'choice', q:'¿Qué ganado predomina más en España?', a:'El porcino', w:['El equino','El caprino','El avícola']},
    {t:'classify', q:'¿Pesca de altura o de bajura?', bins:['De altura','De bajura'], items:[['Lejos de la costa',0],['Grandes barcos que congelan el pescado',0],['Atún y bacalao',0],['Cerca de la costa',1],['Sardinas y crustáceos',1]]},
    {t:'write', q:'¿Cómo se llama la actividad que utiliza la madera de los árboles para elaborar productos?', a:['explotación forestal','explotacion forestal','la explotación forestal']},
    {t:'match', q:'Une cada actividad con un problema que causa a la naturaleza.', pairs:[['Agricultura','Abonos químicos que contaminan las aguas subterráneas'],['Explotación forestal','Deforestación para fabricar muebles'],['Pesca','Redes de arrastre que destruyen los fondos marinos'],['Ganadería','Gases de los animales que contaminan el aire']]},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['Aproximadamente el 40 % de la superficie forestal española está protegida.', true],['La agricultura de secano necesita riego artificial.', false],['Los principales puertos pesqueros están repartidos por todo el litoral.', true]],
      info:'El secano solo usa el agua de la lluvia.'},
    {t:'multi', q:'Gonzalo abre un restaurante. ¿De qué trabajadores del sector primario depende? Marca todos.', a:['Un pescador','Una agricultora','Un ganadero'], w:['Una profesora','Un taxista']},
  ],
  exam: [
    {t:'spot', q:'Toca las actividades que obtienen productos directamente de la *naturaleza*.', svg:ACTIV(), a:['agri','gana','pesca','forest']},
    {t:'choice', q:'¿Qué actividades forman el sector primario?', a:'Agricultura, ganadería, pesca y explotación forestal', w:['Minería, industria y artesanía','Comercio, transporte y turismo']},
    {t:'choice', q:'Los cereales, la vid y el olivo son cultivos de…', a:'secano', w:['regadío','invernadero']},
    {t:'tf', q:'La agricultura de regadío necesita mucha agua y riego artificial.', a:true},
    {t:'write', q:'¿Cómo se llama el ganado de cerdos?', a:['porcino','ganado porcino','el porcino']},
    {t:'choice', q:'Una granja con muchos animales en poco espacio es ganadería…', a:'intensiva', w:['extensiva','de bajura']},
    {t:'classify', q:'¿Pesca de altura o de bajura?', bins:['De altura','De bajura'], items:[['Bacalao',0],['Atún',0],['Sardina',1]]},
    {t:'choice', q:'¿Qué productos se obtienen de la explotación forestal?', a:'Muebles y papel', w:['Queso y leche','Pescado congelado','Aceite']},
    {t:'match', q:'Une.', pairs:[['Ovino','Ovejas'],['Vacuno','Vacas y toros'],['Avícola','Aves']]},
    {t:'fill', q:'Completa.', text:'La pesca de [altura] se hace lejos de la costa con grandes barcos; la de [bajura], cerca de la costa.', extra:['secano','regadío']},
    {t:'tf', q:'La agricultura consiste en la cría de animales.', a:false, info:'Eso es la ganadería. La agricultura cuida la tierra y las plantas.'},
    {t:'choice', q:'¿Qué problema puede causar la agricultura?', a:'Contaminar las aguas subterráneas con abonos químicos', w:['La deforestación para hacer muebles','Destruir los fondos marinos','Ninguno']},
    {t:'choice', q:'Después del porcino, ¿qué ganados predominan en España?', a:'El ovino y el bovino', w:['El equino','El caprino y el avícola']},
    {t:'tf', q:'La superficie forestal de España ocupa unos 184 500 km².', a:true},
    {t:'choice', q:'¿Dónde se concentra sobre todo la ganadería en España?', a:'En el centro y el norte de la Península', w:['En las islas Canarias','Solo en la costa mediterránea']},
  ]
},
{
  id: 'secundario', num: 6, title: 'El sector secundario',
  hint: 'El sector secundario transforma: minería, energía, artesanía (a mano) e industria (con máquinas).',
  questions: [
    {t:'spot', q:'Toca todas las actividades del *sector secundario*.', svg:ACTIV(), a:['mina','indus','arte']},
    {t:'fill', q:'Completa.', text:'El sector secundario [transforma] los productos naturales en productos [elaborados] o semielaborados.', extra:['vende','naturales']},
    {t:'match', q:'Une cada tipo de minería con su explicación.', pairs:[['Subterránea','Hay que excavar pozos o galerías'],['A cielo abierto','Los materiales están en la superficie']]},
    {t:'classify', q:'¿Fuente de energía tradicional o alternativa?', bins:['Tradicional (no renovable)','Alternativa (renovable)'], items:[['Carbón',0],['Gas',0],['Petróleo',0],['Sol',1],['Agua',1],['Viento',1]]},
    {t:'choice', q:'¿Qué diferencia la artesanía de la industria?', a:'La artesanía usa las manos o herramientas sencillas; la industria, máquinas complejas', w:['La artesanía usa máquinas complejas','No hay ninguna diferencia','La industria no transforma nada']},
    {t:'match', q:'Une cada tipo de industria con lo que hace.', pairs:[['De base','Transforma materias primas para otras industrias'],['De bienes de equipo','Fabrica herramientas y maquinaria para otras industrias'],['De bienes de consumo','Fabrica lo que consumimos directamente']]},
    {t:'choice', q:'Encuentra la intrusa: automovilística – orfebrería – avícola – siderúrgica.', a:'Avícola, porque es del sector primario', w:['Orfebrería, porque es artesanía','Siderúrgica, porque usa hierro','Automovilística, porque hace coches']},
    {t:'tf', q:'Cecilia quiere crear una empresa de bienes de consumo. No necesitará a las industrias de base ni a las de bienes de equipo.', a:false, info:'Las industrias dependen unas de otras: necesita materiales elaborados y maquinaria.'},
    {t:'write', q:'¿Cómo se llama la actividad que extrae rocas, minerales y combustibles fósiles del interior de la Tierra?', a:['minería','la minería','mineria']},
    {t:'fill', q:'Completa.', text:'Los productos [artesanos] se elaboran uno a uno y suelen ser únicos. Por ejemplo, el [alfarero] trabaja la arcilla.', extra:['industriales','minero']},
    {t:'choice', q:'¿Qué son las fuentes de energía?', a:'Recursos de la naturaleza de los que obtenemos energía utilizable', w:['Fábricas de pilas','Tipos de minería','Empresas de transporte']},
    {t:'classify', q:'¿Qué tipo de industria es?', bins:['De base','Bienes de equipo','Bienes de consumo'], items:[['Una siderurgia que convierte el hierro en acero',0],['Una fábrica de maquinaria industrial',1],['Una fábrica de galletas',2],['Una fábrica de ropa',2]]},
  ],
  exam: [
    {t:'spot', q:'Toca las actividades que *extraen o transforman* las materias primas (sector secundario).', svg:ACTIV(), a:['mina','indus','arte']},
    {t:'choice', q:'¿Qué hace el sector secundario?', a:'Transforma productos naturales en productos elaborados', w:['Obtiene productos de la naturaleza','Ofrece servicios']},
    {t:'choice', q:'Si los minerales están en la superficie, la minería es…', a:'a cielo abierto', w:['subterránea','de altura']},
    {t:'tf', q:'Las energías no renovables pueden llegar a agotarse.', a:true},
    {t:'classify', q:'¿Tradicional o alternativa?', bins:['Tradicional (no renovable)','Alternativa (renovable)'], items:[['Carbón',0],['Petróleo',0],['Viento',1],['Sol',1]]},
    {t:'write', q:'¿Cómo se llaman las fuentes de energía inagotables y no contaminantes?', a:['renovables','alternativas','energías renovables','energías alternativas','las renovables']},
    {t:'choice', q:'Un alfarero que hace vasijas de arcilla a mano trabaja en la…', a:'artesanía', w:['industria','minería','agricultura']},
    {t:'choice', q:'Una fábrica de máquinas para otras fábricas es una industria de…', a:'bienes de equipo', w:['base','bienes de consumo']},
    {t:'choice', q:'Una fábrica de zumos es una industria de…', a:'bienes de consumo', w:['base','bienes de equipo']},
    {t:'match', q:'Une.', pairs:[['Industria de base','Convierte materias primas para otras industrias'],['Bienes de equipo','Maquinaria y herramientas'],['Bienes de consumo','Lo que consumimos directamente']]},
    {t:'tf', q:'Los productos artesanos suelen ser únicos y diferentes entre sí.', a:true},
    {t:'fill', q:'Completa.', text:'La minería [subterránea] excava pozos o galerías; la minería a cielo [abierto] extrae los materiales de la superficie.', extra:['alta','cerrado']},
    {t:'choice', q:'¿Cuál es una fuente de energía tradicional?', a:'El petróleo', w:['El sol','El viento','El agua']},
    {t:'multi', q:'¿Qué usa la industria? Marca todo.', a:['Máquinas','Herramientas complejas','Energía'], w:['Solo las manos']},
    {t:'choice', q:'Las industrias dependen unas de otras. ¿Qué necesita una fábrica de bicicletas?', a:'Acero de la industria de base y máquinas de la de bienes de equipo', w:['Nada de otras industrias','Solo clientes','Solo energía solar']},
  ]
},
{
  id: 'terciario', num: 7, title: 'El sector terciario',
  hint: 'El sector terciario presta servicios: comercio, transporte, turismo, educación, sanidad… Ocupa a 76 de cada 100 personas.',
  questions: [
    {t:'spot', q:'Toca todas las actividades del *sector terciario*.', svg:ACTIV(), a:['comer','trans','turis']},
    {t:'choice', q:'En 2022, ¿cuántas de cada 100 personas trabajaban en el sector terciario en España?', a:'76', w:['4','20','50']},
    {t:'match', q:'Actividad por sectores en España (2021). Une.', pairs:[['Sector primario','4 %'],['Sector secundario','20 %'],['Sector terciario','76 %']]},
    {t:'match', q:'Une cada tipo de comercio con su definición.', pairs:[['Exportación','Vender productos a otro país'],['Importación','Comprar productos a otro país'],['Comercio interior','Dentro de un país'],['Comercio exterior','Entre distintos países']]},
    {t:'classify', q:'¿Qué exporta e importa principalmente España?', bins:['Exporta','Importa'], items:[['Aceite de oliva',0],['Medicamentos',0],['Calzado',0],['Plásticos',0],['Petróleo',1]]},
    {t:'match', q:'Une cada tipo de transporte con su uso.', pairs:[['Marítimo','Mercancías pesadas a largas distancias'],['Terrestre','Por carreteras o vías férreas'],['Aéreo','El más rápido para personas y pequeñas mercancías']]},
    {t:'choice', q:'En las importaciones llegan muchos contenedores. ¿En qué transporte vienen?', a:'Marítimo, en barcos', w:['Aéreo, en avionetas','Terrestre, en bicicleta']},
    {t:'classify', q:'¿Qué tipo de turismo es?', bins:['Playa','Cultural','Montaña','Rural'], items:[['Costas y archipiélagos, en verano',0],['Ciudades con rico patrimonio',1],['Esquí o senderismo, en invierno',2],['Lugares tranquilos en plena naturaleza',3]]},
    {t:'match', q:'¿Qué turismo harías en cada lugar?', pairs:[['Sierra Nevada','De montaña'],['Toledo','Cultural'],['Benidorm','De playa']]},
    {t:'order', q:'Ordena las ciudades más visitadas de España en 2019, de más a menos.', steps:['Madrid','Barcelona','Sevilla','Palma de Mallorca']},
    {t:'multi', q:'¿Qué trabajos del sector terciario se relacionan con el turismo? Marca todos.', a:['Hostelería','Agencias de viajes','Guías turísticos'], w:['Pesca de altura','Minería']},
    {t:'write', q:'¿Cómo se llama la actividad recreativa que consiste en viajar en busca de ocio o descanso?', a:['turismo','el turismo']},
    {t:'tf', q:'Dentro del sector terciario, el turismo es la actividad que más empleo genera en España.', a:true},
  ],
  exam: [
    {t:'spot', q:'Toca las actividades que *prestan servicios*.', svg:ACTIV(), a:['comer','trans','turis']},
    {t:'choice', q:'¿Por qué el sector terciario también se llama sector servicios?', a:'Porque no obtiene productos, sino que presta servicios', w:['Porque fabrica productos','Porque obtiene alimentos']},
    {t:'choice', q:'¿Cuál es el sector económico más importante de España?', a:'El terciario', w:['El primario','El secundario']},
    {t:'write', q:'¿Cómo se llama la venta de productos a otro país?', a:['exportación','la exportación','exportacion']},
    {t:'choice', q:'Sara vende más plantas dentro de España que fuera. Su facturación es mayor gracias al comercio…', a:'interior', w:['exterior','mayorista']},
    {t:'choice', q:'¿Qué compra España principalmente al exterior?', a:'Productos energéticos, como el petróleo, y bienes de equipo', w:['Aceite de oliva','Calzado','Naranjas']},
    {t:'classify', q:'¿Qué tipo de transporte es?', bins:['Marítimo','Terrestre','Aéreo'], items:[['Barco',0],['Tren',1],['Camión',1],['Avión',2]]},
    {t:'tf', q:'El transporte aéreo es el más rápido para trasladar personas.', a:true},
    {t:'match', q:'Une.', pairs:[['Turismo de playa','Verano en la costa'],['Turismo de montaña','Esquí y senderismo'],['Turismo rural','Tranquilidad y naturaleza'],['Turismo cultural','Patrimonio de las ciudades']]},
    {t:'choice', q:'¿Qué turismo se hace todo el año visitando ciudades con mucho patrimonio?', a:'Cultural', w:['De playa','De montaña']},
    {t:'choice', q:'¿Cuál fue la ciudad más visitada de España en 2019?', a:'Madrid', w:['Benidorm','Granada','Valencia']},
    {t:'classify', q:'¿A qué sector pertenece cada trabajo?', bins:['Primario','Secundario','Terciario'], items:[['Pescadora',0],['Minero',1],['Carpintera',1],['Médica',2],['Camionero',2]]},
    {t:'tf', q:'El comercio consiste en comprar, vender o intercambiar mercancías para obtener un beneficio.', a:true},
    {t:'fill', q:'Completa.', text:'El sector [terciario] presta servicios. Dentro de él destacan el comercio, el transporte y el [turismo].', extra:['primario','minería']},
    {t:'multi', q:'Marca los productos que exporta España.', a:['Aceite de oliva','Medicamentos','Calzado'], w:['Petróleo']},
  ]
},
];

const FICHAS_DATA = [
  [
    {sec:'actividad', t:'order', q:'Ordena.', steps:['Producción','Distribución','Consumo']},
    {sec:'dinero', t:'classify', q:'¿Qué tipo de gasto es?', bins:['Fijo','Variable','Inesperado'], items:[['luz',0],['cine',1],['arreglar el coche',2]]},
    {sec:'consumo', t:'order', q:'Ordena los pasos de la publicidad.', steps:['Conectar','Persuadir','Convencer','Concienciar']},
    {sec:'empresas', t:'match', q:'Une.', pairs:[['Microempresa','Menos de 10'],['Mediana','De 50 a 250'],['Grande','Más de 250']]},
    {sec:'primario', t:'classify', q:'¿Secano o regadío?', bins:['Secano','Regadío'], items:[['cereales',0],['olivos',0],['frutas',1],['hortalizas',1]]},
    {sec:'secundario', t:'match', q:'Une.', pairs:[['De base','Para otras industrias'],['Bienes de equipo','Maquinaria'],['Bienes de consumo','Lo que consumimos']]},
    {sec:'terciario', t:'classify', q:'¿Qué transporte es?', bins:['Marítimo','Terrestre','Aéreo'], items:[['barco',0],['tren',1],['avión',2]]},
  ],
];
