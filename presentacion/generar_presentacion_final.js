// Presentación del examen final (15 min, una diapositiva por minuto).
//   NODE_PATH=<carpeta con pptxgenjs>/node_modules node presentacion/generar_presentacion_final.js
const path = require("path");
const pptxgen = require("pptxgenjs");

const RAIZ = path.resolve(__dirname, "..");
const SALIDA = path.join(__dirname, "Escuchar_y_ver_final.pptx");
const img = (p) => path.join(RAIZ, p);
const icono = (n) => img(`presentacion/iconos/${n}.png`);

const THEME = {
  name: "Escuchar y ver",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "1B1622", lt1: "FFFFFF", dk2: "13111A", lt2: "F1EEF5",
    accent1: "E3A93F", accent2: "B8323A", accent3: "6B6380", accent4: "8A8399",
    accent5: "5E5A6E", accent6: "A39CB3", hlink: "B8323A", folHlink: "6B6380",
  },
};
const HEX = THEME.colors;

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.title = "Escuchar y ver";
pres.author = "Bernardita Robles";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;
const W = 13.333, M = 0.6;

const tituloOpc = (color) => ({ name: "title", type: "title", x: M, y: 0.4, w: W - 2 * M, h: 1.0, fontSize: 34, bold: true, color, align: "left", valign: "middle" });
pres.defineSlideMaster({ title: "OSCURO", background: { color: C.text2 }, objects: [{ placeholder: { options: tituloOpc(C.background1), text: "" } }],
  slideNumber: { x: W - 1.0, y: 7.0, w: 0.5, h: 0.3, fontSize: 10, color: C.accent6 } });
pres.defineSlideMaster({ title: "PORTADA", background: { color: C.text2 }, objects: [{ placeholder: { options: { ...tituloOpc(C.background1), y: 1.7, h: 1.3, fontSize: 50, valign: "bottom" }, text: "" } }] });
pres.defineSlideMaster({ title: "CLARO", background: { color: C.background1 }, objects: [{ placeholder: { options: tituloOpc(C.text1), text: "" } }],
  slideNumber: { x: W - 1.0, y: 7.0, w: 0.5, h: 0.3, fontSize: 10, color: C.accent6 } });

const caja = (s, t, o) => s.addText(t, { isTextBox: true, margin: 0, fontSize: 18, color: C.text1, valign: "top", ...o });
const tarjeta = (s, x, y, w, h, nombre, color = C.background2) =>
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.12, fill: { color }, line: { color }, objectName: nombre });
const circuloIcono = (s, x, y, d, color, ic, nombre) => {
  s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color }, line: { color }, objectName: nombre });
  s.addImage({ path: icono(ic), x: x + d * 0.22, y: y + d * 0.22, w: d * 0.56, h: d * 0.56, objectName: `${nombre} ícono` });
};
const circuloNumero = (s, x, y, d, color, n) => {
  s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color }, line: { color }, objectName: `Número ${n}` });
  s.addText(String(n), { isTextBox: true, x, y, w: d, h: d, align: "center", valign: "middle", fontSize: d * 26, bold: true, color: C.background1, margin: 0 });
};
// HSL (grados, 0-1, 0-1) a hexadecimal, para mostrar los colores que calcula el sistema.
function hslHex(h, s, l) {
  h = ((h % 360) + 360) % 360;
  const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = (n) => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1))));
  return [f(0), f(8), f(4)].map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase();
}
const colorMinimo = (v, a) => hslHex(15 + v * 21, 0.55 + a * 0.25, 0.38 + a * 0.14);

// ---------- 1. Portada ----------
let s = pres.addSlide({ masterName: "PORTADA" });
s.addText("Escuchar y ver", { placeholder: "title" });
caja(s, "Diseño e implementación de un sistema de ambientación visual reactiva para audiolibros", { x: M, y: 3.2, w: 6.3, h: 1.0, fontSize: 20, color: C.accent6 });
caja(s, "Bernardita Robles", { x: M, y: 4.7, w: 6.3, h: 0.45, fontSize: 18, bold: true, color: C.accent1 });
caja(s, "Universidad de Palermo · Proyecto de Investigación", { x: M, y: 5.15, w: 6.3, h: 0.4, fontSize: 14, color: C.accent6 });
s.addImage({ path: img("docs/capturas_estimulo/minimo_calma.png"), x: 7.6, y: 0.8, w: 5.1, h: 2.87, objectName: "Ambientación en calma" });
s.addImage({ path: img("docs/capturas_estimulo/minimo_terror.png"), x: 7.6, y: 3.85, w: 5.1, h: 2.87, objectName: "Ambientación en terror" });
s.addNotes("(30 s) Buenas tardes. Mi trabajo se titula Escuchar y ver, y presenta el diseño y la implementación de un sistema que acompaña la escucha de un audiolibro con una ambientación visual que responde al tono emocional de la historia. Las dos imágenes corresponden al mismo cuento: arriba, un momento de calma; abajo, uno de terror.");

