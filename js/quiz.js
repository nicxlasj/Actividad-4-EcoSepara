// Preguntas y lógica de la autoevaluación de EcoSepara Bogotá.

const preguntasQuiz = [
  {
    pregunta: "¿Dónde va una botella de plástico vacía y limpia?",
    opciones: [
      { texto: "Bolsa blanca", correcta: true },
      { texto: "Bolsa verde", correcta: false },
      { texto: "Bolsa negra", correcta: false }
    ],
    explicacion: "Los envases limpios y secos son aprovechables, por eso van en la bolsa blanca."
  },
  {
    pregunta: "¿Qué bolsa corresponde a las cáscaras de banano?",
    opciones: [
      { texto: "Bolsa negra", correcta: false },
      { texto: "Bolsa verde", correcta: true },
      { texto: "Bolsa blanca", correcta: false }
    ],
    explicacion: "Las cáscaras de frutas son residuos orgánicos aprovechables: van en la bolsa verde."
  },
  {
    pregunta: "¿Dónde se deposita el papel higiénico usado?",
    opciones: [
      { texto: "Bolsa blanca", correcta: false },
      { texto: "Bolsa verde", correcta: false },
      { texto: "Bolsa negra", correcta: true }
    ],
    explicacion: "El papel higiénico usado no es aprovechable; su destino es la bolsa negra."
  },
  {
    pregunta: "Una caja de cartón limpia y seca va en la…",
    opciones: [
      { texto: "Bolsa blanca", correcta: true },
      { texto: "Bolsa negra", correcta: false },
      { texto: "Bolsa verde", correcta: false }
    ],
    explicacion: "El cartón limpio y seco es un material aprovechable de la bolsa blanca."
  },
  {
    pregunta: "¿Cómo se separan las servilletas sucias o grasosas?",
    opciones: [
      { texto: "Bolsa verde", correcta: false },
      { texto: "Bolsa negra", correcta: true },
      { texto: "Bolsa blanca", correcta: false }
    ],
    explicacion: "Al estar sucias o grasosas, no se pueden aprovechar: van en la bolsa negra."
  },
  {
    pregunta: "¿Dónde van los restos de comida cocinada?",
    opciones: [
      { texto: "Bolsa blanca", correcta: false },
      { texto: "Bolsa negra", correcta: false },
      { texto: "Bolsa verde", correcta: true }
    ],
    explicacion: "Los restos de comida son materia orgánica aprovechable, propia de la bolsa verde."
  },
  {
    pregunta: "¿Qué bolsa usa una lata de refresco enjuagada?",
    opciones: [
      { texto: "Bolsa negra", correcta: false },
      { texto: "Bolsa blanca", correcta: true },
      { texto: "Bolsa verde", correcta: false }
    ],
    explicacion: "El metal limpio es aprovechable, así que la lata va en la bolsa blanca."
  },
  {
    pregunta: "¿Dónde va un pañal desechable usado?",
    opciones: [
      { texto: "Bolsa negra", correcta: true },
      { texto: "Bolsa verde", correcta: false },
      { texto: "Bolsa blanca", correcta: false }
    ],
    explicacion: "Los pañales usados son residuos no aprovechables: van en la bolsa negra."
  },
  {
    pregunta: "Un frasco de vidrio vacío, enjuagado y seco debe ir en la…",
    opciones: [
      { texto: "Bolsa blanca", correcta: true },
      { texto: "Bolsa negra", correcta: false },
      { texto: "Bolsa verde", correcta: false }
    ],
    explicacion: "El vidrio limpio y seco es un material aprovechable: va en la bolsa blanca."
  },
  {
    pregunta: "¿Qué bolsa corresponde a una caja de pizza con grasa?",
    opciones: [
      { texto: "Bolsa blanca", correcta: false },
      { texto: "Bolsa verde", correcta: false },
      { texto: "Bolsa negra", correcta: true }
    ],
    // VERIFICAR: si la caja tiene partes limpias, algunas guías locales recomiendan separar la parte limpia para la bolsa blanca y desechar la grasosa en la negra.
    explicacion: "Cuando el cartón está manchado con grasa o comida pierde su aprovechamiento; en ese caso va en la bolsa negra."
  },
  {
    pregunta: "Las hojas secas y los recortes de jardín van en la…",
    opciones: [
      { texto: "Bolsa verde", correcta: true },
      { texto: "Bolsa negra", correcta: false },
      { texto: "Bolsa blanca", correcta: false }
    ],
    explicacion: "Los residuos de jardín son orgánicos aprovechables y se depositan en la bolsa verde."
  },
  {
    pregunta: "Un envase de plástico con restos de comida que no se pueden limpiar debe ir en la…",
    opciones: [
      { texto: "Bolsa blanca", correcta: false },
      { texto: "Bolsa negra", correcta: true },
      { texto: "Bolsa verde", correcta: false }
    ],
    explicacion: "Los aprovechables deben estar limpios y secos. Si el envase no se puede limpiar, debe disponerse en la bolsa negra."
  }
];

const estado = {
  indice: 0,
  aciertos: 0
};

