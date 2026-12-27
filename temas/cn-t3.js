/* =====================================================================
   DATOS DEL TEMA  ·  Ciencias de la Naturaleza 6º · Tema 3
   La salud de la relación y de la reproducción
   ---------------------------------------------------------------------
   Tipos de pregunta: choice, multi, tf, tflist, classify, match, order,
   fill, num, write, spot (tocar en un esquema: a:'id' o a:['id1','id2']).
   Campos opcionales: hint, info, vis, paper. Apartados: peso, exam:[…].
   ===================================================================== */
const CONFIG = {
  clave: 'rep6_cn_t3',
  asignatura: 'Ciencias Naturales', curso: '6º de Primaria', tema: 3,
  titulo: 'La salud de la relación y de la reproducción',
  sub: 'La función de relación, los sentidos, el sistema nervioso, el aparato locomotor y la reproducción.',
  hero: '🧠',
  ronda: 6,
  examenes: 5,
};

/* ---- Esquemas para tocar (SVG) ---- */
const Z = (tag, attrs, id, nombre, cls) => `<${tag} ${attrs} class="${cls}" data-z="${id}" aria-label="${nombre}"/>`;
const OJO = () => `<svg class="fig" viewBox="0 0 340 220" width="470" role="group" aria-label="Esquema del ojo">
  <circle cx="180" cy="110" r="88" class="f-off"/>
  ${Z('path', 'd="M180 22 A88 88 0 0 1 180 198 L180 186 A76 76 0 0 0 180 34 Z"', 'retina', 'Retina', 'k1')}
  ${Z('path', 'd="M96 58 h14 v36 h-14 Z M96 126 h14 v36 h-14 Z"', 'iris', 'Iris', 'k2')}
  ${Z('rect', 'x="96" y="94" width="14" height="32"', 'pupila', 'Pupila', 'k0')}
  ${Z('ellipse', 'cx="128" cy="110" rx="14" ry="36"', 'cristalino', 'Cristalino', 'k3')}
  ${Z('path', 'd="M266 96 L334 86 L334 134 L266 124 Z"', 'nervio', 'Nervio óptico', 'k4')}
</svg>`;
const OIDO = () => `<svg class="fig" viewBox="0 0 380 220" width="480" role="group" aria-label="Esquema del oído">
  ${Z('path', 'd="M22 40 C70 18 98 60 82 100 C72 124 96 140 82 170 C72 196 30 202 24 170 C44 150 40 120 30 100 C14 80 10 56 22 40 Z"', 'oreja', 'Oreja', 'k1')}
  ${Z('rect', 'x="80" y="98" width="98" height="24"', 'conducto', 'Conducto auditivo', 'f-off')}
  ${Z('rect', 'x="178" y="74" width="10" height="72"', 'timpano', 'Tímpano', 'k2')}
  ${Z('path', 'd="M192 100 l14 -16 l14 8 l16 -8 l10 14 l-14 10 l-14 -4 l-14 12 Z"', 'huesecillos', 'Huesecillos', 'k3')}
  ${Z('circle', 'cx="282" cy="112" r="34"', 'caracol', 'Caracol', 'k4')}
  <path class="deco" d="M282 112 m-4 0 a4 4 0 1 1 8 0 a10 10 0 1 1 -20 0 a16 16 0 1 1 32 0 a22 22 0 1 1 -44 0"/>
  ${Z('path', 'd="M312 98 L374 76 L376 100 L314 124 Z"', 'nervio', 'Nervio auditivo', 'k5')}
</svg>`;
const NERVIOSO = () => `<svg class="fig" viewBox="0 0 260 330" width="300" role="group" aria-label="Esquema del sistema nervioso">
  <circle cx="122" cy="92" r="82" class="deco"/>
  ${Z('path', 'd="M130 178 L58 202 M130 178 L202 202 M130 228 L48 262 M130 228 L212 262 M130 280 L68 316 M130 280 L192 316"', 'nervios', 'Nervios', 'nv')}
  ${Z('ellipse', 'cx="116" cy="78" rx="64" ry="50"', 'cerebro', 'Cerebro', 'k1')}
  ${Z('ellipse', 'cx="166" cy="134" rx="26" ry="17"', 'cerebelo', 'Cerebelo', 'k2')}
  ${Z('rect', 'x="120" y="124" width="20" height="32" rx="7"', 'bulbo', 'Bulbo raquídeo', 'k3')}
  ${Z('rect', 'x="123" y="154" width="14" height="170" rx="7"', 'medula', 'Médula espinal', 'k4')}
</svg>`;
/* Ciclo menstrual de 28 días como una rueda */
const CICLO = () => { const C = 150, R = 118, r = 70, ang = d => (-90 + (d - 1) / 28 * 360) * Math.PI / 180;
  const p = (rad, a) => `${(C + rad * Math.cos(a)).toFixed(1)} ${(C + rad * Math.sin(a)).toFixed(1)}`;
  const seg = (d0, d1, id, n, cls) => { const a0 = ang(d0), a1 = ang(d1), big = (d1 - d0) > 14 ? 1 : 0;
    return Z('path', `d="M${p(R, a0)} A${R} ${R} 0 ${big} 1 ${p(R, a1)} L${p(r, a1)} A${r} ${r} 0 ${big} 0 ${p(r, a0)} Z"`, id, n, cls); };
  const dia = d => { const a = ang(d + 0.5); return `<text x="${(C + 136 * Math.cos(a)).toFixed(1)}" y="${(C + 136 * Math.sin(a) + 5).toFixed(1)}" text-anchor="middle">${d}</text>`; };
  return `<svg class="fig" viewBox="-10 -10 320 320" width="340" role="group" aria-label="Rueda del ciclo menstrual de 28 días">
    ${seg(1, 6, 'menstruacion', 'Menstruación (días 1 a 5)', 'k6')}
    ${seg(6, 13.5, 'maduracion', 'Maduración del óvulo y regeneración de la pared del útero', 'k3')}
    ${seg(13.5, 14.5, 'ovulacion', 'Ovulación (hacia el día 14)', 'k5')}
    ${seg(14.5, 29, 'preparacion', 'Preparación del útero (días 14 a 28)', 'k2')}
    ${[1, 7, 14, 21].map(dia).join('')}
    <text x="150" y="146" text-anchor="middle">Ciclo de</text><text x="150" y="166" text-anchor="middle">28 días</text>
  </svg>`; };