// ---------- 2. Agenda ----------
s = pres.addSlide({ masterName: "CLARO" });
s.addText("Agenda", { placeholder: "title" });
const agenda = ["El problema", "Qué dice la investigación", "El sistema", "Resultados", "Cómo se evaluaría", "Conclusión y futuro"];
agenda.forEach((t, i) => {
  const y = 1.65 + i * 0.85;
  circuloNumero(s, M, y, 0.6, i % 2 === 0 ? C.accent1 : C.accent2, i + 1);
  caja(s, t, { x: M + 0.85, y: y + 0.1, w: 5.5, h: 0.5, fontSize: 22 });
});
s.addImage({ path: img("docs/capturas_estimulo/minimo_terror.png"), x: 7.1, y: 1.65, w: 5.63, h: 3.17, objectName: "Ambientación" });
caja(s, "La mujer alta, de Pedro Antonio de Alarcón, con la ambientación del sistema", { x: 7.1, y: 4.95, w: 5.63, h: 0.5, fontSize: 13, color: C.accent3 });
s.addNotes("(30 s) La presentación se organiza en seis partes: el problema que motiva el trabajo, los antecedentes en la investigación, el diseño del sistema, los resultados de la prueba de concepto, el experimento que se propone para evaluarlo y, por último, la conclusión y el trabajo futuro.");

// ---------- 3. El problema ----------
s = pres.addSlide({ masterName: "OSCURO" });
s.addText("Escucho audiolibros mirando una portada fija", { placeholder: "title" });
tarjeta(s, 1.4, 1.9, 2.6, 3.7, "Portada fija", "2A2433");
caja(s, [{ text: "LA MUJER ALTA", options: { bold: true, fontSize: 18, breakLine: true } }, { text: "P. A. de Alarcón", options: { fontSize: 12, color: C.accent6 } }],
  { x: 1.65, y: 4.55, w: 2.2, h: 0.9, color: C.background1 });
caja(s, "Hoy", { x: 1.4, y: 5.75, w: 2.6, h: 0.4, fontSize: 16, color: C.accent6, align: "center" });
s.addShape(pres.shapes.RIGHT_ARROW, { x: 4.55, y: 3.5, w: 0.9, h: 0.55, fill: { color: C.accent1 }, line: { color: C.accent1 }, objectName: "Flecha" });
s.addImage({ path: img("docs/capturas_estimulo/minimo_calma.png"), x: 6.0, y: 1.9, w: 3.25, h: 1.83, objectName: "Calma" });
s.addImage({ path: img("docs/capturas_estimulo/minimo_terror.png"), x: 9.45, y: 1.9, w: 3.25, h: 1.83, objectName: "Terror" });
caja(s, "Con ambientación: la luz acompaña el clima de cada momento", { x: 6.0, y: 3.85, w: 6.7, h: 0.5, fontSize: 16, color: C.accent6 });
caja(s, "¿Una luz que acompaña la historia suma a la escucha, o distrae?", { x: 6.0, y: 4.65, w: 6.7, h: 1.4, fontSize: 26, bold: true, color: C.background1 });
s.addNotes("(1 min) Los audiolibros son cada vez más populares, pero la experiencia que ofrecen es puramente auditiva: mientras se escucha, en el mejor de los casos, solo se tiene frente a sí la portada fija del libro. Como oyente frecuente de audiolibros, me pregunté si una ambientación visual que acompañe lo que ocurre en la historia podría enriquecer esa experiencia. La pregunta de fondo del trabajo es si un estímulo de este tipo suma a la escucha o distrae de ella. Hasta donde se pudo relevar, las aplicaciones de audiolibros actuales no ofrecen nada similar.");

