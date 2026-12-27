/* =====================================================================
   DATOS DEL TEMA  ·  Ciencias Sociales 6º · Tema 1
   La atmósfera, el clima y la geografía física de Europa
   ---------------------------------------------------------------------
   Tipos de pregunta: choice, multi, tf, tflist, classify, match, order,
   fill, num, write, spot (tocar en un esquema: a:'id' o a:['id1','id2']).
   Campos opcionales: hint, info, vis, paper. Apartados: peso, exam:[…].
   Nota: se han corregido tres erratas del libro (España está en la zona
   templada; las selvas tienen precipitaciones abundantes; la tundra es fría).
   ===================================================================== */
const CONFIG = {
  clave: 'rep6_cs_t1',
  asignatura: 'Ciencias Sociales', curso: '6º de Primaria', tema: 1,
  titulo: 'El clima y la geografía física de Europa',
  sub: 'La atmósfera, el tiempo y el clima, las zonas climáticas, los paisajes del planeta y el relieve, las aguas, los climas y los paisajes de Europa.',
  hero: '🌍',
  ronda: 6,
  examenes: 5,
};

/* ---- Esquemas para tocar (SVG) ---- */
const Z = (tag, attrs, id, nombre, cls) => `<${tag} ${attrs} class="${cls}" data-z="${id}" aria-label="${nombre}"/>`;
/* Capas de la atmósfera (no está a escala) */
const CAPAS = () => `<svg class="fig" viewBox="0 0 360 324" width="440" role="group" aria-label="Esquema de las capas de la atmósfera">
  ${Z('rect', 'x="80" y="14" width="260" height="66"', 'exosfera', 'Exosfera', 'k5')}
  ${Z('rect', 'x="80" y="80" width="260" height="60"', 'termosfera', 'Termosfera', 'k1')}
  ${Z('rect', 'x="80" y="140" width="260" height="50"', 'mesosfera', 'Mesosfera', 'k3')}
  ${Z('rect', 'x="80" y="190" width="260" height="46"', 'estratosfera', 'Estratosfera', 'k2')}
  ${Z('rect', 'x="80" y="236" width="260" height="40"', 'troposfera', 'Troposfera', 'k4')}
  <path class="deco" d="M70 290 Q210 266 350 290"/>
  <text x="70" y="240" text-anchor="end">12 km</text><text x="70" y="194" text-anchor="end">50 km</text>
  <text x="70" y="144" text-anchor="end">80 km</text><text x="70" y="84" text-anchor="end">500 km</text>
  <text x="210" y="316" text-anchor="middle">Superficie terrestre</text>
</svg>`;
/* Zonas climáticas de la Tierra (esquema, no está a escala) */
const ZONAS = () => { const y = [14, 56, 104, 196, 244, 286];
  const band = (i, id, n, cls) => Z('rect', `x="20" y="${y[i]}" width="300" height="${y[i + 1] - y[i]}" clip-path="url(#globo)"`, id, n, cls);
  const linea = (yy, txt) => `<line class="deco" x1="20" y1="${yy}" x2="320" y2="${yy}" stroke-dasharray="6 4" clip-path="url(#globo)"/><text x="326" y="${yy + 5}">${txt}</text>`;
  return `<svg class="fig" viewBox="0 0 520 300" width="560" role="group" aria-label="Esquema de las zonas climáticas de la Tierra">
    <defs><clipPath id="globo"><ellipse cx="170" cy="150" rx="150" ry="136"/></clipPath></defs>
    ${band(0, 'fria_n', 'Zona fría del hemisferio norte', 'k2')}${band(1, 'templada_n', 'Zona templada del hemisferio norte', 'k4')}
    ${band(2, 'calida', 'Zona cálida', 'k1')}${band(3, 'templada_s', 'Zona templada del hemisferio sur', 'k4')}${band(4, 'fria_s', 'Zona fría del hemisferio sur', 'k2')}
    <ellipse cx="170" cy="150" rx="150" ry="136" class="deco"/>
    ${linea(56, 'Círculo polar ártico')}${linea(104, 'Trópico de Cáncer')}${linea(150, 'Ecuador')}${linea(196, 'Trópico de Capricornio')}${linea(244, 'Círculo polar antártico')}
  </svg>`; };