const UNITS = [
{
  id: 'relacion', num: 1, title: 'La función de relación',
  hint: 'Captamos estímulos con los sentidos, el sistema nervioso central elabora la respuesta y los órganos efectores la ejecutan.',
  questions: [
    {t:'fill', q:'Completa.', text:'La función de relación nos permite captar [información] del entorno y del interior del cuerpo, procesarla y elaborar las [respuestas] adecuadas para sobrevivir.', extra:['energía','hormonas']},
    {t:'write', q:'¿Cómo se llaman los cambios que se producen a nuestro alrededor o dentro de nosotros y que capta nuestro cuerpo?', a:['estímulos','los estímulos','estímulo']},
    {t:'order', q:'Ordena las fases de la función de relación.', steps:['Captación de estímulos','Elaboración de una respuesta','Ejecución de la respuesta']},
    {t:'match', q:'Une cada fase con los órganos que la realizan.', pairs:[['Captación de estímulos','Órganos de los sentidos y receptores internos'],['Elaboración de una respuesta','Sistema nervioso central'],['Ejecución de la respuesta','Órganos efectores']]},
    {t:'classify', q:'¿El estímulo viene del entorno o del interior del cuerpo?', bins:['Del entorno','Del interior del cuerpo'],
      items:[['luz intensa',0],['sabor a chocolate',0],['ruido de una moto',0],['dolor de estómago',1],['sed',1],['hambre',1]]},
    {t:'classify', q:'¿A qué fase corresponde cada frase?', bins:['Captación','Elaboración','Ejecución'],
      items:[['Mis oídos captan una canción.',0],['Mi piel nota que el agua está fría.',0],['Mi cerebro reconoce la canción y decide bailar.',1],['Decido apartarme del agua.',1],['Mis piernas y brazos se mueven al ritmo.',2],['Mis músculos me alejan de la orilla.',2]]},
    {t:'order', q:'Suena el timbre del recreo. Ordena lo que ocurre.', steps:['El oído capta el sonido del timbre','El sistema nervioso central interpreta que es la hora del recreo','Los músculos mueven el cuerpo para salir al patio']},
    {t:'choice', q:'¿Qué órganos ejecutan la respuesta?', a:'Los órganos efectores, como los músculos', w:['Los órganos de los sentidos','Los receptores de la piel','La pituitaria']},
    {t:'tf', q:'Solo recibimos estímulos del exterior de nuestro cuerpo.', a:false, info:'También del interior: el hambre, la sed o el dolor son estímulos internos.'},
    {t:'choice', q:'¿Qué parte recibe la información, la interpreta y decide cómo responder?', a:'El sistema nervioso central', w:['Los órganos efectores','Los órganos de los sentidos','La piel']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['Un estímulo es un cambio en el entorno o en el interior del cuerpo.', true],['Los órganos efectores captan los estímulos.', false],
      ['La función de relación nos ayuda a sobrevivir.', true],['Continuamente recibimos estímulos y respondemos a ellos.', true]]},
    {t:'choice', q:'Tocas una sartén caliente y apartas la mano. ¿Qué es el calor de la sartén?', a:'El estímulo', w:['La respuesta','El órgano efector','El sistema nervioso']},
    {t:'classify', q:'¿En qué fase interviene cada órgano?', bins:['Captación','Elaboración','Ejecución'],
      items:[['ojos',0],['oídos',0],['piel',0],['encéfalo',1],['médula espinal',1],['músculos',2],['huesos',2]]},
    {t:'write', q:'Escribe la fase que falta: captación de estímulos → elaboración de una respuesta → …', a:['ejecución de la respuesta','ejecución','la ejecución de la respuesta','ejecución de una respuesta']},
    {t:'choice', q:'¿Para qué sirve la función de relación?', a:'Para adaptarnos a los cambios del entorno y de nuestro cuerpo', w:['Para obtener energía de los alimentos','Para tener descendientes','Para respirar']},
    {t:'multi', q:'¿Cuáles son estímulos? Marca todos.', a:['una luz intensa','un olor a quemado','el dolor de una herida'], w:['correr','el cerebro','un músculo']},
  ],
  exam: [
    {t:'fill', q:'Completa.', text:'En la función de relación, el cuerpo capta los [estímulos], el sistema nervioso [central] elabora una respuesta y los órganos [efectores] la ejecutan.', extra:['periférico','gametos']},
    {t:'order', q:'Ves una pelota que viene hacia ti y la atrapas. Ordena lo que ocurre.', steps:['Los ojos ven la pelota','El encéfalo decide atraparla','Los músculos de los brazos se mueven']},
    {t:'match', q:'Une cada parte con lo que hace.', pairs:[['Órganos de los sentidos','Captan los estímulos'],['Sistema nervioso central','Interpreta la información y decide'],['Órganos efectores','Ejecutan la respuesta']]},
    {t:'classify', q:'¿El estímulo viene del entorno o del interior del cuerpo?', bins:['Del entorno','Del interior del cuerpo'], items:[['olor a pan',0],['frío',0],['luz del sol',0],['cansancio',1],['dolor de cabeza',1],['ganas de beber',1]]},
    {t:'choice', q:'¿Cómo se llaman los cambios que capta nuestro cuerpo?', a:'Estímulos', w:['Respuestas','Efectores','Gametos']},
    {t:'tf', q:'Los músculos son órganos efectores.', a:true},
    {t:'choice', q:'¿Qué fase realizan los órganos de los sentidos?', a:'La captación de estímulos', w:['La elaboración de la respuesta','La ejecución de la respuesta','Ninguna']},
    {t:'classify', q:'¿A qué fase corresponde cada frase?', bins:['Captación','Elaboración','Ejecución'],
      items:[['Huelo humo.',0],['Veo que el semáforo está en rojo.',0],['Pienso que puede haber un incendio.',1],['Decido esperar.',1],['Salgo corriendo de la habitación.',2],['Mis piernas se detienen.',2]]},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['El sistema nervioso central elabora las respuestas.', true],['Los ojos son órganos efectores.', false],['El hambre es un estímulo del interior del cuerpo.', true]]},
    {t:'multi', q:'¿Cuáles son órganos efectores? Marca todos.', a:['los músculos','los huesos'], w:['los ojos','la pituitaria','los oídos']},
    {t:'choice', q:'Sin la función de relación…', a:'no podríamos reaccionar a lo que pasa a nuestro alrededor', w:['no podríamos tener hijos','no podríamos digerir la comida','no necesitaríamos dormir']},
    {t:'write', q:'¿Qué sistema recibe la información de los sentidos y decide cómo responder?', a:['sistema nervioso central','el sistema nervioso central','sistema nervioso','el sistema nervioso']},
    {t:'choice', q:'Oyes tu nombre y te giras. ¿Qué es girarte?', a:'La respuesta', w:['El estímulo','El receptor','La captación']},
    {t:'order', q:'Ordena las fases de la función de relación.', steps:['Captar los estímulos','Elaborar la respuesta','Ejecutar la respuesta']},
    {t:'fill', q:'Completa.', text:'Captamos la información con los órganos de los [sentidos] y con los receptores [internos] de nuestro cuerpo.', extra:['efectores','huesos']},
  ]
},
{
  id: 'sentidos', num: 2, title: 'Los órganos de los sentidos y su salud',
  hint: 'Cada sentido tiene células receptoras que captan un tipo de estímulo y un nervio que lleva la información al cerebro.',
  questions: [
    {t:'fill', q:'Completa.', text:'Los órganos de los sentidos tienen células [receptoras] que reaccionan al estímulo y nervios [sensitivos] que envían las señales al sistema nervioso central.', extra:['efectoras','musculares']},
    {t:'match', q:'Une cada sentido con dónde están sus células receptoras.', pairs:[['Olfato','Pituitaria (fosas nasales)'],['Gusto','Papilas gustativas (lengua)'],['Tacto','Receptores de la piel'],['Vista','Retina (ojo)'],['Oído','Caracol (oído)']]},
    {t:'match', q:'Une cada sentido con su nervio.', pairs:[['Olfato','nervio olfatorio'],['Gusto','nervio gustativo'],['Vista','nervio óptico'],['Oído','nervio auditivo']]},
    {t:'match', q:'Une cada sentido con lo que percibe.', pairs:[['Olfato','sustancias químicas disueltas en el aire'],['Gusto','sustancias químicas disueltas en líquidos'],['Tacto','cambios de temperatura o presión'],['Vista','la luz'],['Oído','vibraciones del aire (sonidos)']]},
    {t:'spot', q:'Toca la *retina*.', svg:OJO(), a:'retina', info:'En la retina están las células receptoras de la luz.'},
    {t:'spot', q:'Toca el *cristalino*.', svg:OJO(), a:'cristalino', info:'Es una lente que enfoca los rayos de luz sobre la retina.'},
    {t:'spot', q:'Toca el *nervio óptico*.', svg:OJO(), a:'nervio', info:'Lleva la información de la retina al cerebro.'},
    {t:'spot', q:'Toca el *tímpano*.', svg:OIDO(), a:'timpano', info:'Es una membrana muy sensible que vibra con los sonidos.'},
    {t:'spot', q:'Toca el *caracol*.', svg:OIDO(), a:'caracol', info:'En el caracol están las células receptoras del oído.'},
    {t:'spot', q:'Toca los *huesecillos*.', svg:OIDO(), a:'huesecillos', info:'Transmiten la vibración del tímpano al caracol.'},
    {t:'order', q:'Ordena cómo funciona la vista.', steps:['La luz entra en el ojo','El cristalino enfoca los rayos sobre la retina','Las células de la retina envían señales por el nervio óptico','La corteza cerebral las transforma en imágenes']},
    {t:'order', q:'Ordena cómo funciona el oído.', steps:['Las vibraciones del aire entran por la oreja','El tímpano vibra','Los huesecillos transmiten la vibración','El caracol envía señales al cerebro por el nervio auditivo']},
    {t:'choice', q:'¿Dónde están las células receptoras del olfato?', a:'En la pituitaria, dentro de las fosas nasales', w:['En las papilas gustativas','En el tímpano','En la retina']},
    {t:'choice', q:'¿Qué quiere decir la expresión «me vas a romper el tímpano»?', a:'Que estás hablando o haciendo un sonido demasiado alto', w:['Que me vas a dar un golpe en la nariz','Que no te oigo nada','Que me duele la garganta']},
    {t:'choice', q:'¿Para qué crees que tenemos dos oídos, uno a cada lado de la cabeza?', a:'Para oír sonidos de cualquier dirección sin mover la cabeza', w:['Para oír el doble de alto','Por si uno se estropea','Para mantener el equilibrio al correr']},
    {t:'classify', q:'¿Qué órgano de los sentidos cuida cada pauta?', bins:['Ojos','Oídos','Piel','Gusto','Olfato'],
      items:[['No pasar mucho tiempo ante una pantalla',0],['Revisiones con el especialista',0],['Usar protectores en ambientes ruidosos',1],['No meter objetos en los oídos',1],['Usar protector solar',2],['Ropa adecuada contra el frío',2],['No tomar alimentos muy calientes ni muy fríos',3],['Ventilar las habitaciones',4]]},
    {t:'multi', q:'¿Qué pautas sirven para cuidar los órganos de los sentidos? Marca todas.', a:['Usar protector solar','Evitar la luz demasiado intensa','Usar protectores en ambientes muy ruidosos','Ventilar los espacios'],
      w:['Tomar alimentos muy fríos o muy calientes','Escuchar música muy alta con cascos']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['El tacto percibe cambios de temperatura y de presión.', true],['Las papilas gustativas están en la nariz.', false],['El cristalino es una lente del ojo.', true],['El tímpano está en el ojo.', false]]},
    {t:'choice', q:'Carlota lleva horas con los cascos y nota: «Siento como si me taladraran los tímpanos». ¿Qué órgano se queja?', a:'El oído', w:['La vista','El gusto','El tacto']},
    {t:'choice', q:'«¡Qué peste! Llevamos tanto tiempo encerrados que el aire tiene cada vez menos oxígeno». ¿Qué sentido avisa y qué conviene hacer?', a:'El olfato: hay que ventilar la habitación',
      w:['El gusto: hay que lavarse los dientes','La vista: hay que apagar la pantalla','El oído: hay que bajar el volumen']},
    {t:'choice', q:'Pasar demasiadas horas delante de una pantalla…', a:'perjudica a la salud, aunque sea para jugar o para trabajar', w:['mejora la vista','no afecta a la salud','solo es malo si es un videojuego']},
    {t:'write', q:'¿Cómo se llama la membrana del oído que vibra con los sonidos?', a:['tímpano','el tímpano']},
  ],
  exam: [
    {t:'spot', q:'Toca el *iris*.', svg:OJO(), a:'iris'},
    {t:'spot', q:'Toca la *pupila*.', svg:OJO(), a:'pupila'},
    {t:'spot', q:'Toca el *nervio auditivo*.', svg:OIDO(), a:'nervio'},
    {t:'spot', q:'Toca el *conducto auditivo*.', svg:OIDO(), a:'conducto'},
    {t:'match', q:'Une cada parte del ojo con lo que hace.', pairs:[['Retina','Tiene las células receptoras de la luz'],['Cristalino','Enfoca los rayos de luz'],['Nervio óptico','Lleva la información al cerebro']]},
    {t:'match', q:'Une cada parte del oído con lo que hace.', pairs:[['Tímpano','Membrana que vibra con los sonidos'],['Huesecillos','Transmiten la vibración'],['Caracol','Tiene las células receptoras del oído']]},
    {t:'choice', q:'¿Dónde están las células receptoras del gusto?', a:'En las papilas gustativas de la lengua', w:['En la pituitaria','En la retina','En el tímpano']},
    {t:'choice', q:'¿Qué percibe el tacto?', a:'Cambios de temperatura o de presión', w:['Sustancias disueltas en el aire','La luz','Las vibraciones del aire']},
    {t:'classify', q:'¿Qué órgano de los sentidos cuida cada pauta?', bins:['Ojos','Oídos','Nariz'],
      items:[['Hacer revisiones con el especialista',0],['Evitar la luz demasiado intensa',0],['Evitar los sonidos muy fuertes',1],['No introducir objetos en los oídos',1],['Evitar el humo del tabaco',2],['Abrigarse la nariz cuando hace frío',2]]},
    {t:'order', q:'Ordena el camino de la información en la vista.', steps:['Los rayos de luz atraviesan el cristalino','Llegan a la retina','El nervio óptico envía la información','El cerebro forma la imagen']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['El olfato percibe sustancias químicas disueltas en el aire.', true],['El caracol está en el ojo.', false],['Lavarse los dientes tras las comidas cuida el sentido del gusto.', true],['Usar protector solar cuida la piel.', true]]},
    {t:'choice', q:'«Qué mal sabor me han dejado esas patatas fritas…». ¿Qué sentido se queja?', a:'El gusto', w:['El olfato','La vista','El oído']},
    {t:'write', q:'¿Cómo se llama la zona de las fosas nasales donde están las células del olfato?', a:['pituitaria','la pituitaria']},
    {t:'multi', q:'¿Qué hábitos cuidan los oídos? Marca todos.', a:['Usar protectores en ambientes ruidosos','Escuchar música a un volumen moderado'], w:['Meter objetos en los oídos','Dormir con los cascos a todo volumen','Mirar la pantalla muy de cerca']},
    {t:'match', q:'Une cada sentido con su nervio.', pairs:[['Vista','nervio óptico'],['Oído','nervio auditivo'],['Tacto','nervios táctiles'],['Olfato','nervio olfatorio']]},
  ]
},
{
  id: 'nervioso', num: 3, title: 'El sistema nervioso y su salud',
  hint: 'Sistema nervioso central: encéfalo (cerebro, cerebelo y bulbo raquídeo) y médula espinal. Periférico: los nervios.',
  questions: [
    {t:'fill', q:'Completa.', text:'El sistema nervioso tiene dos partes: el sistema nervioso [central] y el sistema nervioso [periférico], formado por los [nervios].', extra:['digestivo','músculos']},
    {t:'classify', q:'¿Es parte del sistema nervioso central o del periférico?', bins:['Central','Periférico'], items:[['cerebro',0],['cerebelo',0],['bulbo raquídeo',0],['médula espinal',0],['nervios de los brazos',1],['nervio óptico',1]]},
    {t:'match', q:'Une cada órgano con su función.', pairs:[['Cerebro','Elabora respuestas complejas'],['Cerebelo','Coordina los movimientos del cuerpo'],['Bulbo raquídeo','Controla funciones involuntarias como el latido'],['Médula espinal','Es responsable de los actos reflejos']]},
    {t:'spot', q:'Toca el *cerebro*.', svg:NERVIOSO(), a:'cerebro'},
    {t:'spot', q:'Toca el *cerebelo*.', svg:NERVIOSO(), a:'cerebelo'},
    {t:'spot', q:'Toca el *bulbo raquídeo*.', svg:NERVIOSO(), a:'bulbo'},
    {t:'spot', q:'Toca la *médula espinal*.', svg:NERVIOSO(), a:'medula'},
    {t:'classify', q:'¿Es un acto voluntario o un acto reflejo?', bins:['Voluntario','Reflejo'],
      items:[['caminar',0],['hablar',0],['coger un bolígrafo',0],['levantar la mano en clase',0],['retirar la mano de algo muy caliente',1],['cerrar los ojos si algo se acerca',1],['estornudar',1]]},
    {t:'fill', q:'Completa.', text:'Los actos [voluntarios] son respuestas conscientes y se coordinan en el encéfalo. Los actos [reflejos] son rápidos, involuntarios y automáticos, y se producen en la médula espinal.', extra:['lentos']},
    {t:'choice', q:'¿Dónde se encuentra el encéfalo?', a:'En el interior del cráneo', w:['Dentro de la columna vertebral','En el pecho','En los brazos']},
    {t:'choice', q:'¿Dónde se encuentra la médula espinal?', a:'En el interior de la columna vertebral', w:['Dentro del cráneo','En el corazón','En los músculos']},
    {t:'choice', q:'«Soy el corazón y mi latido lo controla el…»', a:'bulbo raquídeo', w:['cerebelo','cerebro','nervio óptico']},
    {t:'choice', q:'«Soy el movimiento de la mano al saludar y me coordina el…»', a:'cerebelo', w:['bulbo raquídeo','corazón','tímpano']},
    {t:'choice', q:'¿Qué podría pasar si se daña la médula espinal?', a:'Que se paralice una parte del cuerpo', w:['Que se pierda el olfato','Que crezca más rápido','Nada, no es importante']},
    {t:'classify', q:'¿Este consejo cuida la salud física o la emocional del sistema nervioso?', bins:['Salud física','Salud emocional'],
      items:[['Evitar el sedentarismo',0],['Mantener una dieta saludable',0],['Dormir lo suficiente',0],['No tomar medicamentos sin receta',0],['Cultivar la risa y el sentido del humor',1],['Fomentar la curiosidad',1],['Mejorar la concentración',1]]},
    {t:'multi', q:'¿Qué hábitos cuidan el sistema nervioso? Marca todos.', a:['Dormir lo suficiente','Usar casco al ir en bici','Mantenerse mentalmente activo'], w:['Tomar medicamentos sin receta','Pasar todo el día sin moverse','Consumir tabaco']},
    {t:'choice', q:'¿Cuáles son los daños más habituales en los órganos del sistema nervioso?', a:'Los causados por golpes fuertes en la cabeza o en la columna', w:['Los causados por comer demasiado','Los causados por leer mucho','Los causados por el frío']},
    {t:'write', q:'¿Cómo se llaman las células del sistema nervioso que procesan y transmiten los impulsos nerviosos?', a:['neuronas','las neuronas','neurona']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['Los nervios conectan el cuerpo con el sistema nervioso central.', true],['El cerebelo controla el latido del corazón.', false],['Los actos reflejos son voluntarios.', false],['Hablar es un acto voluntario.', true]]},
    {t:'choice', q:'Una neuróloga es…', a:'una médica que atiende las enfermedades del sistema nervioso', w:['una científica que estudia los huesos','una persona que cuida los dientes','una especialista en la vista']},
  ],
  exam: [
    {t:'spot', q:'Toca los *nervios*.', svg:NERVIOSO(), a:'nervios'},
    {t:'spot', q:'Toca la parte que elabora las respuestas más complejas.', svg:NERVIOSO(), a:'cerebro'},
    {t:'spot', q:'Toca la parte responsable de los actos reflejos.', svg:NERVIOSO(), a:'medula'},
    {t:'spot', q:'Toca la parte que coordina los movimientos del cuerpo.', svg:NERVIOSO(), a:'cerebelo'},
    {t:'classify', q:'¿Es un acto voluntario o un acto reflejo?', bins:['Voluntario','Reflejo'], items:[['escribir',0],['saltar a la comba',0],['contestar una pregunta',0],['parpadear si entra polvo',1],['apartar el pie al pisar algo que pincha',1],['toser',1]]},
    {t:'match', q:'Une cada parte con lo que la forma o dónde está.', pairs:[['Encéfalo','Cerebro, cerebelo y bulbo raquídeo'],['Médula espinal','Dentro de la columna vertebral'],['Sistema nervioso periférico','Los nervios']]},
    {t:'choice', q:'Los actos voluntarios se coordinan en…', a:'el encéfalo', w:['la médula espinal','los nervios','los músculos']},
    {t:'choice', q:'¿Qué parte controla funciones involuntarias como el latido del corazón?', a:'El bulbo raquídeo', w:['El cerebro','El cerebelo','Los nervios']},
    {t:'fill', q:'Completa.', text:'El encéfalo está dentro del [cráneo] y la médula espinal, dentro de la columna [vertebral].', extra:['pecho','estómago']},
    {t:'classify', q:'¿Este consejo cuida la salud física o la emocional del sistema nervioso?', bins:['Salud física','Salud emocional'],
      items:[['Hacer ejercicio cada día',0],['No tomar alcohol ni tabaco',0],['Dormir bien',0],['Ser solidario con los demás',1],['Reírse',1],['Evitar las distracciones al estudiar',1]]},
    {t:'tf', q:'Los actos reflejos se producen en la médula espinal.', a:true},
    {t:'choice', q:'Al hablar, ¿qué parte del encéfalo trabaja especialmente?', a:'El cerebro', w:['El cerebelo','El bulbo raquídeo','La médula espinal']},
    {t:'multi', q:'¿Cuáles forman el sistema nervioso central? Marca todas.', a:['cerebro','cerebelo','médula espinal'], w:['nervios','corazón','huesos']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['El sistema nervioso es responsable del lenguaje y las emociones.', true],['Ir en bici sin casco protege el sistema nervioso.', false],['Si tienes un problema, conviene buscar ayuda.', true]]},
    {t:'choice', q:'¿Qué es un acto reflejo?', a:'Una respuesta rápida, involuntaria y automática', w:['Una respuesta que pensamos con calma','Un estímulo del entorno','Un tipo de nervio']},
  ]
},
{
  id: 'locomotor', num: 4, title: 'Los órganos efectores: el aparato locomotor',
  hint: 'Los músculos se contraen o se relajan y, a través de los tendones, mueven los huesos en las articulaciones.',
  questions: [
    {t:'fill', q:'Completa.', text:'El aparato locomotor está formado por el [esqueleto] (huesos, articulaciones y ligamentos) y por los [músculos] esqueléticos.', extra:['corazón','nervios']},
    {t:'match', q:'Une cada estructura con lo que es.', pairs:[['Articulaciones','Zonas de unión entre los huesos'],['Ligamentos','Unen unos huesos con otros'],['Tendones','Unen los músculos a los huesos']]},
    {t:'choice', q:'Además de permitir el movimiento, ¿qué hace el esqueleto?', a:'Soporta el peso del cuerpo y protege órganos delicados como el cerebro', w:['Produce los estímulos','Envía órdenes a los músculos','Digiere los alimentos']},
    {t:'order', q:'Ordena cómo se produce un movimiento.', steps:['El sistema nervioso envía señales a los músculos','Los músculos se contraen o se relajan','Los tendones transmiten el movimiento a los huesos','Los huesos se mueven en las articulaciones']},
    {t:'classify', q:'¿Se contrae o se relaja?', bins:['Se contrae','Se relaja'], items:[['El bíceps al doblar el brazo',0],['El tríceps al estirar el brazo',0],['El tríceps al doblar el brazo',1],['El bíceps al estirar el brazo',1]]},
    {t:'write', q:'¿Cómo se llaman los músculos que trabajan en sentido opuesto, como el bíceps y el tríceps?', a:['antagonistas','músculos antagonistas','antagónicos','músculos antagónicos']},
    {t:'choice', q:'El aparato locomotor funciona como un conjunto de…', a:'palancas', w:['tuberías','imanes','espejos']},
    {t:'multi', q:'¿Qué consejos cuidan el aparato locomotor? Marca todos.', a:['Hacer ejercicio cada día con precaución','Sentarse correctamente','Dormir en un buen colchón','Mantener un peso adecuado'],
      w:['Llevar la mochila colgada de un solo hombro','Pasar muchas horas sentado sin moverse']},
    {t:'num', paper:true, q:'La mochila no debería pesar más del 10 % de tu masa. Lucía tiene una masa de 40 kg. ¿Cuánto debería pesar como máximo su mochila?', lines:['Como máximo [4] kg.'], info:'10 % de 40 = 40 : 10 = 4 kg.'},
    {t:'num', paper:true, q:'La mochila de Marcos pesó de lunes a viernes 5, 4, 6, 3 y 7 kg. ¿Cuál es la media?', lines:['La media es [5] kg.'], info:'5 + 4 + 6 + 3 + 7 = 25 → 25 : 5 = 5 kg.'},
    {t:'choice', q:'¿Cómo se debe llevar la mochila?', a:'Con las dos asas, centrada en la parte alta de la espalda', w:['Colgada de un solo hombro','Muy baja, a la altura de la cintura','Con todo el peso que quepa']},
    {t:'choice', q:'Además del aparato locomotor, ¿qué otro sistema efector importante tenemos?', a:'El sistema endocrino', w:['El aparato digestivo','El aparato reproductor','El aparato respiratorio']},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['Los músculos esqueléticos se mueven de manera voluntaria.', true],['Los músculos consumen mucha energía.', true],['Los tendones unen huesos con huesos.', false],['El exceso de peso perjudica a los huesos y las articulaciones.', true]]},
    {t:'match', q:'Une cada parte de la articulación del codo con lo que es.', pairs:[['Húmero','Hueso del brazo, entre el hombro y el codo'],['Cúbito y radio','Huesos del antebrazo'],['Ligamentos','Sujetan los huesos en la articulación']]},
    {t:'classify', q:'¿Es parte del esqueleto o es un músculo?', bins:['Esqueleto','Músculo'], items:[['húmero',0],['radio',0],['ligamento',0],['bíceps',1],['tríceps',1]]},
    {t:'write', q:'¿Cómo se llaman las zonas de unión entre los huesos?', a:['articulaciones','las articulaciones','articulación']},
    {t:'choice', q:'Las glándulas endocrinas producen…', a:'hormonas, que vierten a la sangre', w:['estímulos','huesos','gametos']},
    {t:'tf', q:'Cuando el bíceps se contrae, el tríceps también se contrae.', a:false, info:'Son antagonistas: cuando uno se contrae, el otro se relaja.'},
  ],
  exam: [
    {t:'match', q:'Une cada parte con lo que hace.', pairs:[['Huesos','Dan soporte y protegen órganos'],['Músculos','Producen el movimiento al contraerse'],['Tendones','Unen los músculos con los huesos']]},
    {t:'write', q:'¿Cómo se llaman las estructuras que unen unos huesos con otros en las articulaciones?', a:['ligamentos','los ligamentos','ligamento']},
    {t:'order', q:'Ordena lo que ocurre al mover el brazo.', steps:['Llega una orden del sistema nervioso','El músculo se contrae','El tendón tira del hueso','El hueso se mueve en la articulación']},
    {t:'classify', q:'¿Se contrae o se relaja?', bins:['Se contrae','Se relaja'], items:[['El bíceps al levantar una bolsa doblando el codo',0],['El tríceps al estirar el codo',0],['El tríceps al doblar el codo',1],['El bíceps al estirar el codo',1]]},
    {t:'choice', q:'El bíceps y el tríceps son músculos antagonistas porque…', a:'cuando uno se contrae, el otro se relaja', w:['los dos se contraen a la vez','están en distintas piernas','no se mueven nunca']},
    {t:'num', paper:true, q:'Pablo tiene una masa de 35 kg. ¿Cuál es el peso máximo recomendado para su mochila (10 %)?', lines:['Como máximo [3,5] kg.']},
    {t:'num', paper:true, q:'La mochila de Inés pesó de lunes a viernes 3, 5, 4, 6 y 2 kg. ¿Cuál es la media?', lines:['La media es [4] kg.']},
    {t:'multi', q:'¿Qué consejos cuidan el aparato locomotor? Marca todos.', a:['Mantener una dieta equilibrada','Evitar las posturas inadecuadas','Dormir lo suficiente'], w:['Dejar de hacer ejercicio','Llevar mucho peso en la mochila','Dormir siempre en el sofá']},
    {t:'choice', q:'El esqueleto está formado por…', a:'huesos, articulaciones y ligamentos', w:['músculos y tendones','nervios y neuronas','huesos y músculos']},
    {t:'tf', q:'Sentarse correctamente evita daños en el aparato locomotor.', a:true},
    {t:'tflist', q:'¿Verdadero o falso?', rows:[['Los ligamentos y los tendones son resistentes y elásticos.', true],['El esqueleto protege el cerebro.', true],['Los músculos esqueléticos se mueven sin que queramos.', false]]},
    {t:'choice', q:'Las mochilas no deberían pesar más del…', a:'10 % de la masa corporal de quien la lleva', w:['50 % de la masa corporal','1 % de la masa corporal','doble de la masa corporal']},
    {t:'classify', q:'¿Es parte del esqueleto o es un músculo?', bins:['Esqueleto','Músculo'], items:[['fémur',0],['cúbito',0],['articulación de la rodilla',0],['bíceps',1],['tríceps',1],['gemelo',1]]},
    {t:'choice', q:'¿Qué sistema efector, además del aparato locomotor, produce hormonas?', a:'El sistema endocrino', w:['El sistema nervioso periférico','El aparato digestivo','El oído']},
    {t:'write', q:'¿Cómo se llama el hueso del brazo que va del hombro al codo?', a:['húmero','el húmero']},
  ]
},
{
  id: 'reproduccion', num: 5, title: 'La reproducción y la salud del aparato reproductor',
  hint: 'Fecundación → gestación (cigoto, embrión, feto) → parto.',
  questions: [
    {t:'fill', q:'Completa.', text:'La [reproducción] es la función que nos permite tener descendientes. Los seres humanos tenemos reproducción [sexual]: los descendientes heredan parte de las características de sus dos [progenitores].', extra:['relación','asexual']},
    {t:'tf', q:'Los hijos son idénticos a sus progenitores.', a:false, info:'Se parecen, pero no son idénticos. Tampoco son idénticos entre sí, salvo los gemelos.'},
    {t:'match', q:'Une cada término con lo que es.', pairs:[['Óvulo','Gameto femenino'],['Espermatozoide','Gameto masculino'],['Ovarios','Producen los óvulos'],['Testículos','Producen los espermatozoides']]},
    {t:'classify', q:'¿Pertenece al aparato reproductor femenino o al masculino?', bins:['Femenino','Masculino'],
      items:[['útero',0],['ovario',0],['vagina',0],['trompa de Falopio',0],['testículo',1],['escroto',1],['pene',1],['próstata',1]]},
    {t:'order', q:'Ordena las fases del proceso de la reproducción.', steps:['Fecundación','Desarrollo embrionario o gestación','Parto']},
    {t:'match', q:'Une cada fase con lo que ocurre.', pairs:[['Fecundación','Se unen un óvulo y un espermatozoide y se forma el cigoto'],['Gestación','El embrión crece en el útero hasta convertirse en feto'],['Parto','El feto sale al exterior a través de la vagina']]},
    {t:'order', q:'Ordena de más joven a más desarrollado.', steps:['cigoto','embrión','feto'], h:true},
    {t:'match', q:'Une cada concepto con su definición.', pairs:[['Cigoto','Resultado de la unión de un óvulo y un espermatozoide'],['Embrión','Se forma al dividirse y crecer el cigoto'],['Feto','Embrión que ya ha desarrollado tejidos y órganos']]},
    {t:'choice', q:'¿Cuánto dura la gestación en nuestra especie?', a:'Unos nueve meses', w:['Unas dos semanas','Unos tres meses','Unos dos años']},
    {t:'choice', q:'En los seres humanos, la fecundación es…', a:'interna: ocurre dentro del aparato reproductor femenino', w:['externa: ocurre fuera del cuerpo']},
    {t:'fill', q:'Completa.', text:'La [pubertad] es el momento en que maduran los aparatos reproductores. Se produce aproximadamente entre los [diez] y los dieciséis años.', extra:['vejez','cinco']},
    {t:'classify', q:'¿Con qué se relaciona cada cambio de la pubertad?', bins:['Aparato reproductor masculino','Aparato reproductor femenino','En todas las personas'],
      items:[['Los testículos producen espermatozoides',0],['Aparición de barba',0],['Los ovarios producen óvulos',1],['Primeras menstruaciones',1],['Desarrollo de las mamas',1],['Aparece vello en el pubis y las axilas',2],['Mayor madurez psicológica',2]]},
    {t:'fill', q:'Completa.', text:'El ciclo menstrual dura unos [veintiocho] días. La ovulación se produce alrededor del día [catorce].', extra:['siete','cinco']},
    {t:'spot', q:'En la rueda del ciclo menstrual, toca la fase de la *menstruación*.', svg:CICLO(), a:'menstruacion'},
    {t:'spot', q:'En la rueda del ciclo menstrual, toca la *ovulación*.', svg:CICLO(), a:'ovulacion', info:'Hacia el día 14, el óvulo se libera desde un ovario.'},
    {t:'match', q:'Une cada fase del ciclo menstrual con los días en que ocurre.', pairs:[['Menstruación','Días 1 a 5'],['Maduración del óvulo y regeneración de la pared del útero','Días 1 a 14'],['Ovulación','Hacia el día 14'],['Preparación del útero','Días 14 a 28']]},
    {t:'write', q:'¿Cómo se llama la primera menstruación?', a:['menarquia','la menarquia']},
    {t:'choice', q:'Hacia los cincuenta años se produce la última ovulación. ¿Cómo se llama esa etapa?', a:'Menopausia', w:['Menarquia','Pubertad','Gestación']},
    {t:'num', paper:true, q:'El ciclo de Julia dura 28 días. Su última regla empezó el 23 de abril. ¿Qué día de mayo se espera la siguiente?', lines:['El [21] de mayo.'], hint:'Abril tiene 30 días.', info:'23 + 28 = 51 → 51 − 30 = 21 de mayo.'},
    {t:'multi', q:'¿Qué hábitos cuidan la salud del aparato reproductor? Marca todos.', a:['Mantener una higiene correcta','Ir al especialista si hay alteraciones en el ciclo','Vacunarse contra el virus del papiloma humano','Respetar la intimidad propia y la de los demás'],
      w:['Compartir fotos íntimas por internet','No ir nunca al médico']},
    {t:'choice', q:'La vacuna contra el virus del papiloma humano ayuda a prevenir…', a:'el cáncer de cuello de útero, entre otras enfermedades', w:['la gripe','la miopía','la caries']},
    {t:'tf', q:'La maduración sexual suele producirse antes que la madurez emocional.', a:true, info:'Por eso conviene tenerlo en cuenta al gestionar emociones y tomar decisiones.'},
  ],
  exam: [
    {t:'classify', q:'¿Pertenece al aparato reproductor femenino o al masculino?', bins:['Femenino','Masculino'], items:[['vulva',0],['ovario',0],['útero',0],['pene',1],['testículo',1],['escroto',1]]},
    {t:'choice', q:'¿Qué gametos produce el aparato reproductor femenino?', a:'Óvulos', w:['Espermatozoides','Cigotos','Embriones']},
    {t:'choice', q:'¿Dónde se producen los espermatozoides?', a:'En los testículos', w:['En los ovarios','En el útero','En la próstata']},
    {t:'order', q:'Ordena lo que ocurre en la reproducción.', steps:['Se unen un óvulo y un espermatozoide','El cigoto se convierte en embrión y luego en feto','Nace el bebé']},
    {t:'choice', q:'¿Qué se forma al unirse un óvulo y un espermatozoide?', a:'Un cigoto', w:['Un feto','Un ovario','Un gameto']},
    {t:'choice', q:'¿Dónde se fija el embrión para desarrollarse?', a:'En la pared del útero', w:['En el ovario','En la vagina','En la vulva']},
    {t:'spot', q:'En la rueda del ciclo menstrual, toca la fase de *preparación del útero*.', svg:CICLO(), a:'preparacion'},
    {t:'spot', q:'En la rueda del ciclo menstrual, toca la fase de *maduración del óvulo y regeneración de la pared del útero*.', svg:CICLO(), a:'maduracion'},
    {t:'fill', q:'Completa.', text:'En la [ovulación], el óvulo se libera desde un ovario. Si no hay fecundación, se produce la [menstruación].', extra:['gestación','pubertad']},
    {t:'classify', q:'¿Con qué se relaciona cada cambio de la pubertad?', bins:['Aparato reproductor masculino','Aparato reproductor femenino','En todas las personas'],
      items:[['Cambio de la voz',0],['Mayor desarrollo muscular',0],['Ensanchamiento de las caderas',1],['Primeras menstruaciones',1],['Aparece vello en distintas partes del cuerpo',2],['Mayor madurez psicológica',2]]},
    {t:'num', paper:true, q:'Un ciclo menstrual dura 28 días. Si la regla empezó el 5 de mayo, ¿qué día de junio se espera la siguiente?', lines:['El [2] de junio.'], hint:'Mayo tiene 31 días.', info:'5 + 28 = 33 → 33 − 31 = 2 de junio.'},
    {t:'tf', q:'Los gemelos pueden ser idénticos entre sí.', a:true},
    {t:'choice', q:'La pubertad se produce aproximadamente entre…', a:'los 10 y los 16 años', w:['los 2 y los 5 años','los 20 y los 30 años','los 50 y los 60 años']},
    {t:'multi', q:'¿Qué hábitos cuidan la salud del aparato reproductor? Marca todos.', a:['Mantener la higiene de los órganos sexuales externos','Vacunarse según el calendario de vacunación','Proteger la intimidad dentro y fuera de internet'],
      w:['Tomar decisiones sin pensar en las emociones','No consultar nunca al especialista']},
    {t:'match', q:'Une cada término con su significado.', pairs:[['Menarquia','Primera menstruación'],['Menopausia','Fin de las ovulaciones, hacia los 50 años'],['Ovulación','Liberación de un óvulo']]},
  ]
},
];