// ---------- 4. Qué dice la investigación ----------
s = pres.addSlide({ masterName: "CLARO" });
s.addText("¿Una imagen suma o distrae?", { placeholder: "title" });
const lado = (x, color, ic, titulo, items) => {
  tarjeta(s, x, 1.6, 5.85, 3.1, titulo);
  circuloIcono(s, x + 0.3, 1.85, 0.75, color, ic, titulo);
  caja(s, titulo, { x: x + 1.25, y: 2.0, w: 4.4, h: 0.5, fontSize: 22, bold: true });
  caja(s, items.map(([t, r], i) => ({ text: `${t} ${r}`, options: { bullet: true, breakLine: i < items.length - 1 } })),
    { x: x + 0.35, y: 2.85, w: 5.2, h: 1.7, fontSize: 17, paraSpaceAfter: 8, color: C.accent5 });
};
lado(M, C.accent1, "cerebro", "Puede sumar", [["Palabras + imágenes ayudan a recordar", "[1]"], ["Repartir entre oído y vista facilita entender", "[5]"]]);
lado(M + 6.25, C.accent2, "ojo", "Puede distraer", [["Lo que no aporta ocupa atención", "[6]"], ["Con una tarea visual exigente, la comprensión baja de 89 % a 66 %", "[8]"]]);
tarjeta(s, M, 4.95, W - 2 * M, 1.6, "Inmersión y vacío", "FBF3E6");
circuloIcono(s, M + 0.3, 5.3, 0.75, C.accent3, "lector", "Inmersión");
caja(s, [
  { text: "La inmersión en un relato depende de imaginar las escenas [9], [10].", options: { breakLine: true } },
  { text: "Nadie evaluó una ambientación visual durante un relato completo [12]–[14].", options: { bold: true } },
], { x: M + 1.3, y: 5.25, w: 10.5, h: 1.1, fontSize: 18, paraSpaceAfter: 6 });
s.addNotes("(1 min 30 s) La investigación previa muestra que sumar un estímulo visual a lo que se escucha puede tener dos efectos opuestos. Por un lado, puede favorecer el recuerdo: según la Teoría de la Codificación Dual, la información que se representa a la vez en palabras e imágenes se recuerda mejor. Por otro lado, puede distraer, porque todo elemento visual que no aporta al contenido ocupa parte de la atención disponible. Xie y colaboradores lo muestran con un experimento: los participantes escuchaban fragmentos de Alicia en el país de las maravillas mientras resolvían una tarea visual. Con una tarea sencilla, la comprensión casi no cambió; con una tarea exigente, el porcentaje de respuestas correctas bajó del 89 al 66 %. Además, la inmersión en un relato depende de las imágenes mentales que construye el propio oyente, por lo que un estímulo que muestre escenas podría reemplazarlas. Hasta donde se pudo relevar, ningún trabajo evaluó una ambientación visual durante la escucha de un relato completo, y ese es el vacío que aborda este trabajo.");

// ---------- 5. Objetivo ----------
s = pres.addSlide({ masterName: "OSCURO" });
s.addText("En este trabajo", { placeholder: "title" });
caja(s, "Diseñé y construí un sistema que acompaña la escucha de un audiolibro con una luz que sigue el clima de la historia, y propuse un experimento para medir si suma o distrae.",
  { x: M, y: 1.8, w: 7.3, h: 2.6, fontSize: 28, bold: true, color: C.background1, fontFace: undefined });
[["Prueba de concepto", "diseñada, construida y verificada", C.accent1], ["Experimento", "propuesto, todavía no realizado", C.accent2]].forEach(([t, d, col], i) => {
  const y = 4.75 + i * 0.95;
  s.addShape(pres.shapes.OVAL, { x: M, y: y + 0.1, w: 0.32, h: 0.32, fill: { color: col }, line: { color: col }, objectName: t });
  caja(s, [{ text: t + "  ", options: { bold: true } }, { text: d, options: { color: C.accent6 } }], { x: M + 0.55, y: y + 0.05, w: 6.6, h: 0.5, fontSize: 18, color: C.background1 });
});
s.addImage({ path: img("docs/capturas_estimulo/minimo_calma.png"), x: 8.3, y: 1.8, w: 4.43, h: 2.49, objectName: "Calma" });
s.addImage({ path: img("docs/capturas_estimulo/minimo_terror.png"), x: 8.3, y: 4.45, w: 4.43, h: 2.49, objectName: "Terror" });
s.addNotes("(45 s) El objetivo del trabajo es doble. En primer lugar, diseñar e implementar una prueba de concepto de un sistema que genera una ambientación visual sincronizada con la narración de un audiolibro. En segundo lugar, proponer un diseño experimental para evaluar si esa ambientación suma a la escucha o distrae de ella. La prueba de concepto está implementada y verificada; el experimento queda propuesto.");

