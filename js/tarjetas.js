/* COMPARADOR DE TARJETAS - FinanRed Perú
   Temas: constantes, variables, arreglo bidimensional, operadores,
   switch-case, if-else, for / forEach y manipulación del DOM. */

// Arreglo bidimensional: [nombre, tipo, cuota anual, TEA, beneficio, detalle]
const TARJETAS = [
  [
    "Clásica Débito",
    "Débito",
    0,
    0,
    "Retiros sin comisión en cajeros propios",
    "Ideal para quienes empiezan a usar tarjeta. Se asocia a tu cuenta de ahorros.",
  ],
  [
    "Sueldo Plus",
    "Débito",
    0,
    0,
    "Descuentos en supermercados",
    "Para cuentas sueldo. Incluye seguro contra robo de efectivo.",
  ],
  [
    "Digital Prepago",
    "Prepago",
    15,
    0,
    "Compras seguras por internet",
    "Recargable desde la app. Controla el monto que gastas.",
  ],
  [
    "Joven Crédito",
    "Crédito",
    60,
    49.9,
    "Cuotas sin interés en comercios aliados",
    "Línea inicial baja para construir historial crediticio.",
  ],
  [
    "Oro Crédito",
    "Crédito",
    150,
    42.5,
    "2% de devolución en combustible",
    "Mayor línea de crédito y seguro de viaje.",
  ],
  [
    "Platino Viajero",
    "Crédito",
    320,
    38.9,
    "Millas por cada compra",
    "Acceso a salas VIP y seguro de asistencia en el extranjero.",
  ],
  [
    "Compras Sin Cuota",
    "Crédito",
    0,
    55.0,
    "Sin cuota anual el primer año",
    "Cuota anual exonerada con un mínimo de consumos al mes.",
  ],
  [
    "Empresarial",
    "Crédito",
    200,
    40.0,
    "Reporte mensual de gastos",
    "Pensada para pequeños negocios y gastos deducibles.",
  ],
];

const cuerpo = document.getElementById("cuerpoTabla");
const selTipo = document.getElementById("tipo");
const selOrden = document.getElementById("orden");
const inputBuscar = document.getElementById("buscar");
const chkGratis = document.getElementById("soloGratis");
const contador = document.getElementById("contador");

// Posiciones de las columnas dentro de cada fila
const NOMBRE = 0,
  TIPO = 1,
  CUOTA = 2,
  TEA = 3,
  BENEFICIO = 4,
  DETALLE = 5;

function clasePorTipo(tipo) {
  switch (tipo) {
    case "Crédito":
      return "azul";
    case "Débito":
      return "";
    case "Prepago":
      return "ambar";
    default:
      return "rojo";
  }
}

function dinero(valor) {
  return valor === 0 ? "Gratis" : "S/ " + valor.toFixed(2);
}

function filtrar() {
  const tipo = selTipo.value;
  const texto = inputBuscar.value.trim().toLowerCase();
  const resultado = [];

  for (let i = 0; i < TARJETAS.length; i++) {
    const fila = TARJETAS[i];
    const coincideTipo = tipo === "todas" || fila[TIPO] === tipo;
    const coincideTexto =
      fila[BENEFICIO].toLowerCase().includes(texto) ||
      fila[NOMBRE].toLowerCase().includes(texto);
    const coincideCuota = !chkGratis.checked || fila[CUOTA] === 0;

    if (coincideTipo && coincideTexto && coincideCuota) {
      resultado.push(fila);
    }
  }
  return resultado;
}

function ordenar(lista) {
  switch (selOrden.value) {
    case "cuota":
      lista.sort((a, b) => a[CUOTA] - b[CUOTA]);
      break;
    case "tasa":
      lista.sort((a, b) => a[TEA] - b[TEA]);
      break;
    default:
      lista.sort((a, b) => a[NOMBRE].localeCompare(b[NOMBRE], "es"));
  }
  return lista;
}