const UNITS = [
{
  id: 'atmosfera', num: 1, title: 'La atmósfera, el tiempo y el clima',
  hint: 'El tiempo atmosférico es lo que pasa hoy; el clima es cómo suele ser el tiempo de un lugar durante muchos años.',
  questions: [
    {t:'fill', q:'Completa.', text:'La atmósfera es la capa de [gases] que rodea la Tierra y se mantiene unida a ella por la fuerza de la [gravedad]. Los gases más abundantes son el [nitrógeno] y el oxígeno.', extra:['agua','helio']},
    {t:'multi', q:'¿Por qué es fundamental la atmósfera para la vida? Marca todas.', a:['Mantiene una temperatura adecuada','Protege de los rayos dañinos del Sol','Permite el ciclo del agua y la fotosíntesis'], w:['Produce los terremotos','Forma las montañas']},
    {t:'order', q:'Ordena las capas de la atmósfera de la más baja a la más alta.', steps:['Troposfera','Estratosfera','Mesosfera','Termosfera','Exosfera']},
    {t:'spot', q:'Toca la capa en la que ocurren los fenómenos atmosféricos (viento, nubes, lluvia…).', svg:CAPAS(), a:'troposfera', info:'Tropos significa «cambio»: aquí el tiempo cambia constantemente.'},
    {t:'spot', q:'Toca la capa que contiene la capa de ozono.', svg:CAPAS(), a:'estratosfera', info:'El ozono nos protege de la radiación ultravioleta del Sol.'},
    {t:'spot', q:'Toca la capa donde los meteoritos se convierten en estrellas fugaces.', svg:CAPAS(), a:'mesosfera'},
    {t:'match', q:'Une cada capa con su característica.', pairs:[['Troposfera','En ella ocurren los fenómenos atmosféricos'],['Estratosfera','Contiene la capa de ozono'],['Mesosfera','Los meteoritos se convierten en estrellas fugaces'],['Termosfera','Allí está la Estación Espacial Internacional'],['Exosfera','Es la más externa y la más extensa']]},
    {t:'classify', q:'¿Es un elemento o un factor del clima?', bins:['Elemento','Factor'], items:[['temperatura',0],['humedad',0],['viento',0],['precipitaciones',0],['presión atmosférica',0],['latitud',1],['altitud',1],['relieve',1],['influencia del mar',1]]},
    {t:'classify', q:'¿Habla del tiempo atmosférico o del clima?', bins:['Tiempo atmosférico','Clima'],
      items:[['Hoy llueve en Bilbao.',0],['Mañana subirán las temperaturas.',0],['Esta tarde hay niebla.',0],['En el sur de España los veranos suelen ser calurosos.',1],['En Galicia llueve mucho a lo largo del año.',1],['En Canarias las temperaturas son suaves todo el año.',1]]},
    {t:'match', q:'Une cada ciencia con lo que estudia.', pairs:[['Meteorología','El tiempo atmosférico y los fenómenos atmosféricos'],['Climatología','Los climas de los distintos lugares y sus cambios']]},
    {t:'order', q:'Ordena el viento de menor a mayor intensidad.', steps:['Brisa','Vendaval','Huracán'], h:true},
    {t:'fill', q:'Completa.', text:'El aire cálido pesa [menos] y tiende a subir; el aire frío pesa [más] y se queda abajo. Este movimiento del aire se llama [viento].', extra:['nube']},
    {t:'order', q:'Ordena cómo se forma una precipitación.', steps:['El agua de la superficie se evapora','El vapor se condensa y forma nubes','Las gotas se enfrían','Caen a la superficie como lluvia, nieve o granizo']},
    {t:'classify', q:'¿La precipitación cae en estado líquido o sólido?', bins:['Líquido','Sólido'], items:[['lluvia',0],['nieve',1],['granizo',1]]},
    {t:'multi', q:'¿Cuáles son fenómenos ópticos? Marca todos.', a:['el arcoíris','las auroras polares'], w:['la niebla','el granizo','el viento']},
    {t:'write', q:'¿Cómo se llama el fenómeno en el que diminutas gotas de agua quedan suspendidas cerca de la superficie?', a:['niebla','la niebla']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['El clima estudia el tiempo de una zona durante varias décadas.', true],['El tiempo atmosférico cambia muy poco.', false],['La exosfera es la capa más extensa.', true],['La latitud es un elemento del clima.', false]],
      info:'El tiempo cambia rápida y frecuentemente. La latitud es un factor del clima.'},
  ],
  exam: [
    {t:'fill', q:'Completa.', text:'La atmósfera mantiene una [temperatura] adecuada, nos protege de los rayos dañinos del [Sol] y permite el ciclo del agua.', extra:['Luna','montaña']},
    {t:'spot', q:'Toca la capa más externa y más extensa de la atmósfera.', svg:CAPAS(), a:'exosfera'},
    {t:'spot', q:'Toca la capa en la que se encuentra la Estación Espacial Internacional.', svg:CAPAS(), a:'termosfera'},
    {t:'spot', q:'Toca la capa más cercana a la superficie terrestre.', svg:CAPAS(), a:'troposfera'},
    {t:'order', q:'Ordena las capas de la atmósfera de la más alta a la más baja.', steps:['Exosfera','Termosfera','Mesosfera','Estratosfera','Troposfera']},
    {t:'classify', q:'¿Es un elemento o un factor del clima?', bins:['Elemento','Factor'], items:[['viento',0],['humedad',0],['temperatura',0],['altitud',1],['latitud',1],['relieve',1]]},
    {t:'classify', q:'¿Habla del tiempo atmosférico o del clima?', bins:['Tiempo atmosférico','Clima'],
      items:[['Hoy hace mucho viento.',0],['Esta noche helará.',0],['En el norte de Europa los inviernos son muy fríos.',1],['En el desierto casi nunca llueve.',1]]},
    {t:'choice', q:'¿Qué ciencia estudia y predice los cambios del tiempo atmosférico?', a:'La meteorología', w:['La climatología','La geología','La astronomía']},
    {t:'choice', q:'¿Qué significa «tropos», de donde viene la palabra troposfera?', a:'Cambio', w:['Calor','Lejos','Ozono']},
    {t:'order', q:'Ordena de menor a mayor intensidad.', steps:['brisa','vendaval','huracán'], h:true},
    {t:'choice', q:'¿Cómo se forman las nubes?', a:'Por la evaporación del agua de la superficie y su posterior condensación', w:['Por el humo de los volcanes','Por el choque de dos vientos','Por los rayos del Sol']},
    {t:'tf', q:'El granizo es una precipitación en estado sólido.', a:true},
    {t:'write', q:'¿Cómo se llama el movimiento del aire producido porque el aire cálido sube y el frío baja?', a:['viento','el viento']},
    {t:'multi', q:'¿Cuáles son fenómenos atmosféricos? Marca todos.', a:['las nubes','las precipitaciones','la niebla','el viento'], w:['los terremotos','las mareas']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['Los gases más abundantes de la atmósfera son el nitrógeno y el oxígeno.', true],['La climatología estudia el tiempo de mañana.', false],['El arcoíris es un fenómeno óptico.', true]]},
  ]
},
{
  id: 'zonas', num: 2, title: 'Las grandes zonas climáticas',
  hint: 'Zona cálida: entre los trópicos. Zonas templadas: entre los trópicos y los círculos polares. Zonas frías: más allá de los círculos polares.',
  questions: [
    {t:'spot', q:'Toca la zona cálida.', svg:ZONAS(), a:'calida', info:'Está entre el trópico de Cáncer y el de Capricornio, a los dos lados del ecuador.'},
    {t:'spot', q:'Toca las dos zonas templadas.', svg:ZONAS(), a:['templada_n','templada_s']},
    {t:'spot', q:'Toca las dos zonas frías.', svg:ZONAS(), a:['fria_n','fria_s']},
    {t:'spot', q:'Toca la zona climática en la que está España.', svg:ZONAS(), a:'templada_n', info:'España está en la zona templada del hemisferio norte.'},
    {t:'match', q:'Une cada zona con su temperatura.', pairs:[['Zona cálida','Más de 20 °C'],['Zona templada','Entre 0 y 20 °C de media'],['Zona fría','Bajas todo el año']]},
    {t:'classify', q:'¿A qué zona pertenece cada clima?', bins:['Zona cálida','Zona templada','Zona fría'],
      items:[['ecuatorial',0],['tropical lluvioso',0],['tropical seco',0],['desértico',0],['oceánico',1],['mediterráneo',1],['continental',1],['subtropical',1],['polar',2],['de alta montaña',2]]},
    {t:'match', q:'Une cada clima con su descripción.', pairs:[['Ecuatorial','Unos 25 °C y lluvias abundantes todo el año'],['Desértico','Lluvias escasas y gran diferencia de temperatura entre el día y la noche'],
      ['Mediterráneo','Veranos calurosos, inviernos suaves y lluvias en otoño y primavera'],['Continental','Inviernos fríos y veranos calurosos']]},
    {t:'choice', q:'¿En qué clima se encuentran las grandes selvas y los ríos más caudalosos?', a:'Ecuatorial', w:['Desértico','Polar','Continental']},
    {t:'choice', q:'¿Qué clima tiene temperaturas suaves por la influencia del mar y lluvias regulares todo el año?', a:'Oceánico', w:['Continental','Desértico','Tropical seco']},
    {t:'choice', q:'¿Qué clima es parecido al mediterráneo, pero con más lluvias y temperaturas suaves todo el año?', a:'Subtropical', w:['Polar','Continental','Ecuatorial']},
    {t:'choice', q:'¿En qué clima está el archipiélago canario?', a:'Subtropical', w:['Polar','Continental','Ecuatorial']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['En la zona templada se diferencian claramente las cuatro estaciones.', true],['En la zona cálida las estaciones son como las nuestras.', false],
      ['En las zonas polares los rayos del Sol llegan muy inclinados.', true],['En el clima polar llueve muchísimo.', false]],
      info:'En la zona cálida no hay estaciones como las nuestras, y en el clima polar las precipitaciones son casi inexistentes.'},
    {t:'classify', q:'¿Clima polar o de alta montaña?', bins:['Polar','De alta montaña'], items:[['Precipitaciones casi inexistentes',0],['El agua está en forma de hielo',0],['Presión atmosférica baja',1],['Precipitaciones frecuentes en forma de nieve',1]]},
    {t:'fill', q:'Completa.', text:'La zona cálida está entre el [ecuador] y los trópicos. Las zonas templadas están entre los trópicos y los [círculos] polares.', extra:['polos','meridianos']},
    {t:'write', q:'¿Cómo se llaman las tres grandes zonas climáticas de la Tierra? Escribe la que falta: cálida, templada y…', a:['fría','zona fría','la zona fría']},
    {t:'order', q:'Ordena las líneas de norte a sur.', steps:['Círculo polar ártico','Trópico de Cáncer','Ecuador','Trópico de Capricornio','Círculo polar antártico']},
  ],
  exam: [
    {t:'spot', q:'Toca la zona templada del hemisferio sur.', svg:ZONAS(), a:'templada_s'},
    {t:'spot', q:'Toca la zona fría del hemisferio norte.', svg:ZONAS(), a:'fria_n'},
    {t:'spot', q:'Toca la zona en la que no existen las cuatro estaciones como las conocemos.', svg:ZONAS(), a:'calida'},
    {t:'classify', q:'¿A qué zona pertenece cada clima?', bins:['Zona cálida','Zona templada','Zona fría'], items:[['ecuatorial',0],['desértico',0],['mediterráneo',1],['oceánico',1],['polar',2],['de alta montaña',2]]},
    {t:'match', q:'Une cada clima con su descripción.', pairs:[['Tropical lluvioso','Lluvias concentradas en la estación de lluvias'],['Tropical seco','Casi nunca llueve en verano'],['Oceánico','Temperaturas suaves y lluvias regulares'],['Subtropical','Temperaturas cálidas y suaves todo el año']]},
    {t:'choice', q:'¿Qué temperatura media tiene la zona cálida?', a:'Más de 20 °C', w:['Entre 0 y 20 °C','Menos de 0 °C','Siempre 10 °C']},
    {t:'choice', q:'¿En qué clima hay inviernos fríos, veranos calurosos y lluvias moderadas?', a:'Continental', w:['Ecuatorial','Subtropical','Polar']},
    {t:'choice', q:'¿En qué zona climática está España?', a:'En la zona templada del hemisferio norte', w:['En la zona cálida','En la zona fría','En la zona templada del hemisferio sur']},
    {t:'tf', q:'Las zonas templadas están en los dos hemisferios.', a:true},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['En el clima ecuatorial la temperatura es de unos 25 °C todo el año.', true],['En el clima desértico la temperatura apenas cambia entre el día y la noche.', false],['El clima de alta montaña tiene temperaturas muy bajas.', true]]},
    {t:'multi', q:'¿Qué climas son de la zona templada? Marca todos.', a:['oceánico','mediterráneo','continental','subtropical'], w:['ecuatorial','polar']},
    {t:'fill', q:'Completa.', text:'Las zonas frías están entre los círculos [polares] y los [polos], y también en zonas de alta montaña.', extra:['trópicos','ecuador']},
    {t:'choice', q:'¿Por qué hace frío todo el año en las zonas polares?', a:'Porque los rayos del Sol llegan muy inclinados', w:['Porque allí nunca sale el Sol','Porque hay mucho viento','Porque están cerca del ecuador']},
    {t:'write', q:'¿Qué clima de la zona templada es el de Canarias?', a:['subtropical','el subtropical','clima subtropical']},
    {t:'order', q:'Ordena las líneas de sur a norte.', steps:['Círculo polar antártico','Trópico de Capricornio','Ecuador','Trópico de Cáncer','Círculo polar ártico']},
  ]
},
{
  id: 'ecosistemas', num: 3, title: 'Ecosistemas y paisajes del planeta',
  hint: 'El clima decide el paisaje: desiertos, sabanas, selvas, bosques y tundras.',
  questions: [
    {t:'match', q:'Une cada paisaje con su descripción.', pairs:[['Desierto','Clima árido con precipitaciones escasas o nulas'],['Sabana','Grandes praderas con pocos árboles'],['Selva','Gran diversidad biológica'],['Bosque','Abundancia de árboles'],['Tundra','Paisaje de zonas subglaciares']]},
    {t:'classify', q:'¿Qué vegetación es propia de cada paisaje?', bins:['Desierto','Selva','Tundra'],
      items:[['cactus y plantas de hojas carnosas',0],['arbustos dispersos',0],['árboles y plantas de hojas enormes',1],['musgos',2],['líquenes',2]]},
    {t:'choice', q:'¿En qué zona climática se encuentran las selvas?', a:'En la zona cálida', w:['En la zona fría','En la zona templada','En todas']},
    {t:'choice', q:'¿En qué zona climática se encuentran las tundras?', a:'En la zona fría', w:['En la zona cálida','En la zona templada','En el ecuador']},
    {t:'choice', q:'¿Dónde puede haber desiertos?', a:'En la zona cálida, en la templada y en la fría', w:['Solo en la zona cálida','Solo en la zona fría','Solo en España']},
    {t:'classify', q:'¿Cuáles son tipos de bosque y cuáles tipos de tundra?', bins:['Bosque','Tundra'], items:[['taiga',0],['bosque templado',0],['bosque mediterráneo',0],['ártica',1],['alpina',1],['antártica',1]]},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['En las selvas llueve muchísimo y hace calor todo el año.', true],['La sabana tiene muchos árboles muy juntos.', false],['En los bosques hay árboles de hoja caduca y de hoja perenne.', true],['En la tundra hay poca diversidad de animales.', true]]},
    {t:'choice', q:'Comparando la sabana y la selva, ¿en qué se diferencian sus lluvias?', a:'En la sabana llueve en una sola estación; en la selva, todo el año', w:['En la sabana llueve todo el año; en la selva, nunca','En las dos llueve igual','En ninguna llueve']},
    {t:'multi', q:'¿Qué paisajes encontramos en España? Marca todos.', a:['bosque templado','bosque mediterráneo'], w:['selva','tundra polar','sabana']},
    {t:'write', q:'¿Cómo se llama el bosque frío formado sobre todo por pinos?', a:['taiga','la taiga']},
    {t:'classify', q:'¿Desierto cálido o desierto frío? (Fíjate en la zona climática.)', bins:['Puede ser de la zona cálida','Puede ser de la zona fría'], items:[['Sáhara',0],['desierto de Arabia',0],['desiertos de Groenlandia y la Antártida',1]]},
    {t:'choice', q:'¿Qué paisaje tiene grandes praderas con matorrales, arbustos y pocos árboles?', a:'La sabana', w:['La selva','La taiga','El bosque mediterráneo']},
    {t:'tf', q:'Entre 2010 y 2015 el mundo perdió millones de hectáreas de bosque por la actividad humana.', a:true},
  ],
  exam: [
    {t:'match', q:'Une cada paisaje con su vegetación.', pairs:[['Desierto','Cactus y arbustos'],['Sabana','Hierba, matorrales y pocos árboles'],['Selva','Árboles y plantas de hojas enormes'],['Tundra','Musgos, líquenes y hierbas']]},
    {t:'choice', q:'¿En qué zona climática están los bosques?', a:'En la zona templada', w:['En la zona fría','En el ecuador','En los polos']},
    {t:'choice', q:'¿Qué paisaje tiene la mayor diversidad biológica?', a:'La selva', w:['El desierto','La tundra','La sabana']},
    {t:'classify', q:'¿Qué paisaje es?', bins:['Selva','Sabana','Desierto'], items:[['Hace calor y llueve todo el año',0],['Hay muchísimos insectos, aves y anfibios',0],['Llueve mucho en una sola estación',1],['Grandes praderas con pocos árboles',1],['Casi nunca llueve',2],['Mucho calor de día y frío de noche',2]]},
    {t:'tf', q:'Los desiertos solo existen en la zona cálida.', a:false, info:'También hay desiertos fríos.'},
    {t:'multi', q:'¿Cuáles son tipos de bosque? Marca todos.', a:['taiga','bosque templado','bosque mediterráneo'], w:['ártica','alpina','sabana semiárida']},
    {t:'choice', q:'¿Qué paisaje predomina en las zonas subglaciares, cerca de los polos?', a:'La tundra', w:['La selva','La sabana','El desierto cálido']},
    {t:'write', q:'¿Cómo se llama el paisaje de praderas con pocos árboles de la zona cálida, como el de África?', a:['sabana','la sabana']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['La tundra tiene mucha diversidad de animales.', false],['En España hay bosques templados y mediterráneos.', true],['La vegetación del desierto está adaptada a la falta de agua.', true]]},
    {t:'choice', q:'¿Por qué en la selva hay tantos seres vivos?', a:'Porque hace calor y llueve mucho durante todo el año', w:['Porque hace mucho frío','Porque casi nunca llueve','Porque no hay árboles']},
    {t:'classify', q:'¿A qué zona climática pertenece cada paisaje?', bins:['Zona cálida','Zona templada','Zona fría'], items:[['selva',0],['sabana',0],['bosque mediterráneo',1],['bosque templado',1],['tundra',2]]},
    {t:'choice', q:'¿Qué tipo de hoja tienen los árboles de los bosques?', a:'Hay árboles de hoja caduca y de hoja perenne', w:['Todos tienen hoja caduca','Todos tienen hoja perenne','No tienen hojas']},
    {t:'match', q:'Une cada paisaje con un tipo.', pairs:[['Desierto','cálido o frío'],['Bosque','taiga'],['Tundra','alpina'],['Selva','monzónica']]},
    {t:'choice', q:'¿Qué animales hay sobre todo en la tundra?', a:'Mamíferos, con poca diversidad', w:['Monos y loros','Camellos','Tortugas marinas']},
    {t:'tf', q:'El clima es el principal condicionante de los ecosistemas y paisajes.', a:true},
  ]
},
{
  id: 'relieve', num: 4, title: 'El relieve de Europa',
  hint: 'Montañas antiguas (redondeadas, en el norte y el centro), montañas jóvenes (altas, en el sur) y grandes llanuras en el centro.',
  questions: [
    {t:'fill', q:'Completa.', text:'Europa está en el hemisferio [norte]. Es el segundo continente más [pequeño], después de Oceanía. Junto con Asia forma [Eurasia].', extra:['sur','grande','Pangea']},
    {t:'match', q:'Une cada punto cardinal con el límite de Europa.', pairs:[['Norte','Océano Glacial Ártico'],['Sur','Mar Mediterráneo'],['Oeste','Océano Atlántico'],['Este','Montes Urales, mar Caspio, Cáucaso y mar Negro']]},
    {t:'classify', q:'¿Montañas antiguas o jóvenes?', bins:['Antiguas (poco elevadas y redondeadas)','Jóvenes (muy altas)'],
      items:[['macizo Central francés',0],['montes Escandinavos',0],['montes Urales',0],['Pirineos',1],['Alpes',1],['Apeninos',1],['Cárpatos',1],['Cáucaso',1]]},
    {t:'choice', q:'¿Cuál es el pico más alto de Europa?', a:'El monte Elbrús, en el Cáucaso (5 642 m)', w:['El Mont Blanc, en los Alpes','El Mulhacén, en Sierra Nevada','El Aneto, en los Pirineos']},
    {t:'choice', q:'¿Qué montañas hacen de frontera natural entre Europa y Asia?', a:'Los montes Urales', w:['Los Alpes','Los Pirineos','Los Apeninos']},
    {t:'choice', q:'¿Cuál es la gran llanura del centro de Europa?', a:'La Gran Llanura Europea', w:['La Meseta Central','La llanura del Po','La estepa siberiana']},
    {t:'classify', q:'¿Es una península, un cabo o un golfo?', bins:['Península','Cabo','Golfo'],
      items:[['ibérica',0],['itálica',0],['balcánica',0],['escandinava',0],['Norte',1],['Fisterra',1],['San Vicente',1],['Génova',2],['Bizkaia',2],['Botnia',2]]},
    {t:'classify', q:'¿La isla está en el océano Atlántico o en el mar Mediterráneo?', bins:['Océano Atlántico','Mar Mediterráneo'],
      items:[['Islandia',0],['Gran Bretaña',0],['Irlanda',0],['Azores',0],['Córcega',1],['Cerdeña',1],['Sicilia',1],['Creta',1],['Chipre',1]]},
    {t:'tf', q:'Las costas europeas son bastante recortadas: tienen muchas penínsulas, cabos y golfos.', a:true},
    {t:'choice', q:'¿Qué separa Europa de África?', a:'El estrecho de Gibraltar', w:['Los montes Urales','El mar Báltico','El Cáucaso']},
    {t:'order', q:'Raquel, Samuel y Adrián recorren las montañas de Europa desde los montes Escandinavos hasta las cordilleras Béticas, de norte a sur. Ordena su ruta.', steps:['Montes Escandinavos','Montes Cárpatos','Alpes','Macizo Central francés','Pirineos','Cordilleras Béticas'],
      hint:'Empieza por el extremo norte, en la península escandinava.'},
    {t:'write', q:'¿Cómo se llama la península en la que están España y Portugal?', a:['ibérica','península ibérica','la península ibérica']},
    {t:'fill', q:'Completa.', text:'Las montañas [jóvenes] son muy altas y están en el sur de Europa. Los macizos [antiguos] son poco elevados, de forma redondeada, y están en el norte y el centro.', extra:['nuevas','bajas']},
    {t:'choice', q:'¿Qué es la huella ecológica de Europa?', a:'Una de las mayores del mundo: harían falta más de dos planetas si todos vivieran así', w:['La más pequeña del mundo','Una ruta de montaña','Un tipo de relieve']},
    {t:'multi', q:'¿Qué montañas son jóvenes? Marca todas.', a:['Alpes','Pirineos','Cáucaso'], w:['montes Urales','montes Escandinavos','macizo Central']},
  ],
  exam: [
    {t:'match', q:'Une cada límite de Europa con su punto cardinal.', pairs:[['Océano Atlántico','Oeste'],['Océano Glacial Ártico','Norte'],['Mar Mediterráneo','Sur'],['Montes Urales','Este']]},
    {t:'classify', q:'¿Montañas antiguas o jóvenes?', bins:['Antiguas','Jóvenes'], items:[['montes Urales',0],['macizo Central francés',0],['montes Escandinavos',0],['Alpes',1],['Pirineos',1],['Cáucaso',1]]},
    {t:'choice', q:'¿Dónde está el monte Elbrús, el pico más alto de Europa?', a:'En el Cáucaso', w:['En los Alpes','En los Pirineos','En los Urales']},
    {t:'choice', q:'¿Qué continente es más pequeño que Europa?', a:'Oceanía', w:['Asia','África','América']},
    {t:'classify', q:'¿Es una península, un cabo o un golfo?', bins:['Península','Cabo','Golfo'], items:[['itálica',0],['Jutlandia',0],['Norte',1],['Fisterra',1],['León',2],['Génova',2]]},
    {t:'classify', q:'¿La isla está en el océano Atlántico o en el mar Mediterráneo?', bins:['Océano Atlántico','Mar Mediterráneo'], items:[['Irlanda',0],['Madeira',0],['Canarias',0],['Malta',1],['Sicilia',1],['Baleares',1]]},
    {t:'choice', q:'¿Cómo son los macizos y montañas antiguos?', a:'Poco elevados y de forma redondeada', w:['Muy altos y con picos afilados','Volcanes activos','Llanos como una mesa']},
    {t:'choice', q:'¿Dónde se localizan las montañas jóvenes de Europa?', a:'En el sur del continente', w:['En el norte','En el centro','En las islas']},
    {t:'tf', q:'Europa y Asia forman juntos Eurasia.', a:true},
    {t:'write', q:'¿Cómo se llama el estrecho que separa Europa de África?', a:['Gibraltar','estrecho de Gibraltar','el estrecho de Gibraltar']},
    {t:'multi', q:'¿Cuáles son penínsulas europeas? Marca todas.', a:['ibérica','itálica','balcánica','escandinava'], w:['Bizkaia','Sicilia']},
    {t:'choice', q:'¿Qué hay en el centro de Europa?', a:'Grandes llanuras, como la Gran Llanura Europea', w:['Las montañas más altas','Un gran desierto','Un mar interior']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['Los Pirineos son montañas jóvenes.', true],['Los Urales separan Europa de África.', false],['Córcega es una isla del Mediterráneo.', true]]},
    {t:'fill', q:'Completa.', text:'Al este, Europa limita con los montes [Urales], el mar Caspio, el Cáucaso y el mar [Negro].', extra:['Alpes','Rojo']},
    {t:'choice', q:'¿Qué penínsulas están en el sur de Europa?', a:'Ibérica, itálica y balcánica', w:['Escandinava y de Kola','Jutlandia y escandinava','Solo la ibérica']},
  ]
},
{
  id: 'aguas', num: 5, title: 'Las aguas de Europa',
  hint: 'Vertiente ártica y atlántica: ríos largos y caudalosos. Vertiente mediterránea: ríos cortos, poco caudalosos e irregulares.',
  questions: [
    {t:'match', q:'Une cada costa con el océano que la baña.', pairs:[['Costa norte','Océano Glacial Ártico'],['Costa oeste','Océano Atlántico']]},
    {t:'multi', q:'¿Cuáles son mares interiores? Marca todos.', a:['mar Negro','mar Caspio'], w:['mar Báltico','mar Cantábrico','mar Egeo']},
    {t:'classify', q:'¿A qué vertiente pertenece cada río?', bins:['Ártica','Atlántica','Mediterránea'],
      items:[['Pechora',0],['Dvina Septentrional',0],['Rin',1],['Sena',1],['Loira',1],['Tajo',1],['Guadalquivir',1],['Ebro',2],['Ródano',2],['Tíber',2],['Po',2]]},
    {t:'classify', q:'¿Dónde desemboca cada río?', bins:['Mar Negro','Mar Caspio'], items:[['Danubio',0],['Dniéper',0],['Don',0],['Volga',1],['Ural',1]]},
    {t:'choice', q:'¿Cuál es el río más largo y caudaloso de Europa?', a:'El Volga (3 530 km)', w:['El Danubio','El Rin','El Tajo']},
    {t:'choice', q:'¿Cómo son los ríos de la vertiente mediterránea?', a:'Cortos, poco caudalosos e irregulares', w:['Largos y muy caudalosos','Helados todo el año','Navegables y regulares']},
    {t:'choice', q:'¿Cómo son los ríos de la vertiente atlántica?', a:'Generalmente caudalosos y regulares', w:['Cortos e irregulares','Siempre secos','Muy cortos y helados']},
    {t:'match', q:'Une cada lago con dónde está.', pairs:[['Ladoga','Rusia (el más grande de Europa)'],['Lemán','Entre Francia y Suiza'],['Constanza','Entre Alemania, Austria y Suiza'],['Prespa','Grecia']]},
    {t:'classify', q:'¿Dónde están los lagos más grandes, los medianos y los pequeños?', bins:['Norte (los más grandes)','Centro, en los Alpes','Sur, zona mediterránea (más pequeños)'],
      items:[['Ladoga',0],['Onega',0],['Lemán',1],['Constanza',1],['Laguna de Venecia',2],['Prespa',2]]},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['El Volga desemboca en el mar Caspio.', true],['El Ebro es un río de la vertiente atlántica.', false],['Los ríos que desembocan en mares interiores son largos y navegables.', true],['El Danubio desemboca en el mar Báltico.', false]],
      info:'El Ebro es de la vertiente mediterránea y el Danubio desemboca en el mar Negro.'},
    {t:'multi', q:'¿Qué ríos españoles son de la vertiente atlántica? Marca todos.', a:['Duero','Tajo','Guadalquivir'], w:['Ebro']},
    {t:'choice', q:'¿En qué situación está casi todo el territorio español en cuanto al agua que consume cada año?', a:'En una situación grave', w:['Sin problemas','Con problemas bajos','Le sobra agua']},
    {t:'tf', q:'Aunque Europa no es un continente árido, el suministro de agua preocupa a casi la mitad de la población de la Unión Europea.', a:true},
    {t:'write', q:'¿En qué mar interior desemboca el Volga?', a:['Caspio','mar Caspio','el mar Caspio','en el mar Caspio']},
    {t:'multi', q:'¿Cuáles son mares que bañan Europa? Marca todos.', a:['Báltico','Cantábrico','Adriático','Egeo','Tirreno'], w:['mar Rojo','mar Caribe']},
  ],
  exam: [
    {t:'classify', q:'¿A qué vertiente pertenece cada río?', bins:['Ártica','Atlántica','Mediterránea'], items:[['Pechora',0],['Elba',1],['Duero',1],['Vístula',1],['Ebro',2],['Po',2]]},
    {t:'classify', q:'¿Dónde desemboca cada río?', bins:['Mar Negro','Mar Caspio'], items:[['Danubio',0],['Dniéster',0],['Don',0],['Volga',1],['Ural',1]]},
    {t:'choice', q:'¿Cuánto mide el Volga, el río más largo de Europa?', a:'3 530 km', w:['353 km','35 km','35 300 km']},
    {t:'choice', q:'¿Por qué los ríos mediterráneos son cortos e irregulares?', a:'Por el clima y el relieve de la zona', w:['Porque están helados','Porque desembocan en el Ártico','Porque llueve todo el año']},
    {t:'choice', q:'¿Cuáles son los dos lagos más grandes de Europa?', a:'Ladoga y Onega, en Rusia', w:['Lemán y Constanza','Prespa y Venecia','Garda y Como']},
    {t:'match', q:'Une cada río con dónde desemboca.', pairs:[['Volga','Mar Caspio'],['Danubio','Mar Negro'],['Tajo','Océano Atlántico'],['Ebro','Mar Mediterráneo']]},
    {t:'tf', q:'Los ríos de la vertiente ártica suelen ser caudalosos y de régimen irregular.', a:true},
    {t:'multi', q:'¿Cuáles son ríos de la vertiente mediterránea? Marca todos.', a:['Ebro','Ródano','Tíber','Po'], w:['Sena','Rin']},
    {t:'choice', q:'¿Dónde están los lagos centroeuropeos, como el Lemán o el Constanza?', a:'A lo largo de los Alpes', w:['En el desierto','En la península ibérica','En las islas del Atlántico']},
    {t:'write', q:'¿Cómo se llaman los dos mares interiores de Europa? Escribe el que falta: mar Negro y mar…', a:['Caspio','mar Caspio']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['El mar Mediterráneo baña el sur de Europa.', true],['El Guadalquivir es de la vertiente mediterránea.', false],['La mayoría de países europeos no tiene una situación problemática de agua.', true]]},
    {t:'choice', q:'¿Qué océano baña las costas del norte de Europa?', a:'El océano Glacial Ártico', w:['El océano Índico','El océano Pacífico','El océano Atlántico Sur']},
    {t:'classify', q:'¿El lago es grande del norte o pequeño del sur?', bins:['Grande, del norte','Pequeño, del sur'], items:[['Onega',0],['Ladoga',0],['Prespa',1],['Laguna de Venecia',1]]},
    {t:'choice', q:'¿Cómo son los ríos que desembocan en los mares interiores?', a:'Largos, caudalosos y navegables', w:['Cortos y secos','Helados todo el año','Muy cortos e irregulares']},
    {t:'multi', q:'¿Qué ríos desembocan en el océano Atlántico? Marca todos.', a:['Loira','Sena','Rin'], w:['Volga','Danubio','Ródano']},
  ]
},
{
  id: 'paisajes', num: 6, title: 'Climas y paisajes de Europa',
  hint: 'Europa está en la zona templada: clima mediterráneo en el sur, oceánico en el centro y el norte, continental en el este.',
  questions: [
    {t:'match', q:'Une cada clima con dónde está en Europa.', pairs:[['Mediterráneo','Países bañados por el mar Mediterráneo'],['Oceánico','Centro y norte del continente'],['Continental','Este y noreste'],['Polar','Cerca del círculo polar ártico'],['Subtropical','Archipiélago canario']]},
    {t:'classify', q:'¿A qué paisaje pertenece cada vegetación?', bins:['Oceánico','Mediterráneo','Continental','Polar'],
      items:[['robles y hayas',0],['landas',0],['pinos, encinas y alcornoques',1],['romero, brezo y jara',1],['taiga',2],['praderas y estepas',2],['tundra: líquenes y musgos',3]]},
    {t:'choice', q:'¿Qué especies ha introducido el ser humano en el paisaje mediterráneo para su explotación?', a:'El olivo y la vid', w:['El roble y el haya','Los musgos y los líquenes','El abeto y el pino']},
    {t:'choice', q:'¿Cómo son las lluvias del paisaje oceánico?', a:'Abundantes durante todo el año', w:['Escasas e irregulares','Solo en verano','En forma de nieve siempre']},
    {t:'choice', q:'¿Cómo son las lluvias del paisaje mediterráneo?', a:'Escasas e irregulares', w:['Abundantes todo el año','Inexistentes','Siempre en forma de granizo']},
    {t:'order', q:'Ordena la vegetación de alta montaña de menos a más altitud.', steps:['Bosques caducifolios','Bosques de hoja perenne (pinos y abetos)','Prados']},
    {t:'classify', q:'¿Tundra o taiga?', bins:['Tundra','Taiga'], items:[['líquenes, musgos y arbustos pequeños',0],['en el extremo norte de Finlandia, Rusia e Islandia',0],['bosque formado sobre todo por pinos',1],['paisaje continental del norte y el este',1]]},
    {t:'choice', q:'¿Qué caracteriza al paisaje continental?', a:'Grandes diferencias de temperatura entre invierno y verano', w:['Temperaturas suaves todo el año','Lluvias abundantes todo el año','Clima subtropical']},
    {t:'write', q:'¿Cómo se llaman las zonas del paisaje oceánico donde abundan los matorrales y los arbustos?', a:['landas','landa','las landas']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['En Europa hay climas de la zona templada.', true],['El clima de alta montaña está en las grandes cordilleras.', true],['La encina es un árbol de hoja caduca.', false],['El paisaje polar tiene temperaturas bajas todo el año.', true]],
      info:'La encina es de hoja perenne.'},
    {t:'choice', q:'¿Por qué el paisaje oceánico tiene temperaturas suaves y lluvias abundantes?', a:'Por la influencia del océano Atlántico y del mar del Norte', w:['Porque está en el ecuador','Por la altitud','Porque está en el centro de un continente']},
    {t:'multi', q:'¿Qué árboles son propios del bosque mediterráneo? Marca todos.', a:['pino','encina','alcornoque'], w:['haya','roble']},
    {t:'tf', q:'La Comisión Europea propuso crear una «infraestructura verde» que proteja los recursos naturales.', a:true},
  ],
  exam: [
    {t:'match', q:'Une cada paisaje con su vegetación.', pairs:[['Oceánico','Robles, hayas, praderas y landas'],['Mediterráneo','Pinos, encinas, alcornoques y romero'],['Continental','Taiga, bosque mixto, praderas y estepas'],['Polar','Tundra: líquenes, musgos y arbustos pequeños']]},
    {t:'choice', q:'¿Dónde está el clima continental en Europa?', a:'En el este y el noreste', w:['En el sur','En Canarias','En las costas occidentales']},
    {t:'choice', q:'¿Qué clima tiene el archipiélago canario?', a:'Subtropical', w:['Polar','Continental','Oceánico']},
    {t:'classify', q:'¿A qué paisaje pertenece cada vegetación?', bins:['Oceánico','Mediterráneo','Polar'], items:[['hayas',0],['robles',0],['alcornoques',1],['jara',1],['musgos',2],['líquenes',2]]},
    {t:'choice', q:'¿Cómo es el bosque de la taiga?', a:'Un bosque formado sobre todo por pinos, poco habitado', w:['Una selva tropical','Una pradera sin árboles','Un bosque de encinas']},
    {t:'tf', q:'El olivo y la vid son especies introducidas por el ser humano en el paisaje mediterráneo.', a:true},
    {t:'order', q:'Sube una montaña europea. Ordena lo que encuentras de abajo arriba.', steps:['Bosques caducifolios','Pinos y abetos','Prados']},
    {t:'choice', q:'¿Dónde está el paisaje polar en Europa?', a:'En el extremo norte de países como Finlandia y Rusia, y en Islandia', w:['En el sur de España','En Italia','En el centro de Francia']},
    {t:'multi', q:'¿Qué climas encontramos en Europa? Marca todos.', a:['mediterráneo','oceánico','continental','de montaña'], w:['ecuatorial','tropical lluvioso']},
    {t:'write', q:'¿Qué clima predomina en los países bañados por el mar Mediterráneo?', a:['mediterráneo','el mediterráneo','clima mediterráneo']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['El clima oceánico se extiende por el centro y norte de Europa.', true],['La taiga está en el sur de Europa.', false],['En el paisaje continental hay grandes diferencias de temperatura.', true]]},
    {t:'choice', q:'¿Qué es una landa?', a:'Una zona del paisaje oceánico con matorrales y arbustos', w:['Un tipo de río','Un desierto frío','Un árbol de hoja perenne']},
    {t:'classify', q:'¿Hoja caduca o perenne?', bins:['Caduca (pierde la hoja)','Perenne'], items:[['roble',0],['haya',0],['pino',1],['encina',1],['alcornoque',1]]},
    {t:'choice', q:'¿De qué depende la vegetación del paisaje de alta montaña?', a:'De la altitud', w:['De la latitud solamente','Del color del suelo','De la cercanía a un río']},
    {t:'choice', q:'Las peculiaridades del clima de Europa hacen que…', a:'haya paisajes distintos, con vegetación y fauna propias', w:['todo el continente tenga el mismo paisaje','no haya bosques','solo haya desiertos']},
  ]
},
];