// ---------- 6. Cinco reglas ----------
s = pres.addSlide({ masterName: "CLARO" });
s.addText("Cinco reglas para acompañar sin competir", { placeholder: "title" });
const reglas = [
  ["mano", "Sin interacción", "No se convierte en una tarea", "[8]"],
  ["reloj", "Lenta y sutil", "Queda en segundo plano", "[12]"],
  ["sin_figuras", "Sin figuras", "No reemplaza lo que cada uno imagina", "[10]"],
  ["libro", "Sigue la historia", "No es un elemento ajeno al relato", "[6]"],
  ["paleta", "Colores moderados", "No sobreexcita a quien escucha", "[14]"],
];
const anchoR = (W - 2 * M - 4 * 0.3) / 5;
reglas.forEach(([ic, t, d, r], i) => {
  const x = M + i * (anchoR + 0.3);
  tarjeta(s, x, 1.7, anchoR, 3.9, t);
  circuloIcono(s, x + (anchoR - 1.0) / 2, 2.0, 1.0, i % 2 === 0 ? C.accent1 : C.accent2, ic, t);
  caja(s, [{ text: t, options: { bold: true, fontSize: 19, breakLine: true } }, { text: d, options: { fontSize: 15, color: C.accent3 } }],
    { x: x + 0.15, y: 3.25, w: anchoR - 0.3, h: 1.7, align: "center", paraSpaceAfter: 8 });
  caja(s, r, { x: x + 0.15, y: 5.1, w: anchoR - 0.3, h: 0.35, fontSize: 12, color: C.accent6, align: "center" });
});
caja(s, "Derivadas de la Teoría de la Codificación Dual, la Teoría Cognitiva del Aprendizaje Multimedia, el transporte narrativo y los ambient displays.",
  { x: M, y: 5.95, w: W - 2 * M, h: 0.5, fontSize: 13, italic: true, color: C.accent3 });
s.addNotes("(1 min) A partir de los antecedentes se definieron cinco requisitos para que el estímulo acompañe la escucha sin competir con ella. Primero, que no exija interacción, para que no se convierta en una tarea. Segundo, que sus cambios sean lentos y sutiles, para que se procesen en segundo plano. Tercero, que no sea figurativo, es decir, que no muestre personas, objetos ni escenas, para no reemplazar lo que imagina el oyente. Cuarto, que sea coherente con la narración, para no constituir un elemento ajeno al relato. Y quinto, que use una saturación y un brillo moderados, para no sobreexcitar a quien escucha. Todas las decisiones de diseño del sistema se derivan de estos cinco requisitos.");

// ---------- 7. Cómo funciona ----------
s = pres.addSlide({ masterName: "CLARO" });
s.addText("Cómo funciona: del audio a la luz", { placeholder: "title" });
caja(s, "Una sola vez por libro", { x: M, y: 1.55, w: 8.4, h: 0.4, fontSize: 15, bold: true, color: C.accent1 });
caja(s, "Mientras escuchás", { x: M + 9.15, y: 1.55, w: 3.0, h: 0.4, fontSize: 15, bold: true, color: C.accent2 });
const pasos = [
  ["1", "El texto", "Whisper pasa el audio a texto, con el segundo exacto de cada frase", "[15]", C.accent1],
  ["2", "Fragmentos", "Se agrupan en fragmentos de al menos 20 segundos", "", C.accent1],
  ["3", "El tono", "Un modelo de lenguaje le da a cada uno dos valores: qué tan agradable y qué tan intenso", "[16], [19]", C.accent1],
  ["4", "La luz", "El reproductor convierte esos valores en color, 60 veces por segundo", "", C.accent2],
];
pasos.forEach(([n, t, d, r, col], i) => {
  const x = M + i * 3.05;
  tarjeta(s, x, 2.05, 2.75, 2.85, t);
  circuloNumero(s, x + 0.25, 2.3, 0.6, col, n);
  caja(s, [{ text: t, options: { bold: true, fontSize: 19, breakLine: true } }, { text: d, options: { fontSize: 14, color: C.accent3, breakLine: !!r } }].concat(r ? [{ text: r, options: { fontSize: 12, color: C.accent6 } }] : []),
    { x: x + 0.25, y: 3.05, w: 2.3, h: 1.8, paraSpaceAfter: 6 });
  if (i < 3) s.addShape(pres.shapes.RIGHT_ARROW, { x: x + 2.78, y: 3.3, w: 0.25, h: 0.3, fill: { color: C.accent6 }, line: { color: C.accent6 }, objectName: `Flecha ${n}` });
});
s.addImage({ path: img("docs/capturas_estimulo/minimo_calma.png"), x: M, y: 5.15, w: 2.6, h: 1.46, objectName: "Calma" });
s.addImage({ path: img("docs/capturas_estimulo/minimo_terror.png"), x: M + 2.8, y: 5.15, w: 2.6, h: 1.46, objectName: "Terror" });
caja(s, [{ text: "Sin imágenes de la historia, a propósito: ", options: { bold: true } }, { text: "cada uno imagina las escenas. La pantalla solo muestra luz y, en una esquina, la portada del libro." }],
  { x: M + 5.75, y: 5.35, w: 6.35, h: 1.2, fontSize: 16 });