function mostrar() {
  const lista = ordenar(filtrar());
  cuerpo.innerHTML = "";

  if (lista.length === 0) {
    const fila = cuerpo.insertRow();
    const celda = fila.insertCell();
    celda.colSpan = 6;
    celda.textContent =
      "No hay tarjetas que coincidan con tu búsqueda. Prueba con otros filtros.";
    contador.textContent = "0 resultados";
    return;
  }

  lista.forEach(function (t) {
    const fila = cuerpo.insertRow();
    const celdaNombre = fila.insertCell();
    const nombreTarjeta = document.createElement("strong");
    nombreTarjeta.textContent = t[NOMBRE];
    celdaNombre.appendChild(nombreTarjeta);

    const celdaTipo = fila.insertCell();
    celdaTipo.innerHTML =
      '<span class="insignia ' +
      clasePorTipo(t[TIPO]) +
      '">' +
      t[TIPO] +
      "</span>";

    const celdaCuota = fila.insertCell();
    celdaCuota.className = "num";
    celdaCuota.textContent = dinero(t[CUOTA]);

    const celdaTea = fila.insertCell();
    celdaTea.className = "num";
    celdaTea.textContent = t[TEA] === 0 ? "—" : t[TEA].toFixed(1) + "%";

    fila.insertCell().textContent = t[BENEFICIO];

    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "boton mini";
    boton.textContent = "Ver más";
    boton.addEventListener("click", function () {
      verDetalle(t);
    });
    fila.insertCell().appendChild(boton);
  });

  contador.textContent =
    lista.length + (lista.length === 1 ? " resultado" : " resultados");
}

// Ventana flotante con el detalle de la tarjeta
function verDetalle(t) {
  const costoAnual = t[CUOTA];
  const costoMensual = costoAnual / 12;
  abrirModal(
    t[NOMBRE],
    "<p>" +
      t[DETALLE] +
      "</p>" +
      "<ul><li>Tipo: <strong>" +
      t[TIPO] +
      "</strong></li>" +
      "<li>Cuota anual: <strong>" +
      dinero(costoAnual) +
      "</strong> (≈ S/ " +
      costoMensual.toFixed(2) +
      " al mes)</li>" +
      "<li>TEA: <strong>" +
      (t[TEA] === 0 ? "No aplica" : t[TEA] + "%") +
      "</strong></li>" +
      "<li>Beneficio: " +
      t[BENEFICIO] +
      "</li></ul>" +
      '<a class="boton" href="contacto.html">Quiero más información</a>',
  );
}

// Estadísticas del encabezado (contadores)
let sinCuota = 0;
for (const fila of TARJETAS) {
  if (fila[CUOTA] === 0) sinCuota++;
}
document.getElementById("totalTarjetas").textContent = TARJETAS.length;
document.getElementById("totalSinCuota").textContent = sinCuota;

// Eventos
[selTipo, selOrden, inputBuscar, chkGratis].forEach(function (el) {
  el.addEventListener("input", mostrar);
});
document.getElementById("filtros").addEventListener("submit", function (e) {
  e.preventDefault();
});

mostrar();

/* CUARTA ENTREGA - PROGRAMACIÓN ORIENTADA A OBJETOS */

// Clase que representa una tarjeta financiera
class Tarjeta {
  constructor(id, nombre, tipo, cuota, tea, beneficio, detalle) {
    this.id = id;
    this.nombre = nombre;
    this.tipo = tipo;
    this.cuota = cuota;
    this.tea = tea;
    this.beneficio = beneficio;
    this.detalle = detalle;
  }

  calcularCostoMensual() {
    return this.cuota / 12;
  }

  esGratis() {
    return this.cuota === 0;
  }

  convertirArreglo() {
    return [
      this.nombre,
      this.tipo,
      this.cuota,
      this.tea,
      this.beneficio,
      this.detalle,
    ];
  }
}