const elementos = {
  titulo: document.querySelector("#tituloPregunta"),
  opciones: document.querySelector("#opciones"),
  grupo: document.querySelector("#grupoOpciones"),
  progresoTexto: document.querySelector("#progresoTexto"),
  puntajeTexto: document.querySelector("#puntajeTexto"),
  barraProgreso: document.querySelector("#barraProgreso"),
  feedback: document.querySelector("#feedback"),
  botonComprobar: document.querySelector("#botonComprobar"),
  botonSiguiente: document.querySelector("#botonSiguiente"),
  areaQuiz: document.querySelector("#areaQuiz"),
  resultadoFinal: document.querySelector("#resultadoFinal"),
  textoPuntaje: document.querySelector("#textoPuntaje"),
  mensajeFinal: document.querySelector("#mensajeFinal"),
  botonReiniciar: document.querySelector("#botonReiniciar")
};

function mostrarPregunta() {
  const actual = preguntasQuiz[estado.indice];
  const total = preguntasQuiz.length;
  const porcentaje = ((estado.indice + 1) / total) * 100;

  elementos.progresoTexto.textContent = `Pregunta ${estado.indice + 1} de ${total}`;
  elementos.puntajeTexto.textContent = `Aciertos: ${estado.aciertos}`;
  elementos.barraProgreso.style.width = `${porcentaje}%`;
  elementos.barraProgreso.setAttribute("aria-valuenow", porcentaje.toFixed(1));
  elementos.titulo.textContent = actual.pregunta;

  elementos.opciones.replaceChildren();
  actual.opciones.forEach(function (opcion, numero) {
    const etiqueta = document.createElement("label");
    etiqueta.className = "opcion-quiz";

    const entrada = document.createElement("input");
    entrada.type = "radio";
    entrada.name = "respuesta";
    entrada.id = `opcion-${estado.indice}-${numero}`;
    entrada.value = String(numero);

    const texto = document.createElement("span");
    texto.textContent = opcion.texto;

    etiqueta.append(entrada, texto);
    elementos.opciones.append(etiqueta);
  });

  elementos.grupo.disabled = false;
  elementos.feedback.hidden = true;
  elementos.botonComprobar.hidden = false;
  elementos.botonComprobar.disabled = true;
  elementos.botonSiguiente.hidden = true;
}

function comprobarRespuesta() {
  const seleccionada = elementos.opciones.querySelector('input[name="respuesta"]:checked');
  if (!seleccionada) {
    return;
  }

  const actual = preguntasQuiz[estado.indice];
  const esCorrecta = actual.opciones[Number(seleccionada.value)].correcta;

  if (esCorrecta) {
    estado.aciertos += 1;
  }

  elementos.grupo.disabled = true;
  elementos.feedback.className = `feedback-quiz mt-3 ${esCorrecta ? "feedback-correcto" : "feedback-incorrecto"}`;

  const titulo = document.createElement("p");
  titulo.className = "fw-bold mb-1";
  titulo.textContent = esCorrecta ? "Correcto." : "Todavía no.";

  const explicacion = document.createElement("p");
  explicacion.className = "mb-0";
  explicacion.textContent = actual.explicacion;

  elementos.feedback.replaceChildren(titulo, explicacion);
  elementos.feedback.hidden = false;
  elementos.puntajeTexto.textContent = `Aciertos: ${estado.aciertos}`;

  elementos.botonComprobar.hidden = true;
  elementos.botonSiguiente.hidden = false;
  elementos.botonSiguiente.textContent = estado.indice === preguntasQuiz.length - 1
    ? "Ver resultado"
    : "Siguiente pregunta";
}

function mensajeSegunPuntaje(aciertos, total) {
  if (aciertos === total) {
    return "Excelente: identificaste correctamente las tres bolsas en todas las preguntas.";
  }
  if (aciertos >= total - 2) {
    return "Muy bien: conoces el código de colores. Repasa los detalles de la guía para afianzarlo.";
  }
  if (aciertos >= Math.ceil(total / 2)) {
    return "Vas por buen camino. Revisa la guía y vuelve a intentar los casos que te generaron duda.";
  }
  return "Conviene repasar la guía de las tres bolsas y volver a intentarlo. La práctica ayuda mucho.";
}

function avanzar() {
  if (estado.indice < preguntasQuiz.length - 1) {
    estado.indice += 1;
    mostrarPregunta();
    return;
  }

  elementos.areaQuiz.hidden = true;
  elementos.resultadoFinal.hidden = false;
  elementos.textoPuntaje.textContent = `Obtuviste ${estado.aciertos} de ${preguntasQuiz.length} respuestas correctas.`;
  elementos.mensajeFinal.textContent = mensajeSegunPuntaje(estado.aciertos, preguntasQuiz.length);
  elementos.botonReiniciar.focus();
}

function reiniciar() {
  estado.indice = 0;
  estado.aciertos = 0;
  elementos.resultadoFinal.hidden = true;
  elementos.areaQuiz.hidden = false;
  mostrarPregunta();
  elementos.titulo.focus();
}

elementos.opciones.addEventListener("change", function () {
  elementos.botonComprobar.disabled = false;
});

elementos.botonComprobar.addEventListener("click", comprobarRespuesta);
elementos.botonSiguiente.addEventListener("click", avanzar);
elementos.botonReiniciar.addEventListener("click", reiniciar);

mostrarPregunta();