s.addNotes("(1 min 30 s) El sistema funciona en dos etapas. La primera es el preprocesamiento, que se ejecuta una sola vez por libro. Whisper, un modelo de reconocimiento de habla, transcribe el audio y registra el segundo en que empieza y termina cada frase. Luego, las frases se agrupan en fragmentos de al menos 20 segundos, y un modelo de lenguaje, Claude Opus 5.5, asigna a cada fragmento dos valores del modelo circumplejo del afecto: la valencia, que indica qué tan agradable es la escena, y la activación, que indica qué tan intensa es. La segunda etapa es la reproducción: durante la escucha, un reproductor web traduce esos valores a color en tiempo real, unas 60 veces por segundo. El sistema no muestra imágenes de la historia, de acuerdo con el requisito de que el estímulo no sea figurativo.");

// ---------- 8. De la emoción al color ----------
s = pres.addSlide({ masterName: "CLARO" });
s.addText("Cada emoción tiene su color", { placeholder: "title" });
const barra = (y, titulo, sub, colores, izq, der) => {
  caja(s, titulo, { x: M, y, w: 5.6, h: 0.45, fontSize: 20, bold: true });
  caja(s, sub, { x: M, y: y + 0.45, w: 5.6, h: 0.4, fontSize: 15, color: C.accent3 });
  colores.forEach((c, i) => s.addShape(pres.shapes.RECTANGLE, { x: M + i * 1.12, y: y + 0.95, w: 1.12, h: 0.55, fill: { color: c }, line: { color: c }, objectName: `${titulo} ${i + 1}` }));
  caja(s, izq, { x: M, y: y + 1.55, w: 2.5, h: 0.3, fontSize: 12, color: C.accent3 });
  caja(s, der, { x: M + 3.1, y: y + 1.55, w: 2.5, h: 0.3, fontSize: 12, color: C.accent3, align: "right" });
};
barra(1.6, "Qué tan agradable", "cambia el tono: de ámbar a rojo", [1, 0.5, 0, -0.5, -1].map((v) => colorMinimo(v, 0.5)), "agradable", "desagradable");
barra(3.85, "Qué tan intenso", "cambia la intensidad y el brillo", [0, 0.25, 0.5, 0.75, 1].map((a) => colorMinimo(-0.5, a)), "calma", "intenso");
const ejemplos = [["Charla en el monte", 0.45, 0.15], ["Muerte de Joaquina", -0.6, 0.35], ["1.ª aparición", -0.85, 0.85], ["2.º encuentro", -0.95, 0.95]];
const fmt = (x) => x.toFixed(2).replace(".", ",").replace("-", "−");
const filas = [[
  { text: "Escena del cuento", options: { bold: true, color: C.background1, fill: { color: C.text2 } } },
  { text: "Agradable", options: { bold: true, color: C.background1, fill: { color: C.text2 }, align: "center" } },
  { text: "Intenso", options: { bold: true, color: C.background1, fill: { color: C.text2 }, align: "center" } },
  { text: "Color", options: { bold: true, color: C.background1, fill: { color: C.text2 }, align: "center" } },
]].concat(ejemplos.map(([e, v, a]) => [e, { text: fmt(v), options: { align: "center" } }, { text: fmt(a), options: { align: "center" } }, { text: "", options: { fill: { color: colorMinimo(v, a) } } }]));
s.addTable(filas, { x: 6.9, y: 1.65, w: 5.83, colW: [2.5, 1.15, 1.08, 1.1], rowH: 0.62, fontSize: 15, color: C.text1, border: { type: "solid", pt: 1, color: HEX.lt2 }, objectName: "Ejemplos de anotación" });
caja(s, "Ejemplos reales de La mujer alta (Cuadro I del paper). Agradable va de −1 a 1; intenso, de 0 a 1.", { x: 6.9, y: 4.95, w: 5.83, h: 0.7, fontSize: 13, italic: true, color: C.accent3 });
caja(s, "La intensidad mueve la saturación y el brillo porque son lo que más cambia la emoción de un color; el tono pesa poco [14].", { x: M, y: 6.0, w: W - 2 * M, h: 0.6, fontSize: 14, color: C.accent3 });
s.addNotes("(1 min) Para pasar de la emoción al color, el sistema usa los dos valores de cada fragmento. La valencia, que indica qué tan agradable es la escena, controla el matiz: las escenas agradables se ven en tonos ámbar y las desagradables, en rojo. Es la barra de arriba. La activación, que indica qué tan intensa es la escena, controla la saturación y el brillo: cuanto más intensa, más vivo y luminoso es el color. Es la barra de abajo. Se eligió así porque, según Wilms y Oberfeld, la saturación y el brillo son lo que más influye en la intensidad emocional que transmite un color, mientras que el matiz influye poco. En la tabla se ven ejemplos reales del cuento: la charla inicial en el monte da un ámbar suave, y los encuentros con la mujer alta, el rojo más intenso de la obra.");