// Clase encargada de administrar las tarjetas
class GestorTarjetas {
  constructor() {
    this.tarjetas = [];
  }

  insertar(tarjeta) {
    this.tarjetas.push(tarjeta);
  }

  buscar(texto) {
    texto = texto.toLowerCase();

    return this.tarjetas.filter(
      (t) =>
        t.nombre.toLowerCase().includes(texto) ||
        t.tipo.toLowerCase().includes(texto),
    );
  }

  obtener(id) {
    return this.tarjetas.find((t) => t.id === id);
  }

  editar(id, tarjeta) {
    const indice = this.tarjetas.findIndex((t) => t.id === id);

    if (indice !== -1) {
      this.tarjetas[indice] = tarjeta;
    }
  }

  eliminar(id) {
    const indice = this.tarjetas.findIndex((t) => t.id === id);

    if (indice !== -1) {
      this.tarjetas.splice(indice, 1);
    }
  }

  ordenar(lista, criterio) {
    switch (criterio) {
      case "cuota":
        return lista.sort((a, b) => a.cuota - b.cuota);

      case "tea":
        return lista.sort((a, b) => a.tea - b.tea);

      default:
        return lista.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
    }
  }

  contar() {
    return this.tarjetas.length;
  }

  contarGratis() {
    return this.tarjetas.filter((t) => t.esGratis()).length;
  }

  calcularPromedio() {
    let total = 0;

    for (const tarjeta of this.tarjetas) {
      total += tarjeta.cuota;
    }

    return this.contar() === 0 ? 0 : total / this.contar();
  }

  guardar() {
    localStorage.setItem("finanred_tarjetas", JSON.stringify(this.tarjetas));
  }

  cargar() {
    const datos = localStorage.getItem("finanred_tarjetas");

    if (datos !== null) {
      const registros = JSON.parse(datos);

      this.tarjetas = registros.map(
        (t) =>
          new Tarjeta(
            t.id,
            t.nombre,
            t.tipo,
            t.cuota,
            t.tea,
            t.beneficio,
            t.detalle,
          ),
      );
    } else {
      // Convertir el arreglo bidimensional en objetos
      TARJETAS.forEach((fila, indice) => {
        this.insertar(new Tarjeta(indice + 1, ...fila));
      });
    }
  }
}

// Creación del objeto administrador
const gestor = new GestorTarjetas();
gestor.cargar();

const g = (id) => document.getElementById(id);

// Evitar interpretar datos ingresados como código HTML
function escaparGestion(texto) {
  const elemento = document.createElement("span");
  elemento.textContent = texto;
  return elemento.innerHTML;
}

// Sincronizar la administración con el comparador original
function sincronizarComparador() {
  TARJETAS.length = 0;

  gestor.tarjetas.forEach((t) => {
    TARJETAS.push([
      escaparGestion(t.nombre),
      t.tipo,
      t.cuota,
      t.tea,
      escaparGestion(t.beneficio),
      escaparGestion(t.detalle),
    ]);
  });

  g("totalTarjetas").textContent = gestor.contar();
  g("totalSinCuota").textContent = gestor.contarGratis();

  mostrar();
}

