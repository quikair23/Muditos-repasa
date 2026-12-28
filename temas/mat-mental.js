/* =====================================================================
   CÁLCULO MENTAL · Matemáticas 6º
   «Tema» propio, siempre abierto. No tiene apartados: el motor genera las
   series (8 niveles adaptativos, ver CÁLCULO MENTAL en motor.js).
   El nivel de cada alumno se guarda con la clave común «rep6_mental».
   ===================================================================== */
const CONFIG = {
  clave: 'rep6_mat_mental',
  asignatura: 'Matemáticas', curso: '6º de Primaria', tema: null,
  titulo: 'Cálculo mental',
  sub: 'Series de 10 cálculos con tiempo. Empiezas por lo más básico y subes de nivel según aciertas: operaciones con una y dos cifras, combinadas, por 10, 100 y 1 000, decimales y fracciones.',
  hero: '🧠',
  calculoMental: true,
  ronda: 6,
  examenes: 0,
};

const UNITS = [];
const FICHAS_DATA = [];