// ---------- 9. La mujer alta ----------
s = pres.addSlide({ masterName: "CLARO" });
s.addText("Cada momento del cuento tiene su clima", { placeholder: "title" });
s.addImage({ path: img("paper/figuras/anotacion.png"), x: M, y: 1.5, w: 7.6, h: 5.16, objectName: "Figura 1: valencia y activación" });
[["36 min", "de audio de LibriVox, un solo narrador"], ["612", "frases transcritas"], ["100", "fragmentos con su tono"]].forEach(([n, l], i) => {
  const y = 1.6 + i * 1.35;
  caja(s, n, { x: 8.75, y, w: 4.0, h: 0.75, fontSize: 38, bold: true, color: C.accent2 });
  caja(s, l, { x: 8.75, y: y + 0.75, w: 4.0, h: 0.45, fontSize: 15, color: C.accent3 });
});
caja(s, "Los picos de intensidad coinciden con los encuentros con la mujer alta.", { x: 8.75, y: 5.75, w: 4.0, h: 0.8, fontSize: 16, bold: true, color: C.accent2 });
caja(s, "Fig. 1 del paper", { x: M, y: 6.75, w: 7.6, h: 0.3, fontSize: 11, italic: true, color: C.accent6 });
s.addNotes("(1 min) La prueba de concepto se aplicó a La mujer alta, un cuento de terror de Pedro Antonio de Alarcón, en una grabación de LibriVox de 36 minutos. El sistema lo transcribió, lo dividió en 100 fragmentos y le asignó a cada uno su valencia y su activación. El gráfico muestra el cuento completo en el tiempo: arriba, la valencia, y abajo, la activación. Se ve que el relato empieza en un tono agradable y calmo, con la conversación entre amigos, y que luego la valencia baja y se mantiene negativa. Los picos de activación coinciden con los momentos clave: las dos apariciones de la mujer alta y la escena del cementerio. Es decir, la anotación sigue el arco emocional del relato.");

// ---------- 10. Demo ----------
s = pres.addSlide({ masterName: "OSCURO" });
s.addText("Demo", { placeholder: "title" });
s.addImage({ path: img("docs/capturas/demo_llamativo_terror.png"), x: 2.4, y: 1.55, w: 8.53, h: 4.8, objectName: "Sistema funcionando" });
caja(s, "La mujer alta, de Pedro Antonio de Alarcón · 36 minutos · LibriVox", { x: 2.4, y: 6.5, w: 8.53, h: 0.4, fontSize: 14, color: C.accent6, align: "center" });
s.addNotes("(1 min 30 s) A continuación se muestra el sistema en funcionamiento con La mujer alta, en el perfil llamativo y en modo demostración, que agrega una etiqueta con el clima de cada momento. [Presionar Comenzar y saltar a 13:34.] En este punto aparece por primera vez la mujer alta: la luz pasa a rojo y la etiqueta indica tensión. [Saltar a 0:50.] Este es el comienzo del relato, la conversación entre amigos: la luz es ámbar y la etiqueta indica calma. [Si hay tiempo, recargar, elegir el perfil mínimo y repetir el salto.] Este es el perfil que se propone para el uso real: los mismos cambios, pero más lentos y con colores más moderados. [Si algo falla, continuar con esta captura.]");

