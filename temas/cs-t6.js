/* =====================================================================
   DATOS DEL TEMA  ·  Ciencias Sociales 6º · Tema 6
   Economía, sociedad y cultura (siglos XIX, XX y XXI)
   ---------------------------------------------------------------------
   Tipos de pregunta: choice, multi, tf, tflist, classify, match, order,
   fill, num, write, spot (tocar en un esquema: a:'id' o a:['id1','id2']).
   Nota: el libro dice que la Revolución Industrial empezó en Gran Bretaña
   «hacia 1800»; no se pregunta ese año exacto.
   ===================================================================== */
const CONFIG = {
  clave: 'rep6_cs_t6',
  asignatura: 'Ciencias Sociales', curso: '6º de Primaria', tema: 6,
  titulo: 'Economía, sociedad y cultura',
  sub: 'La Revolución Industrial, la sociedad de clases, las ciudades y los inventos del siglo XIX, los movimientos artísticos, la economía de los siglos XX y XXI y los medios de comunicación.',
  hero: '🏭',
  ronda: 6,
  examenes: 5,
};

/* ---- Esquema de una ciudad industrial del siglo XIX (sin nombres: hay que reconocer cada zona) ----
   ids: ensanche, casco (ciudad antigua), estacion, extrarradio, fabrica */
