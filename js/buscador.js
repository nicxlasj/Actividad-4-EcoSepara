// Datos y lógica del buscador de residuos de EcoSepara Bogotá.

const residuos = [
  { nombre: "Botella de agua de plástico", bolsa: "blanca" },
  { nombre: "Envase de shampoo vacío", bolsa: "blanca" },
  { nombre: "Vaso de yogurt", bolsa: "blanca" },
  { nombre: "Bolsa de plástico limpia", bolsa: "blanca" },
  { nombre: "Periódico", bolsa: "blanca" },
  { nombre: "Revista", bolsa: "blanca" },
  { nombre: "Caja de cartón", bolsa: "blanca" },
  { nombre: "Hoja de papel blanca", bolsa: "blanca" },
  { nombre: "Sobre de papel", bolsa: "blanca" },
  { nombre: "Lata de refresco", bolsa: "blanca" },
  { nombre: "Lata de atún", bolsa: "blanca" },
  { nombre: "Botella de vidrio", bolsa: "blanca" },
  { nombre: "Frasco de vidrio de salsa", bolsa: "blanca" },
  { nombre: "Tapa plástica de botella", bolsa: "blanca" },
  { nombre: "Papel de empaque limpio", bolsa: "blanca" },
  { nombre: "Envase metálico de aceite", bolsa: "blanca" },

  { nombre: "Cáscara de banano", bolsa: "verde" },
  { nombre: "Cáscara de naranja", bolsa: "verde" },
  { nombre: "Restos de comida cocinada", bolsa: "verde" },
  { nombre: "Hojas secas del jardín", bolsa: "verde" },
  { nombre: "Recortes de césped", bolsa: "verde" },
  { nombre: "Cáscara de huevo", bolsa: "verde" },
  { nombre: "Restos de café molido", bolsa: "verde" },
  { nombre: "Tallos de verduras", bolsa: "verde" },
  { nombre: "Fruta vencida", bolsa: "verde" },
  { nombre: "Pan duro", bolsa: "verde" },
  { nombre: "Flores marchitas", bolsa: "verde" },
  { nombre: "Sobras de ensalada", bolsa: "verde" },

  { nombre: "Papel higiénico usado", bolsa: "negra" },
  { nombre: "Pañal desechable usado", bolsa: "negra" },
  { nombre: "Servilleta sucia o grasosa", bolsa: "negra" },
  { nombre: "Toalla húmeda usada", bolsa: "negra" },
  { nombre: "Colilla de cigarrillo", bolsa: "negra" },
  { nombre: "Papel de cocina con grasa", bolsa: "negra" },
  { nombre: "Esponja de cocina gastada", bolsa: "negra" },
  { nombre: "Bolsa de plástico sucia", bolsa: "negra" },
  { nombre: "Plato desechable usado", bolsa: "negra" },
  { nombre: "Hisopo de algodón usado", bolsa: "negra" }
];

// Texto y clases: el nombre de la bolsa siempre acompaña al color.
const datosBolsa = {
  blanca: { nombre: "Bolsa blanca", etiqueta: "etiqueta-blanca", resultado: "resultado-blanca", punto: "" },
  verde: { nombre: "Bolsa verde", etiqueta: "etiqueta-verde", resultado: "resultado-verde", punto: "punto-verde" },
  negra: { nombre: "Bolsa negra", etiqueta: "etiqueta-negra", resultado: "resultado-negra", punto: "punto-negra" }
};

const campoBusqueda = document.querySelector("#busqueda");
const contenedorResultados = document.querySelector("#resultados");
const mensajeContador = document.querySelector("#contador");
const mensajeSinResultados = document.querySelector("#sinResultados");
const botonesFiltro = document.querySelectorAll(".btn-filtro");

let filtroActivo = "todas";

// Quita tildes y convierte a minúsculas para buscar sin depender de la escritura.
function normalizar(texto) {
  return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function crearResultado(residuo) {
  const bolsa = datosBolsa[residuo.bolsa];
  const columna = document.createElement("div");
  columna.className = "col";

  const articulo = document.createElement("article");
  articulo.className = `resultado-eco ${bolsa.resultado}`;

  const nombre = document.createElement("p");
  nombre.className = "fw-semibold mb-2";
  nombre.textContent = residuo.nombre;

  const etiqueta = document.createElement("span");
  etiqueta.className = `etiqueta-bolsa ${bolsa.etiqueta}`;

  const punto = document.createElement("span");
  punto.className = `punto-bolsa ${bolsa.punto}`;
  punto.setAttribute("aria-hidden", "true");

  etiqueta.append(punto, document.createTextNode(bolsa.nombre));
  articulo.append(nombre, etiqueta);
  columna.append(articulo);
  return columna;
}

function mostrarResultados() {
  const termino = normalizar(campoBusqueda.value.trim());
  const coincidencias = residuos.filter(function (residuo) {
    const coincideTexto = normalizar(residuo.nombre).includes(termino);
    const coincideBolsa = filtroActivo === "todas" || residuo.bolsa === filtroActivo;
    return coincideTexto && coincideBolsa;
  });

  contenedorResultados.replaceChildren();

  const total = coincidencias.length;
  mensajeContador.textContent = `Mostrando ${total} ${total === 1 ? "residuo" : "residuos"}.`;

  mensajeSinResultados.hidden = total > 0;

  coincidencias.forEach(function (residuo) {
    contenedorResultados.append(crearResultado(residuo));
  });
}

function activarFiltro(boton) {
  filtroActivo = boton.dataset.filtro;
  botonesFiltro.forEach(function (item) {
    const esActivo = item === boton;
    item.classList.toggle("active", esActivo);
    item.setAttribute("aria-pressed", String(esActivo));
  });
  mostrarResultados();
}

botonesFiltro.forEach(function (boton) {
  boton.addEventListener("click", function () {
    activarFiltro(boton);
  });
});

campoBusqueda.addEventListener("input", mostrarResultados);
mostrarResultados();