// ---------- 11. Resultados ----------
s = pres.addSlide({ masterName: "CLARO" });
s.addText("Funciona: sincronizado y fluido durante los 36 minutos", { placeholder: "title", fontSize: 30 });
[["11,8 ms", "demora promedio entre el cambio de escena y el cambio de color"], ["20,2 ms", "demora máxima, en los 100 cambios"], ["60 fps", "estables durante todo el cuento"], ["Sin pausas", "el bloqueo de pausa del modo experimento funcionó"]].forEach(([n, l], i) => {
  const x = M + (i % 2) * 2.95, y = 1.6 + Math.floor(i / 2) * 1.75;
  tarjeta(s, x, y, 2.75, 1.55, n);
  caja(s, n, { x: x + 0.2, y: y + 0.15, w: 2.35, h: 0.7, fontSize: 30, bold: true, color: C.accent2 });
  caja(s, l, { x: x + 0.2, y: y + 0.85, w: 2.35, h: 0.65, fontSize: 13, color: C.accent3 });
});
caja(s, "Imperceptible: cada transición dura varios segundos.", { x: M, y: 5.2, w: 5.7, h: 0.5, fontSize: 16, bold: true });
caja(s, "Medido reproduciendo el cuento completo con el perfil mínimo, en un navegador sin pantalla física.", { x: M, y: 5.7, w: 5.7, h: 0.8, fontSize: 13, italic: true, color: C.accent3 });
s.addImage({ path: img("paper/figuras/verificacion.png"), x: 6.85, y: 1.55, w: 5.88, h: 4.03, objectName: "Figura 3: verificación técnica" });
caja(s, "Fig. 3 del paper: demora de cada cambio y cuadros por segundo", { x: 6.85, y: 5.7, w: 5.88, h: 0.4, fontSize: 12, italic: true, color: C.accent6 });
s.addNotes("(1 min) La verificación técnica consistió en reproducir el cuento completo con el perfil mínimo y registrar dos aspectos. El primero es la sincronización: en los 100 cambios de fragmento, el color cambió en promedio 11,8 milisegundos después del inicio de cada escena, y como máximo 20,2. Es una demora imperceptible, sobre todo porque cada transición dura varios segundos. El segundo es la fluidez: la animación se mantuvo en 60 cuadros por segundo durante los 36 minutos, sin degradarse con el tiempo. Como la medición se realizó en un navegador sin pantalla física, debe repetirse en el equipo del experimento.");

// ---------- 12. Cómo se evaluaría ----------
s = pres.addSlide({ masterName: "CLARO" });
s.addText("¿Suma o distrae? Cómo se evaluaría", { placeholder: "title" });
const grupos = [["Sin efecto", "pantalla fija con la portada", null], ["Efecto suave", "el que propongo", "minimo"], ["Efecto intenso", "para comparar", "llamativo"]];
grupos.forEach(([t, d, f], i) => {
  const x = M + i * 4.15;
  if (f) s.addImage({ path: img(`docs/capturas_estimulo/${f}_terror.png`), x, y: 1.55, w: 3.85, h: 2.17, objectName: t });
  else tarjeta(s, x, 1.55, 3.85, 2.17, t, "5A5A5A");
  caja(s, [{ text: t, options: { bold: true, breakLine: true } }, { text: d, options: { fontSize: 14, color: C.accent3 } }], { x, y: 3.8, w: 3.85, h: 0.8, fontSize: 18 });
});
caja(s, "Tres grupos: cada persona escucha el cuento completo en una sola condición. Se mide:", { x: M, y: 4.75, w: W - 2 * M, h: 0.4, fontSize: 16 });
[["cerebro", "Comprensión", "test de opción múltiple"], ["lector", "Inmersión", "escala de transporte narrativo [11]"], ["ojo", "Cansancio visual", "cuestionario antes y después [17]"]].forEach(([ic, t, d], i) => {
  const x = M + i * 4.15;
  circuloIcono(s, x, 5.3, 0.65, C.accent3, ic, t);
  caja(s, [{ text: t, options: { bold: true, breakLine: true } }, { text: d, options: { fontSize: 13, color: C.accent3 } }], { x: x + 0.85, y: 5.3, w: 3.2, h: 0.8, fontSize: 17 });
});
caja(s, "Se espera que el efecto suave no empeore la comprensión ni canse más la vista, y que el intenso sí. Experimento propuesto, todavía no realizado.",
  { x: M, y: 6.35, w: W - 2 * M, h: 0.5, fontSize: 13, italic: true, color: C.accent3 });
s.addNotes("(1 min) Para responder si la ambientación suma o distrae, se propone un experimento entre sujetos con tres condiciones: un grupo de control, que escucha con la portada fija; un grupo con el perfil mínimo, que es el que se propone, y un grupo con el perfil llamativo, que sirve como condición de contraste. Cada participante escucha el cuento completo en una sola condición, y se miden tres variables: la comprensión, con un test de opción múltiple; la inmersión, con la escala breve de transporte narrativo, y la fatiga visual, con un cuestionario antes y después de la sesión. Se espera que el perfil mínimo no empeore la comprensión ni aumente la fatiga, y que el llamativo sí lo haga. El experimento queda propuesto y todavía no se realizó.");