const CIUDAD = () => {
  const zona = (id, nombre, x, y, w, h, dentro) => `<g data-z="${id}" aria-label="${nombre}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/><g style="pointer-events:none">${dentro}</g></g>`;
  let man = ''; for (let f = 0; f < 3; f++) for (let c = 0; c < 4; c++) man += `<rect x="${26 + c * 58}" y="${26 + f * 46}" width="42" height="32" rx="7" style="fill:#f6d365"/>`;
  const casco = [[282,24,30,22,-8],[318,30,26,30,6],[350,22,22,26,-4],[380,34,26,20,10],[284,62,24,34,4],[314,70,30,22,-10],[352,60,20,30,8],[378,66,28,24,-6],[290,108,34,22,6],[330,104,22,30,-8],[360,112,26,20,4],[296,138,26,18,-4],[340,140,30,16,8],[378,138,26,20,-10]]
    .map(([x, y, w, h, r]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" transform="rotate(${r} ${x + w / 2} ${y + h / 2})" style="fill:#b39ddb"/>`).join('');
  const casa = (x, y, r) => `<g transform="rotate(${r} ${x + 11} ${y + 9})"><rect x="${x}" y="${y}" width="22" height="16" style="fill:#f0905f"/><path d="M${x - 3} ${y} L${x + 11} ${y - 10} L${x + 25} ${y} Z" style="fill:#c8643a"/></g>`;
  const casas = [[24,206,-8],[60,196,12],[98,212,-4],[140,200,9],[176,216,-12],[214,198,5],[262,210,-6],[300,200,10],[30,246,6],[72,258,-10],[112,244,4],[150,262,-6],[196,248,12],[238,260,-4],[282,246,8],[310,276,-8],[40,292,10],[84,300,-6],[128,290,8],[170,304,-10],[214,292,4],[256,302,-8]]
    .map(([x, y, r]) => casa(x, y, r)).join('');
  const estacion = `<path d="M448 104 Q510 36 572 104 Z" style="fill:#5aa9e6"/><rect x="448" y="104" width="124" height="34" style="fill:#5aa9e6"/>
    <path d="M470 104 V138 M494 104 V138 M526 104 V138 M550 104 V138" class="deco" style="stroke-width:1.5"/>
    <path d="M438 150 H584 M438 158 H584" class="deco"/>${[0,1,2,3,4,5,6,7,8,9].map(i => `<path d="M${444 + i * 15} 146 V162" class="deco" style="stroke-width:1.5"/>`).join('')}`;
  const fabrica = `<path d="M372 262 L402 234 V262 L432 234 V262 L462 234 V262 L492 234 V262 L522 234 V262 Z" style="fill:#3b3b3b"/>
    <rect x="372" y="262" width="168" height="54" style="fill:#3b3b3b"/>
    ${[386,416,446,476,506].map(x => `<rect x="${x}" y="276" width="16" height="16" style="fill:#f6d365"/>`).join('')}
    <rect x="548" y="216" width="18" height="100" style="fill:#ef8a8a"/><rect x="572" y="232" width="14" height="84" style="fill:#ef8a8a"/>
    <circle cx="544" cy="206" r="7" class="deco"/><circle cx="528" cy="198" r="9" class="deco"/><circle cx="508" cy="194" r="10" class="deco"/>`;
  return `<svg class="fig" viewBox="0 0 600 340" width="580" role="group" aria-label="Esquema de una ciudad industrial del siglo XIX">
    ${zona('ensanche', 'Ensanche', 8, 8, 250, 158, man)}
    ${zona('casco', 'Ciudad antigua', 268, 8, 150, 158, casco + `<path d="M396 138 h14 v-34 l-7 -12 l-7 12 Z" style="fill:#b39ddb"/>`)}
    ${zona('estacion', 'Estación de ferrocarril', 428, 8, 164, 158, estacion)}
    ${zona('extrarradio', 'Extrarradio', 8, 176, 330, 156, casas)}
    ${zona('fabrica', 'Fábrica', 348, 176, 244, 156, fabrica)}
  </svg>`;
};

/* ---- Línea del tiempo de la economía española en los siglos XX y XXI ----
   ids: e1 (1900-1936), e2 (1936-1960), e3 (1960-1978), e4 (1978-hoy) */
const LINEA = () => {
  const et = ['1900–1936', '1936–1960', '1960–1978', '1978–hoy'], W = 124, H = 62, X = [8, 146, 284, 422], Y = 20;
  let s = `<svg class="fig" viewBox="0 0 556 120" width="540" role="group" aria-label="Línea del tiempo de la economía española">
    <path class="deco" d="M8 104 H540 M530 96 L544 104 L530 112" stroke-width="3"/>`;
  et.forEach((t, i) => { s += `<g data-z="e${i + 1}" aria-label="${t}"><rect x="${X[i]}" y="${Y}" width="${W}" height="${H}" rx="12"/><text x="${X[i] + W / 2}" y="${Y + 39}" text-anchor="middle" style="pointer-events:none">${t}</text></g>`; });
  return s + `</svg>`;
};

const UNITS = [
{
  id: 'industrial', num: 1, title: 'La Revolución Industrial',
  hint: 'Máquinas + fábricas + obreros: la Revolución Industrial cambió cómo se producía y cómo se vivía.',
  questions: [
    {t:'fill', q:'Completa.', text:'La Revolución Industrial es el conjunto de cambios que se produjeron en la [producción] y el consumo debido a la incorporación de las [máquinas] en las fábricas y en el campo.', extra:['tierras','monedas']},
    {t:'choice', q:'¿Dónde se inició la Revolución Industrial?', a:'En Gran Bretaña', w:['En España','En Francia','En Estados Unidos'], info:'Desde allí se fue extendiendo por el resto de Europa.'},
    {t:'fill', q:'Completa.', text:'Antes de la Revolución Industrial se usaban [herramientas] que necesitaban la [fuerza] humana o animal. La [máquina de vapor] y la aparición de las [fábricas] transformaron la producción, la manera de [trabajar] y las condiciones de vida.', extra:['ordenadores','iglesias']},
    {t:'match', q:'Une cada elemento de la Revolución Industrial con su explicación.', pairs:[['Mecanización','Aparecieron máquinas nuevas, como la de vapor'],['Fábricas','Sustituyeron a los talleres'],['Proletariado','Personas que trabajaban largas jornadas por un salario muy bajo']]},
    {t:'classify', q:'¿Antes o después de la Revolución Industrial?', bins:['Antes','Después'], items:[['Herramientas movidas por personas o animales',0],['Talleres',0],['Máquina de vapor en telares y trenes',1],['Fábricas',1],['Clase obrera o proletariado',1]]},
    {t:'write', q:'¿Cómo se llama la clase formada por las personas que trabajaban largas jornadas en las fábricas por un salario muy bajo?', a:['proletariado','el proletariado','clase obrera','la clase obrera','obreros','los obreros']},
    {t:'choice', q:'¿Cuándo empezó la Revolución Industrial en España?', a:'A mediados del siglo XIX', w:['En el siglo XVI','A finales del siglo XX','En 1986'], info:'Fue un proceso lento que se alargó hasta el siglo XX.'},
    {t:'match', q:'Une cada foco industrial de España con su actividad.', pairs:[['Asturias','Minería'],['País Vasco','Siderurgia'],['Cataluña','Sector textil']]},
    {t:'multi', q:'¿Qué causas explican el atraso industrial de España? Marca todas.', a:['Poca demanda por la pobreza del campesinado','Falta de inversión en fábricas','Escasez de materias primas y fuentes de energía','Pérdida de las colonias'], w:['Demasiadas fábricas','Exceso de carbón y hierro']},
    {t:'fill', q:'Completa.', text:'Las [desamortizaciones] eran ventas de tierras de grandes propietarios, como la Iglesia. Pretendían que las tierras fueran al [campesinado], pero las compraron la nobleza y la [burguesía], que tenían dinero.', extra:['realeza','proletariado']},
    {t:'choice', q:'¿Por qué las desamortizaciones no beneficiaron al campesinado?', a:'Porque la nobleza y la burguesía tenían dinero para comprar las tierras', w:['Porque el campesinado no quería tierras','Porque las tierras eran malas','Porque se regalaron a las fábricas']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['La industrialización en España fue un proceso rápido.', false],['En el siglo XIX la economía de España era principalmente agraria.', true],['Las fábricas sustituyeron a los talleres.', true],['La máquina de vapor solo se usó en los trenes.', false]],
      info:'En España fue lenta. La máquina de vapor se usó en telares, hiladoras, trenes, barcos…'},
    {t:'choice', q:'¿Cómo se llamó el periodo en el que se introdujeron máquinas en la producción de las fábricas?', a:'Revolución Industrial', w:['Siderurgia','Siglo XIX','Sociedad de clases']},
    {t:'write', q:'Tras las desamortizaciones, el campesinado trabajaba las tierras de otros a cambio de un…', a:['salario','un salario','sueldo','un sueldo']},
  ],
  exam: [
    {t:'choice', q:'¿Qué es la Revolución Industrial?', a:'El conjunto de cambios en la producción y el consumo por la incorporación de las máquinas', w:['Una guerra entre países europeos','La venta de tierras de la Iglesia','La llegada de internet a los hogares']},
    {t:'choice', q:'¿Qué invento fue clave en la Revolución Industrial?', a:'La máquina de vapor', w:['El teléfono móvil','La radio','Internet']},
    {t:'tf', q:'La Revolución Industrial comenzó en Gran Bretaña y se extendió por Europa.', a:true},
    {t:'tf', q:'En España, la Revolución Industrial se desarrolló rápidamente en las fábricas y en el campo.', a:false, info:'Fue un proceso lento, que se alargó hasta el siglo XX.'},
    {t:'classify', q:'¿Qué actividad industrial destacó en cada lugar?', bins:['Minería','Siderurgia','Textil'], items:[['Asturias',0],['País Vasco',1],['Cataluña',2]]},
    {t:'write', q:'¿Qué sustituyó a los talleres con la Revolución Industrial?', a:['fábricas','las fábricas','la fábrica','fábrica','fabricas']},
    {t:'fill', q:'Completa.', text:'La [mecanización] consistió en usar máquinas, como la de vapor, en telares, hiladoras, [trenes] y barcos.', extra:['caballos','cartas']},
    {t:'multi', q:'¿Cuáles fueron causas del atraso industrial en España? Marca todas.', a:['La falta de inversión en fábricas','La pérdida de las colonias','La escasez de materias primas'], w:['La gran demanda de productos','El rápido crecimiento de la población']},
    {t:'choice', q:'¿En qué invertían su dinero la burguesía y la nobleza en lugar de en fábricas?', a:'En comprar tierras', w:['En máquinas de vapor','En ferrocarriles','En escuelas']},
    {t:'choice', q:'¿Cuál era el objetivo de las desamortizaciones?', a:'Que el campesinado pudiera tener sus propias tierras', w:['Construir fábricas','Crear sindicatos','Vender las tierras a otros países']},
    {t:'tf', q:'Las desamortizaciones favorecieron sobre todo a la nobleza y la burguesía.', a:true},
    {t:'match', q:'Une.', pairs:[['Fábrica','Lugar donde se produce con máquinas'],['Proletariado','Personas que trabajan en las fábricas por un salario bajo'],['Desamortización','Venta de tierras de grandes propietarios']]},
    {t:'order', q:'Ordena.', steps:['Se trabajaba con herramientas movidas por personas o animales','Se inventó la máquina de vapor','Aparecieron las fábricas con obreros']},
    {t:'choice', q:'¿Cómo era la actividad económica de España a comienzos del siglo XIX?', a:'Principalmente agraria', w:['Principalmente industrial','Basada en internet','Basada en el turismo']},
    {t:'write', q:'¿En qué país se inició la Revolución Industrial?', a:['gran bretaña','inglaterra','reino unido']},
  ]
},
{
  id: 'sociedad', num: 2, title: 'El transporte y la sociedad de clases',
  hint: 'La sociedad de clases se divide según la riqueza: alta, media y baja.',
  questions: [
    {t:'fill', q:'Completa.', text:'En el siglo XIX se ampliaron las [carreteras] y se inició la construcción de la red [ferroviaria].', extra:['aérea','autopistas']},
    {t:'match', q:'Une cada fecha con su línea de ferrocarril.', pairs:[['1837','La Habana-Güines (Cuba)'],['1848','Barcelona-Mataró'],['Desde 1855','Madrid con los principales puertos']]},
    {t:'choice', q:'¿Dónde se construyeron las primeras vías de tren españolas?', a:'En Cuba, entonces colonia española, y en Cataluña', w:['En Madrid y Sevilla','En Asturias y Galicia','En Canarias']},
    {t:'fill', q:'Completa.', text:'La sociedad pasó de ser una sociedad [estamental] a una sociedad dividida en [clases] según la [riqueza] de las personas.', extra:['edad','religión']},
    {t:'classify', q:'¿A qué clase pertenecía?', bins:['Alta','Media','Baja'], items:[['La burguesía',0],['La antigua nobleza',0],['Un médico',1],['Una abogada',1],['El dueño de una pequeña tienda',1],['Una obrera de una fábrica',2],['Un minero',2],['Un jornalero del campo',2]]},
    {t:'choice', q:'¿Qué clase era la más numerosa?', a:'La clase baja', w:['La clase alta','La clase media','La nobleza']},
    {t:'write', q:'¿Cómo se llamaba el grupo de la clase alta formado por personas con recursos que invertían en la agricultura, la industria y el comercio?', a:['burguesía','la burguesía','burguesia']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['La antigua nobleza perdió el poder.', true],['La clase alta estaba formada por la mayor parte de la población.', false],['La clase baja recibía un salario muy escaso.', true],['La clase media era la más numerosa.', false]],
      info:'La clase alta era un grupo reducido; la más numerosa era la clase baja.'},
    {t:'match', q:'Une dónde surgió cada conflicto.', pairs:[['En el campo','El campesinado provocó revueltas'],['En las ciudades','Surgió el movimiento obrero']]},
    {t:'order', q:'Ordena cómo se organizó el movimiento obrero.', steps:['Duras condiciones y salarios bajos','Acciones colectivas','Asociaciones','Sindicatos']},
    {t:'multi', q:'¿Por qué había conflictos sociales? Marca todas.', a:['Salarios bajos','Largas jornadas de trabajo','Duras condiciones de vida'], w:['Buenas condiciones de trabajo','Muchas vacaciones']},
    {t:'write', q:'¿Cómo se llaman las organizaciones de trabajadores que se formaron después de las asociaciones?', a:['sindicatos','los sindicatos','sindicato']},
    {t:'choice', q:'¿Dónde y cuándo se construyó la primera central eléctrica de España?', a:'En Barcelona, en 1875', w:['En Madrid, en 1975','En Asturias, en 1800','En Cuba, en 1837']},
    {t:'tf', q:'En las fábricas también trabajaban niñas y niños.', a:true},
  ],
  exam: [
    {t:'choice', q:'¿En qué se basa la sociedad de clases?', a:'En la riqueza de las personas', w:['En el lugar de nacimiento','En la religión','En la edad']},
    {t:'classify', q:'¿Clase alta, media o baja?', bins:['Alta','Media','Baja'], items:[['La burguesía',0],['Personas que tenían algunas tierras',1],['Personas que trabajaban en las minas',2],['Pequeños comerciantes',1]]},
    {t:'tf', q:'La clase baja estaba formada por un grupo reducido de personas.', a:false, info:'Era la mayor parte de la población.'},
    {t:'choice', q:'¿Qué grupo de la clase alta perdió el poder?', a:'La antigua nobleza', w:['La burguesía','El proletariado','El campesinado']},
    {t:'fill', q:'Completa.', text:'Las personas de la clase [baja] trabajaban en el campo, las fábricas y las [minas] a cambio de un [salario] muy escaso.', extra:['alta','bancos']},
    {t:'choice', q:'¿Qué surgió en las ciudades para mejorar las condiciones de vida de los obreros?', a:'El movimiento obrero', w:['La burguesía','Las desamortizaciones','Los ensanches']},
    {t:'write', q:'Las revueltas en el campo las provocó el…', a:['campesinado','el campesinado','campesinos','los campesinos']},
    {t:'order', q:'Ordena cómo se organizaron los obreros.', steps:['Acciones colectivas','Asociaciones','Sindicatos']},
    {t:'choice', q:'Desde 1855, las nuevas vías de tren unían los principales puertos con…', a:'Madrid', w:['Mataró','Güines','La Habana']},
    {t:'tf', q:'La línea Barcelona-Mataró se construyó en 1848.', a:true},
    {t:'match', q:'Une cada clase con quiénes la formaban.', pairs:[['Clase alta','Nobleza y burguesía'],['Clase media','Médicos, abogados y pequeños comerciantes'],['Clase baja','Obreros, mineros y campesinos']]},
    {t:'tf', q:'Las primeras vías ferroviarias españolas se construyeron en Cuba y en Cataluña.', a:true},
    {t:'multi', q:'¿Qué cambió en el transporte en el siglo XIX? Marca todo.', a:['Se ampliaron las carreteras','Se construyó la red ferroviaria'], w:['Aparecieron los aviones de pasajeros','Se construyeron autopistas']},
    {t:'choice', q:'¿Qué tipo de sociedad había antes de la sociedad de clases?', a:'La sociedad estamental', w:['La sociedad de consumo','La globalización','La sociedad digital']},
    {t:'tf', q:'Los conflictos sociales se producían porque obreros y campesinos tenían buenas condiciones de vida.', a:false, info:'Tenían salarios bajos y duras condiciones de vida y de trabajo.'},
  ]
},
{
  id: 'ciudades', num: 3, title: 'Las ciudades y los inventos del siglo XIX',
  hint: 'Ensanche = barrio burgués ordenado; extrarradio = barrio obrero desordenado y sin servicios.',
  questions: [
    {t:'fill', q:'Completa.', text:'La Revolución Industrial provocó un traslado de población del [campo] a la [ciudad] para trabajar en las fábricas.', extra:['mar','montaña']},
    {t:'spot', q:'Toca el *ensanche*, el barrio de la burguesía.', svg:CIUDAD(), a:'ensanche', info:'Calles rectas y anchas y viviendas lujosas.'},
    {t:'spot', q:'Toca el *extrarradio*, el barrio de la clase obrera.', svg:CIUDAD(), a:'extrarradio', info:'Trazado desordenado, sin agua, luz ni alcantarillado.'},
    {t:'spot', q:'Toca la *fábrica*.', svg:CIUDAD(), a:'fabrica'},
    {t:'spot', q:'Toca los *nuevos edificios* de la ciudad industrial.', svg:CIUDAD(), a:['fabrica','estacion'], info:'La fábrica y la estación de ferrocarril, construidas con vidrio, hierro y acero.'},
    {t:'match', q:'Une.', pairs:[['Ensanches','Barrios burgueses bien trazados con viviendas lujosas'],['Extrarradio','Barrios obreros desordenados sin agua, luz ni alcantarillado'],['Nuevos edificios','Construidos con vidrio, hierro y acero']]},
    {t:'multi', q:'¿Qué materiales nuevos se usaron para construir? Marca todos.', a:['vidrio','hierro','acero'], w:['plástico','paja']},
    {t:'match', q:'Une cada novedad con su origen.', pairs:[['Cine','Hermanos Lumière, 1895'],['Fotografía','Niépce hizo la primera en 1826'],['Institución Libre de Enseñanza','Renovar la educación con aulas mixtas']]},
    {t:'choice', q:'¿Cuándo llegó el cine a España?', a:'En 1896', w:['En 1826','En 1969','En 1800']},
    {t:'fill', q:'Completa.', text:'En 1826 [Niépce] hizo la primera fotografía, pero fue [Daguerre] quien desarrolló y difundió el invento en 1839.', extra:['Lumière','Sorolla']},
    {t:'choice', q:'¿Por qué muchos bienes de la Iglesia pasaron a museos, bibliotecas y universidades?', a:'Por las desamortizaciones', w:['Por el movimiento obrero','Por la globalización','Por la autarquía']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['Las reformas educativas redujeron el analfabetismo.', true],['La Institución Libre de Enseñanza quería separar a niños y niñas.', false],['La fotografía influyó en la pintura.', true],['El cine tardó mucho en extenderse.', false]],
      info:'La Institución Libre de Enseñanza impulsó las aulas mixtas. El cine se extendió rápidamente.'},
    {t:'write', q:'¿Qué museo de Madrid adquirió una función educativa?', a:['prado','el prado','museo del prado','el museo del prado']},
    {t:'classify', q:'¿Ensanche o extrarradio?', bins:['Ensanche','Extrarradio'], items:[['Calles bien trazadas',0],['Viviendas lujosas',0],['Vivía la burguesía',0],['Sin agua ni luz',1],['Trazado desordenado',1],['Vivía la clase obrera',1]]},
  ],
  exam: [
    {t:'spot', q:'Toca el *ensanche*.', svg:CIUDAD(), a:'ensanche'},
    {t:'spot', q:'Toca el *extrarradio*.', svg:CIUDAD(), a:'extrarradio'},
    {t:'spot', q:'Toca la *estación de ferrocarril*.', svg:CIUDAD(), a:'estacion'},
    {t:'choice', q:'En las ciudades, los barrios burgueses bien trazados con viviendas lujosas se conocen como…', a:'ensanches', w:['extrarradio','fábricas','estaciones']},
    {t:'choice', q:'La Revolución Industrial cambió el modo de vida porque…', a:'la gente se trasladó del campo a la ciudad y las ciudades crecieron', w:['la gente se fue de la ciudad al campo','las ciudades se hicieron más pequeñas','se cerraron las fábricas']},
    {t:'write', q:'¿Quiénes inventaron el cine?', a:['lumière','los lumière','hermanos lumière','los hermanos lumière','lumiere','hermanos lumiere','los hermanos lumiere']},
    {t:'choice', q:'Fue un invento de los hermanos Lumière en 1895 y llegó a España en 1896.', a:'El cine', w:['La fotografía','La máquina de vapor','La radio']},
    {t:'tf', q:'El extrarradio tenía agua, luz y alcantarillado.', a:false},
    {t:'fill', q:'Completa.', text:'Las reformas educativas redujeron el elevado [analfabetismo] e impulsaron el aprendizaje en aulas [mixtas].', extra:['separadas','turismo']},
    {t:'choice', q:'¿Qué permitió la fotografía a los pintores?', a:'Observar la realidad de forma fiel y probar encuadres diferentes', w:['Pintar más deprisa con máquinas','Dejar de pintar','Pintar solo paisajes']},
    {t:'order', q:'Ordena del más antiguo al más moderno.', steps:['Niépce hace la primera fotografía','Daguerre difunde la fotografía','Los Lumière inventan el cine']},
    {t:'multi', q:'¿Qué nuevos edificios aparecieron en la ciudad industrial? Marca todos.', a:['Fábricas','Estaciones de ferrocarril'], w:['Castillos','Monasterios']},
    {t:'tf', q:'Con las desamortizaciones, muchos bienes de la Iglesia pasaron a museos y bibliotecas.', a:true},
    {t:'match', q:'Une.', pairs:[['Niépce','Primera fotografía'],['Hermanos Lumière','Cine'],['Museo del Prado','Función educativa']]},
    {t:'write', q:'¿Cómo se llaman los barrios obreros desordenados de las afueras?', a:['extrarradio','el extrarradio']},
  ]
},
{
  id: 'arte', num: 4, title: 'Movimientos artísticos y culturales',
  hint: 'Romanticismo = sentimientos; Realismo = la realidad tal cual; Impresionismo = la luz y el instante.',
  questions: [
    {t:'match', q:'Une cada corriente con lo que busca.', pairs:[['Romanticismo','La importancia de la persona y sus sentimientos'],['Realismo','Plasmar la realidad tal y como es'],['Impresionismo','Plasmar la luz y el instante']]},
    {t:'classify', q:'¿A qué corriente pertenece?', bins:['Romanticismo','Realismo','Impresionismo'], items:[['Gustavo Adolfo Bécquer',0],['Rosalía de Castro',0],['José de Espronceda',0],['Benito Pérez Galdós',1],['Emilia Pardo Bazán',1],['Vicente Blasco Ibáñez',1],['Claude Monet',2],['Joaquín Sorolla',2]]},
    {t:'choice', q:'La corriente artística que defiende la importancia de la persona y sus sentimientos es el…', a:'Romanticismo', w:['Impresionismo','Realismo']},
    {t:'choice', q:'¿Qué corriente fue principalmente pictórica?', a:'El Impresionismo', w:['El Romanticismo','El Realismo']},
    {t:'write', q:'¿Qué corriente artística pretende plasmar la realidad tal y como es?', a:['realismo','el realismo']},
    {t:'fill', q:'Completa.', text:'La industrialización cambió la política, la economía y la sociedad, y también la forma de [pensar] de las personas. En el siglo [XIX] surgieron nuevas corrientes artísticas y culturales.', extra:['XVI','comer']},
    {t:'classify', q:'¿Escribía o pintaba?', bins:['Escribía','Pintaba'], items:[['Bécquer',0],['Rosalía de Castro',0],['Galdós',0],['Monet',1],['Degas',1],['Sorolla',1],['Mary Cassatt',1]]},
    {t:'choice', q:'El pintor español Joaquín Sorolla pertenece al…', a:'Impresionismo', w:['Romanticismo','Realismo']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['Emilia Pardo Bazán es una autora del Realismo.', true],['Rosalía de Castro es una pintora del Impresionismo.', false],['El Impresionismo busca una representación espontánea del mundo.', true]],
      info:'Rosalía de Castro es una escritora del Romanticismo.'},
    {t:'choice', q:'Un cuadro muestra una escena cotidiana tal y como es, sin embellecerla. ¿A qué corriente pertenece?', a:'Realismo', w:['Romanticismo','Impresionismo']},
    {t:'choice', q:'Un cuadro está lleno de luz, con pinceladas rápidas, como si captara un instante. ¿A qué corriente pertenece?', a:'Impresionismo', w:['Romanticismo','Realismo']},
    {t:'write', q:'¿A qué corriente pertenece Gustavo Adolfo Bécquer?', a:['romanticismo','el romanticismo']},
  ],
  exam: [
    {t:'match', q:'Une.', pairs:[['Persona y sentimientos','Romanticismo'],['Realidad tal y como es','Realismo'],['Luz e instante','Impresionismo']]},
    {t:'classify', q:'¿A qué corriente pertenece?', bins:['Romanticismo','Realismo','Impresionismo'], items:[['Espronceda',0],['Galdós',1],['Degas',2],['Rosalía de Castro',0],['Blasco Ibáñez',1],['Mary Cassatt',2]]},
    {t:'choice', q:'Benito Pérez Galdós fue un escritor del…', a:'Realismo', w:['Romanticismo','Impresionismo']},
    {t:'choice', q:'Claude Monet fue un pintor del…', a:'Impresionismo', w:['Romanticismo','Realismo']},
    {t:'tf', q:'El Romanticismo defiende la importancia de la persona y sus sentimientos.', a:true},
    {t:'tf', q:'El Realismo es una corriente principalmente pictórica que busca plasmar la luz.', a:false, info:'Eso es el Impresionismo. El Realismo quiere plasmar la realidad tal y como es.'},
    {t:'write', q:'¿Qué corriente artística busca plasmar la luz y el instante?', a:['impresionismo','el impresionismo']},
    {t:'choice', q:'Un poema expresa con fuerza la tristeza y el amor del poeta. ¿A qué corriente se parece más?', a:'Romanticismo', w:['Realismo','Impresionismo']},
    {t:'multi', q:'¿Quiénes son autores del Romanticismo? Marca todos.', a:['Espronceda','Bécquer','Rosalía de Castro'], w:['Galdós','Sorolla']},
    {t:'multi', q:'¿Quiénes son pintores impresionistas? Marca todos.', a:['Monet','Degas','Sorolla','Mary Cassatt'], w:['Pardo Bazán']},
    {t:'fill', q:'Completa.', text:'El [Realismo] pretende plasmar la realidad tal y como es; en la literatura española destacan Galdós y Emilia [Pardo Bazán].', extra:['Romanticismo','Cassatt']},
    {t:'choice', q:'¿En qué siglo surgieron el Romanticismo, el Realismo y el Impresionismo?', a:'En el siglo XIX', w:['En el siglo XV','En el siglo XXI','En el siglo X']},
    {t:'write', q:'¿A qué corriente pertenece Emilia Pardo Bazán?', a:['realismo','el realismo']},
    {t:'tf', q:'Joaquín Sorolla es un pintor del Romanticismo.', a:false, info:'Es del Impresionismo.'},
    {t:'choice', q:'Además de la economía y la sociedad, ¿qué cambió la industrialización?', a:'La forma de pensar de las personas y de relacionarse con el mundo', w:['El clima de Europa','La forma de los continentes','Nada más']},
  ]
},
{
  id: 'economia', num: 5, title: 'La economía y la sociedad en los siglos XX y XXI',
  hint: 'Autarquía = un país se abastece solo, sin comprar ni vender a otros países.',
  questions: [
    {t:'spot', q:'Toca la etapa de la *autarquía*, tras la Guerra Civil.', svg:LINEA(), a:'e2', info:'La dictadura de Franco impuso la autarquía: escasez y estancamiento.'},
    {t:'spot', q:'Toca la etapa en la que, con la *democracia*, España se incorporó al capitalismo.', svg:LINEA(), a:'e4'},
    {t:'spot', q:'Toca la etapa en la que se *puso fin a la autarquía* y se modernizó la economía.', svg:LINEA(), a:'e3'},
    {t:'spot', q:'Toca la etapa en la que las mejoras en *alimentación y medicina* hicieron crecer la población.', svg:LINEA(), a:'e1'},
    {t:'fill', q:'Completa.', text:'La [autarquía] consiste en que un país se autoabastece con sus propios recursos y no compra ni vende productos a otros países. Esto provocó [escasez] y estancamiento económico.', extra:['democracia','riqueza']},
    {t:'match', q:'Une cada etapa con lo que pasó.', pairs:[['1900-1936','Mejoras en la alimentación y la medicina'],['1936-1960','Autarquía'],['1960-1978','Comercio con otros países y modernización'],['1978-actualidad','Democracia y sociedad de consumo']]},
    {t:'choice', q:'¿En qué año entró España en la Unión Europea?', a:'1986', w:['1936','1978','2007']},
    {t:'multi', q:'¿Qué supuso entrar en la Unión Europea? Marca todo.', a:['Un espacio sin fronteras ni aduanas','Que personas y mercancías circulen libremente','Una moneda única: el euro'], w:['Volver a la autarquía','Cerrar las fronteras']},
    {t:'write', q:'¿Cómo se llama la moneda única de la eurozona?', a:['euro','el euro']},
    {t:'fill', q:'Completa.', text:'Con la [globalización], el mundo se ha convertido en una «gran [aldea]», donde las personas se comunican de forma instantánea gracias a las nuevas [tecnologías].', extra:['autarquía','fábrica']},
    {t:'classify', q:'¿Es una característica de la globalización?', bins:['Sí','No'], items:[['El mundo se ha convertido en una gran aldea',0],['Han aumentado los intercambios comerciales entre países',0],['El modo de vida es parecido en muchos lugares',0],['Ha reducido las desigualdades sociales',1],['El modo de vestir es muy diferente según el lugar',1]]},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['En la zona rural, la economía progresó más despacio que en la industrial.', true],['La sociedad actual se caracteriza por la desigualdad social.', true],['La autarquía trajo riqueza y abundancia.', false]]},
    {t:'choice', q:'¿En qué se basa el capitalismo al que se incorporó España con la democracia?', a:'En una economía de mercado y en la sociedad de consumo', w:['En la autarquía','En la sociedad estamental','En no comerciar con nadie']},
  ],
  exam: [
    {t:'spot', q:'Toca la etapa de la *autarquía*.', svg:LINEA(), a:'e2'},
    {t:'spot', q:'Toca la etapa en la que España vive en *democracia*.', svg:LINEA(), a:'e4'},
    {t:'choice', q:'¿Qué es la autarquía?', a:'Que un país se abastece con sus propios recursos sin comerciar con otros', w:['Que un país entra en la Unión Europea','Que todos los países comercian mucho','Un tipo de sindicato']},
    {t:'choice', q:'¿Qué provocó la autarquía?', a:'Escasez y estancamiento económico', w:['Mucha riqueza','La entrada en la Unión Europea','La globalización']},
    {t:'order', q:'Ordena las etapas de la economía española.', steps:['Mejoras en la alimentación y la medicina','Autarquía','Fin de la autarquía y modernización','Democracia y sociedad de consumo']},
    {t:'tf', q:'España entró en la Unión Europea en 1986.', a:true},
    {t:'write', q:'¿Cómo se llama el proceso que ha interconectado a los habitantes del planeta?', a:['globalización','la globalización','globalizacion']},
    {t:'tf', q:'La globalización ha contribuido a reducir las desigualdades económicas y sociales.', a:false, info:'Ha contribuido a aumentarlas.'},
    {t:'multi', q:'¿Qué características tiene la globalización? Marca todas.', a:['El mundo es como una gran aldea','Comunicación instantánea desde cualquier punto','Más intercambios comerciales entre países'], w:['Cada país vive aislado','Ya no hay desigualdades']},
    {t:'choice', q:'¿Por qué aumentó la población a comienzos del siglo XX?', a:'Por las mejoras en la alimentación y la medicina', w:['Por la autarquía','Por la Guerra Civil','Por la pérdida de las colonias']},
    {t:'fill', q:'Completa.', text:'En la Unión Europea, las [personas] y las [mercancías] pueden circular libremente entre los países.', extra:['aduanas','fronteras']},
    {t:'choice', q:'¿Qué ocurrió en la década de los sesenta?', a:'Se puso fin a la autarquía y se modernizó la economía', w:['Empezó la autarquía','España entró en la Unión Europea','Se inventó la máquina de vapor']},
    {t:'write', q:'¿Qué moneda adoptaron los países de la eurozona?', a:['euro','el euro']},
    {t:'tf', q:'La sociedad actual se caracteriza por la desigualdad social, debida a las diferencias económicas.', a:true},
    {t:'match', q:'Une.', pairs:[['Autarquía','No comprar ni vender a otros países'],['Eurozona','Países con una moneda única'],['Globalización','El mundo como una gran aldea']]},
  ]
},
{
  id: 'comunicacion', num: 6, title: 'Los medios de comunicación y la energía',
  hint: 'Teléfono y radio: inventos del siglo XIX. Televisión: el gran medio del XX. Internet y smartphones: la revolución del XXI.',
  questions: [
    {t:'match', q:'Une cada medio con su descripción.', pairs:[['Teléfono','Llegó a los hogares en la década de 1920'],['Televisión','Gran medio de comunicación del siglo XX'],['Internet','Redes de comunicación interconectadas'],['Smartphone','Pequeño ordenador con pantalla táctil']]},
    {t:'order', q:'Ordena desde el más antiguo.', steps:['Origen de internet en EE. UU.','Uso de móviles por gran parte de la población','Nace la Web 2.0','Se generalizan los smartphones']},
    {t:'choice', q:'Hasta el siglo XX, ¿cómo conocían las personas las noticias?', a:'Por el boca a boca, los periódicos y los anuncios oficiales', w:['Por internet','Por la televisión','Por el teléfono móvil']},
    {t:'write', q:'Antes del teléfono, ¿qué se enviaba para comunicarse a distancia?', a:['cartas','cartas escritas','las cartas','una carta','carta']},
    {t:'fill', q:'Completa.', text:'La [radio], inventada en el siglo XIX, ocupó un lugar destacado en los hogares a partir de 1920. Se emitían radionovelas, música y programas [informativos].', extra:['televisión','aviones']},
    {t:'choice', q:'¿Qué es la Web 2.0?', a:'La era social de internet, en la que los usuarios crean contenidos', w:['El primer teléfono fijo','Un tipo de televisión','Una central eléctrica']},
    {t:'classify', q:'¿Fuente de energía renovable o no renovable?', bins:['Renovable','No renovable'], items:[['Eólica',0],['Solar',0],['Hidráulica',0],['Carbón',1],['Petróleo',1],['Gas',1],['Nuclear',1]]},
    {t:'fill', q:'Completa.', text:'Una [central] eléctrica es una instalación que emplea fuentes de energía para producir energía [eléctrica].', extra:['estación','mecánica']},
    {t:'num', q:'En febrero de 2022, el 39 % de la electricidad de España se produjo con energías renovables. ¿Qué porcentaje se produjo con no renovables?', lines:['[61] %'], info:'100 − 39 = 61 %.'},
    {t:'choice', q:'Durante el siglo XIX y buena parte del XX, ¿qué fuentes de energía se usaban más?', a:'No renovables, como el carbón o el petróleo', w:['La solar y la eólica','Solo la fuerza humana','La geotérmica']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['Los electrodomésticos eficientes consumen menos energía.', true],['La etiqueta energética informa del consumo del aparato.', true],['El frigorífico y la lavadora se inventaron en el siglo XXI.', false],['El ODS 7 busca aumentar la energía renovable.', true]],
      info:'El frigorífico y la lavadora se inventaron en los siglos XIX y XX.'},
    {t:'choice', q:'¿Qué electrodoméstico es más eficiente?', a:'El que tiene la etiqueta A+++', w:['El que tiene la etiqueta D','El que tiene la etiqueta C','Todos consumen igual']},
    {t:'choice', q:'¿Cuándo se generalizaron los smartphones?', a:'A partir de 2007', w:['En 1928','En 1969','En 1920']},
    {t:'choice', q:'En 1928 se inauguró el servicio telefónico entre España y EE. UU. ¿Quiénes hablaron?', a:'El rey Alfonso XIII y el presidente Calvin Coolidge', w:['Los hermanos Lumière','Monet y Sorolla','Niépce y Daguerre']},
  ],
  exam: [
    {t:'choice', q:'¿Cuál fue el gran medio de comunicación del siglo XX?', a:'La televisión', w:['El smartphone','Las cartas','La Web 2.0']},
    {t:'fill', q:'Completa.', text:'La [televisión] fue el gran medio de comunicación del siglo XX. Actualmente sigue teniendo una importante función [publicitaria].', extra:['radio','deportiva']},
    {t:'choice', q:'¿Dónde y cuándo tiene su origen internet?', a:'En EE. UU., en 1969', w:['En España, en 1928','En Francia, en 1895','En Gran Bretaña, en 1800']},
    {t:'tf', q:'Internet no llegó a la mayoría de los hogares hasta 2006.', a:true},
    {t:'match', q:'Une.', pairs:[['Radio','Radionovelas y música desde 1920'],['Web 2.0','Foros y blogs'],['Smartphone','Pantalla táctil, desde 2007']]},
    {t:'classify', q:'¿Renovable o no renovable?', bins:['Renovable','No renovable'], items:[['Solar fotovoltaica',0],['Eólica',0],['Carbón',1],['Petróleo',1],['Nuclear',1]]},
    {t:'choice', q:'¿Qué es una central eléctrica?', a:'Una instalación que usa fuentes de energía para producir electricidad', w:['Una fábrica de electrodomésticos','Una estación de tren','Una empresa de internet']},
    {t:'tf', q:'En España, en febrero de 2022, la mayor parte de la electricidad se produjo con energías renovables.', a:false, info:'Renovables, 39 %; no renovables, 61 %.'},
    {t:'write', q:'¿Cómo se llama la era social de internet, desde el año 2000, en la que los usuarios crean contenidos?', a:['web 2.0','la web 2.0','web 2']},
    {t:'multi', q:'¿Qué medios se inventaron en el siglo XIX? Marca todos.', a:['El teléfono','La radio'], w:['Internet','El smartphone']},
    {t:'choice', q:'¿Por qué conviene usar electrodomésticos eficientes?', a:'Porque consumen menos energía y reducen las emisiones de carbono', w:['Porque son más grandes','Porque hacen más ruido','Porque gastan más electricidad']},
    {t:'order', q:'Ordena desde el más antiguo.', steps:['Cartas y boca a boca','Teléfono fijo en los hogares','Internet en la mayoría de los hogares']},
    {t:'choice', q:'¿Qué persigue el ODS 7?', a:'Aumentar la proporción de energía renovable', w:['Construir más centrales de carbón','Usar más petróleo','Prohibir los electrodomésticos']},
    {t:'num', q:'En febrero de 2022, las energías no renovables produjeron el 61 % de la electricidad. ¿Qué porcentaje produjeron las renovables?', lines:['[39] %'], info:'100 − 61 = 39 %.'},
    {t:'tf', q:'Un electrodoméstico con etiqueta D es más eficiente que uno con etiqueta A+++.', a:false},
  ]
},
];

const FICHAS_DATA = [
  [
    {sec:'industrial', t:'match', q:'Une cada foco industrial con su actividad.', pairs:[['Asturias','Minería'],['País Vasco','Siderurgia'],['Cataluña','Textil']]},
    {sec:'sociedad', t:'classify', q:'¿A qué clase pertenecía?', bins:['Alta','Media','Baja'], items:[['burguesía',0],['médico',1],['obrero',2]]},
    {sec:'ciudades', t:'spot', q:'Toca el *ensanche*.', svg:CIUDAD(), a:'ensanche'},
    {sec:'arte', t:'match', q:'Une.', pairs:[['Bécquer','Romanticismo'],['Galdós','Realismo'],['Sorolla','Impresionismo']]},
    {sec:'economia', t:'spot', q:'Toca la etapa de la *autarquía*.', svg:LINEA(), a:'e2'},
    {sec:'comunicacion', t:'classify', q:'¿Renovable o no renovable?', bins:['Renovable','No renovable'], items:[['eólica',0],['solar',0],['carbón',1],['petróleo',1]]},
  ],
];