/* Ficha de clase (como las de la editorial): preguntas fijas, con nota. sec = apartado */
const FICHAS_DATA = [
  [
    {sec:'relacion', t:'match', q:'Ordena las fases de la función de relación uniéndolas con los órganos que las realizan.', pairs:[['1.º Captación de estímulos','Órganos de los sentidos'],['2.º Elaboración de una respuesta','Sistema nervioso central'],['3.º Ejecución de la respuesta','Órganos efectores']]},
    {sec:'sentidos', t:'spot', q:'Toca la parte del ojo donde están las células receptoras de la luz.', svg:OJO(), a:'retina'},
    {sec:'sentidos', t:'multi', q:'Marca las pautas que sirven para cuidar los órganos de los sentidos.', a:['Utilizar protector solar','Evitar la luz demasiado intensa','No pasar demasiado tiempo frente a pantallas','Evitar respirar el humo del tabaco'],
      w:['Tomar alimentos muy fríos o muy calientes','Lavar los dientes solo antes de cada comida']},
    {sec:'nervioso', t:'spot', q:'Toca la médula espinal.', svg:NERVIOSO(), a:'medula'},
    {sec:'nervioso', t:'classify', q:'¿Acto voluntario o acto reflejo?', bins:['Voluntario','Reflejo'], items:[['lanzar un balón a canasta',0],['levantar la mano para contestar',0],['cerrar los ojos al acercarles un objeto',1],['gritar cuando nos asustan',1]]},
    {sec:'reproduccion', t:'order', q:'Ordena las fases del proceso de la reproducción.', steps:['Fecundación','Gestación','Parto']},
    {sec:'reproduccion', t:'match', q:'Une cada fase del ciclo menstrual con lo que ocurre.', pairs:[['Maduración del óvulo','Madura un óvulo y se regenera la pared del útero'],['Ovulación','El óvulo se libera desde un ovario'],['Preparación del útero','La pared del útero se vuelve más gruesa'],['Menstruación','Se expulsan el óvulo, el recubrimiento del útero y un poco de sangre']]},
  ],
];