// ---------- 13. Conclusión ----------
s = pres.addSlide({ masterName: "OSCURO" });
s.addText("Conclusión: el sistema funciona", { placeholder: "title" });
[["paleta", "Reglas de diseño", "para acompañar la escucha sin competir con ella"], ["libro", "Un sistema reutilizable", "que se puede aplicar a cualquier audiolibro"], ["lector", "Un experimento listo", "con sus grupos, sus medidas y su análisis"]].forEach(([ic, t, d], i) => {
  const x = M + i * 4.15;
  tarjeta(s, x, 1.75, 3.85, 2.75, t, "221E2B");
  circuloIcono(s, x + 0.3, 2.0, 0.8, i === 1 ? C.accent2 : C.accent1, ic, t);
  caja(s, [{ text: t, options: { bold: true, fontSize: 20, breakLine: true } }, { text: d, options: { fontSize: 15, color: C.accent6 } }], { x: x + 0.3, y: 3.0, w: 3.3, h: 1.4, color: C.background1, paraSpaceAfter: 6 });
});
caja(s, "Lo que falta", { x: M, y: 4.85, w: 6, h: 0.45, fontSize: 18, bold: true, color: C.accent1 });
caja(s, [
  { text: "Comprobar con lectores que el tono que asigna el modelo es el que perciben las personas", options: { bullet: true, breakLine: true } },
  { text: "Probar con otras obras, otros narradores y en el equipo real del experimento", options: { bullet: true } },
], { x: M, y: 5.35, w: W - 2 * M, h: 1.2, fontSize: 16, color: C.background1, paraSpaceAfter: 6 });
s.addNotes("(1 min) En conclusión, la prueba de concepto cumplió su objetivo técnico: a partir del audio de un cuento completo, el sistema identificó qué se narra en cada momento y con qué tono, y generó una ambientación sincronizada y fluida durante toda la sesión. El trabajo deja tres aportes: un conjunto de reglas de diseño para acompañar la escucha sin competir con ella, un sistema reutilizable que puede aplicarse a cualquier audiolibro y un diseño experimental listo para llevarse a cabo. Queda pendiente validar con lectores que el tono asignado por el modelo coincide con el que perciben las personas, y repetir la prueba con otras obras, otros narradores y en el equipo real del experimento.");

// ---------- 14. A futuro ----------
s = pres.addSlide({ masterName: "CLARO" });
s.addText("A futuro: una app de audiolibros con ambientación", { placeholder: "title" });
s.addImage({ path: img("presentacion/maqueta_tv.png"), x: M, y: 1.45, w: 8.5, h: 5.22, objectName: "Maqueta: TV y celular" });
[["Del celular a la TV", "Se elige el audiolibro en el celular y la ambientación se ve en la TV."], ["Catálogo ya analizado", "El análisis se hace una sola vez por libro; la app solo reproduce."], ["Integrable en apps existentes", "Por ejemplo, en plataformas de audiolibros como Spotify."]].forEach(([t, d], i) => {
  const y = 1.75 + i * 1.6;
  s.addShape(pres.shapes.OVAL, { x: 9.35, y: y + 0.05, w: 0.42, h: 0.42, fill: { color: i === 0 ? C.accent2 : C.accent1 }, line: { color: i === 0 ? C.accent2 : C.accent1 }, objectName: `Futuro ${i + 1}` });
  caja(s, [{ text: t, options: { bold: true, fontSize: 17, breakLine: true } }, { text: d, options: { fontSize: 14, color: C.accent3 } }], { x: 9.95, y, w: 2.8, h: 1.45, paraSpaceAfter: 4 });
});
caja(s, "Maqueta ilustrativa, no implementada.", { x: M, y: 6.8, w: 8.5, h: 0.35, fontSize: 11, italic: true, color: C.accent6 });
s.addNotes("(45 s) Como trabajo futuro, el sistema podría integrarse en una aplicación de audiolibros: el usuario elige el libro desde el celular y la ambientación se muestra en el televisor. Como el análisis se realiza una sola vez por obra, la aplicación podría ofrecer un catálogo ya procesado e integrarse en plataformas de audiolibros existentes. La imagen es una maqueta ilustrativa y no está implementada.");

// ---------- 15. Gracias ----------
s = pres.addSlide({ masterName: "PORTADA" });
s.addText("¡Gracias!", { placeholder: "title" });
caja(s, "¿Preguntas?", { x: M, y: 3.2, w: 6, h: 0.8, fontSize: 28, color: C.accent1 });
caja(s, "Bernardita Robles · Escuchar y ver", { x: M, y: 4.2, w: 6, h: 0.5, fontSize: 16, color: C.accent6 });
s.addImage({ path: img("docs/capturas_estimulo/minimo_calma.png"), x: 7.6, y: 2.0, w: 5.1, h: 2.87, objectName: "Calma" });
s.addNotes("Muchas gracias. Quedo a disposición para responder sus preguntas.");

(async () => {
  await pres.writeFile({ fileName: SALIDA });
  if (process.env.APLICAR_TEMA) {
    const { applyTheme } = require(process.env.APLICAR_TEMA);
    await applyTheme(SALIDA, THEME);
  }
  console.log("Escrito", SALIDA);
})();