/* Ficha de clase: preguntas fijas, con nota. sec = apartado */
const FICHAS_DATA = [
  [
    {sec:'atmosfera', t:'match', q:'Une cada capa de la atmósfera con su característica.', pairs:[['Troposfera','Se suceden los fenómenos atmosféricos'],['Mesosfera','Los meteoritos se convierten en estrellas fugaces'],['Estratosfera','Contiene la capa de ozono'],['Exosfera','Es la más externa y extensa']]},
    {sec:'zonas', t:'spot', q:'Toca las dos zonas templadas de la Tierra.', svg:ZONAS(), a:['templada_n','templada_s']},
    {sec:'zonas', t:'classify', q:'¿Clima polar o de alta montaña?', bins:['Polar','De alta montaña'], items:[['Las precipitaciones son casi inexistentes',0],['El agua está en forma de nieve o hielo',0],['Las precipitaciones son frecuentes en forma de nieve',1],['La presión atmosférica es baja',1]]},
    {sec:'ecosistemas', t:'choice', q:'Compara la sabana y la selva. ¿Qué tienen en común?', a:'Las dos están en la zona cálida', w:['Las dos tienen lluvias todo el año','Las dos tienen pocos árboles','Las dos están en la zona fría']},
    {sec:'relieve', t:'classify', q:'¿Montañas antiguas o jóvenes?', bins:['Antiguas','Jóvenes'], items:[['montes Escandinavos',0],['macizo Central',0],['Cárpatos',1],['Alpes',1],['Pirineos',1]]},
    {sec:'aguas', t:'classify', q:'Clasifica los ríos por su vertiente.', bins:['Atlántica','Mediterránea'], items:[['Loira',0],['Rin',0],['Duero',0],['Ródano',1],['Tíber',1],['Ebro',1]]},
    {sec:'paisajes', t:'classify', q:'Relaciona cada tipo de vegetación con su paisaje.', bins:['Oceánico','Mediterráneo','Continental'], items:[['landa',0],['robles y hayas',0],['pinos, encinas y alcornoques',1],['pradera y estepa',2]]},
  ],
];
