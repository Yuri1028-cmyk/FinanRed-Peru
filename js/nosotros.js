/* NOSOTROS - FinanRed Perú
   Temas: arreglo bidimensional, DOM, propiedades de navegación
   (firstElementChild, nextElementSibling, parentNode, children), for y temporizador. */

// [fase, resumen, entregables...]
const FASES = [
  [
    "Inicio",
    "Se definió el problema, el público objetivo y el alcance del portal.",
    [
      "Acta de constitución",
      "Identificación de interesados",
      "Objetivo general",
    ],
  ],
  [
    "Planificación",
    "Se organizaron las tareas, los plazos y la estructura de páginas.",
    [
      "Mapa del sitio",
      "Cronograma por entregas",
      "Prototipos de baja fidelidad",
    ],
  ],
  [
    "Ejecución",
    "Se construyeron las 14 páginas con HTML, CSS y JavaScript.",
    [
      "Maquetación responsiva",
      "Formularios y tablas",
      "Simuladores interactivos",
    ],
  ],
  [
    "Supervisión y Control",
    "Se probó el sitio en distintos tamaños de pantalla y navegadores.",
    ["Pruebas de formularios", "Revisión de enlaces", "Corrección de errores"],
  ],
  [
    "Cierre",
    "Se entregó el código fuente, el informe y la exposición final.",
    ["Código fuente comprimido", "Informe del grupo", "Lecciones aprendidas"],
  ],
];

const contBotones = document.getElementById("fases");
const detalle = document.getElementById("detalleFase");

FASES.forEach(function (f, i) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "boton sec";
  b.textContent = i + 1 + ". " + f[0];
  b.addEventListener("click", function () {
    elegirFase(i, this);
  });
  contBotones.appendChild(b);
});

function elegirFase(i, boton) {
  // Quitar el estilo activo a todos los botones hermanos
  for (const hermano of boton.parentNode.children) {
    hermano.className = "boton sec";
  }
  boton.className = "boton";

  const fase = FASES[i];
  let lista = "";
  for (let k = 0; k < fase[2].length; k++) {
    lista += "<li>" + fase[2][k] + "</li>";
  }

  detalle.innerHTML =
    '<h3 class="fase-titulo">' +
    fase[0] +
    "</h3>" +
    '<p class="fase-descripcion">' +
    fase[1] +
    "</p>" +
    '<ul class="fase-lista">' +
    lista +
    "</ul>";
}

// Se muestra la primera fase usando firstElementChild
elegirFase(0, contBotones.firstElementChild);

// Contadores animados
document.querySelectorAll("[data-meta]").forEach(function (el) {
  const meta = Number(el.dataset.meta);
  let actual = 0;
  const paso = setInterval(function () {
    actual++;
    el.textContent = actual;
    if (actual >= meta) clearInterval(paso);
  }, 90);
});
// CUARTA ENTREGA - PROPIEDADES DE NAVEGACIÓN

function mostrarNavegacion() {
  document.getElementById("idiomaNavegador").textContent = navigator.language;

  document.getElementById("estadoConexion").textContent = navigator.onLine
    ? "Conectado"
    : "Sin conexión";

  document.getElementById("protocoloWeb").textContent =
    window.location.protocol === "https:"
      ? "HTTPS - Conexión cifrada"
      : window.location.protocol;
}

window.addEventListener("online", mostrarNavegacion);
window.addEventListener("offline", mostrarNavegacion);

mostrarNavegacion();