// Mostrar los objetos en la tabla de administración
function mostrarGestion() {
  const texto = g("gestionBuscar").value.trim();
  const criterio = g("gestionOrden").value;

  const lista = gestor.ordenar(gestor.buscar(texto), criterio);

  const tabla = g("gestionTabla");
  tabla.innerHTML = "";

  if (lista.length === 0) {
    const celda = tabla.insertRow().insertCell();
    celda.colSpan = 6;
    celda.textContent = "No se encontraron tarjetas.";
  }

  lista.forEach((t) => {
    const fila = tabla.insertRow();

    const valores = [
      t.nombre,
      t.tipo,
      "S/ " + t.cuota.toFixed(2),
      t.tea.toFixed(2) + "%",
      "S/ " + t.calcularCostoMensual().toFixed(2),
    ];

    valores.forEach((valor) => {
      fila.insertCell().textContent = valor;
    });

    const acciones = fila.insertCell();

    const editar = document.createElement("button");
    editar.type = "button";
    editar.className = "boton mini gestion-editar";
    editar.textContent = "Editar";

    editar.addEventListener("click", () => {
      prepararEdicion(t.id);
    });

    const eliminar = document.createElement("button");
    eliminar.type = "button";
    eliminar.className = "boton mini gestion-eliminar";
    eliminar.textContent = "Eliminar";

    eliminar.addEventListener("click", () => {
      eliminarGestion(t.id);
    });

    acciones.appendChild(editar);
    acciones.appendChild(eliminar);
  });

  // Contadores y cálculos
  g("gestionTotal").textContent = gestor.contar();
  g("gestionGratis").textContent = gestor.contarGratis();

  g("gestionPromedio").textContent =
    "S/ " + gestor.calcularPromedio().toFixed(2);
}

// Actualizar y guardar los cambios
function actualizarGestion() {
  gestor.guardar();
  mostrarGestion();
  sincronizarComparador();
}

// Insertar o editar una tarjeta
g("formGestion").addEventListener("submit", function (e) {
  e.preventDefault();

  const id = g("gestionId").value;
  const nombre = g("gestionNombre").value.trim();
  const tipo = g("gestionTipo").value;
  const cuota = Number(g("gestionCuota").value);
  const tea = Number(g("gestionTea").value);
  const beneficio = g("gestionBeneficio").value.trim();
  const detalle = g("gestionDetalle").value.trim();

  if (
    !nombre ||
    !beneficio ||
    !detalle ||
    !Number.isFinite(cuota) ||
    !Number.isFinite(tea) ||
    cuota < 0 ||
    tea < 0
  ) {
    alert("Completa correctamente todos los campos.");
    return;
  }

  const tarjeta = new Tarjeta(
    id ? Number(id) : Date.now(),
    nombre,
    tipo,
    cuota,
    tea,
    beneficio,
    detalle,
  );

  if (id) {
    gestor.editar(Number(id), tarjeta);
    g("gestionMensaje").textContent = "Tarjeta actualizada correctamente.";
  } else {
    gestor.insertar(tarjeta);
    g("gestionMensaje").textContent = "Tarjeta registrada correctamente.";
  }

  actualizarGestion();
  this.reset();
});

// Cargar los datos para editar
function prepararEdicion(id) {
  const t = gestor.obtener(id);

  if (!t) return;

  g("gestionId").value = t.id;
  g("gestionNombre").value = t.nombre;
  g("gestionTipo").value = t.tipo;
  g("gestionCuota").value = t.cuota;
  g("gestionTea").value = t.tea;
  g("gestionBeneficio").value = t.beneficio;
  g("gestionDetalle").value = t.detalle;

  g("gestionGuardar").textContent = "Guardar cambios";

  g("formGestion").scrollIntoView({
    behavior: "smooth",
  });
}

// Eliminar con confirmación
function eliminarGestion(id) {
  const t = gestor.obtener(id);

  if (!t) return;

  if (confirm("¿Deseas eliminar " + t.nombre + "?")) {
    gestor.eliminar(id);

    if (Number(g("gestionId").value) === id) {
      g("formGestion").reset();
    }

    actualizarGestion();

    g("gestionMensaje").textContent = "Tarjeta eliminada correctamente.";
  }
}

// Cancelar la edición
g("formGestion").addEventListener("reset", function () {
  g("gestionId").value = "";
  g("gestionGuardar").textContent = "Registrar tarjeta";
});

// Eventos de búsqueda y ordenamiento
g("gestionBuscar").addEventListener("input", mostrarGestion);
g("gestionOrden").addEventListener("change", mostrarGestion);

// Mostrar datos al iniciar la página
mostrarGestion();
sincronizarComparador();
