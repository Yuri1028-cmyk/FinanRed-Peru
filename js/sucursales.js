/* SUCURSALES - FinanRed Perú
   Temas: arreglo bidimensional, Date, switch-case, if-else, for,
   filtros en tiempo real, DOM y propiedades de navegación. */

// [agencia, ciudad, distrito, dirección]
const AGENCIAS = [
    ["Agencia Plaza de Armas", "Arequipa", "Cercado",    "Portal de San Agustín 105"],
    ["Agencia Cono Norte",     "Arequipa", "Cerro Colorado", "Av. Aviación 820"],
    ["Agencia Yanahuara",      "Arequipa", "Yanahuara",  "Av. Ejército 610"],
    ["Agencia Miraflores",     "Lima",     "Miraflores", "Av. Larco 1150"],
    ["Agencia San Isidro",     "Lima",     "San Isidro", "Av. Javier Prado Este 480"],
    ["Agencia Cusco Centro",   "Cusco",    "Cusco",      "Av. El Sol 345"],
    ["Agencia Tacna Centro",   "Tacna",    "Tacna",      "Calle San Martín 520"],
    ["Agencia Trujillo",       "Trujillo", "Trujillo",   "Jr. Pizarro 410"],
    ["Agencia Piura",          "Piura",    "Piura",      "Av. Grau 760"]
];

const selCiudad = document.getElementById("ciudad");
const inpTexto = document.getElementById("texto");
const filas = document.getElementById("filas");
const mapa = document.getElementById("mapa");

// Rango de atención según el día: devuelve [apertura, cierre] en horas
function horarioDelDia(dia) {
    switch (dia) {
        case 0:  return null;          // domingo cerrado
        case 6:  return [9, 13];       // sábado
        default: return [9, 18];       // lunes a viernes
    }
}

function estaAbierta() {
    const ahora = new Date();
    const h = horarioDelDia(ahora.getDay());
    if (h === null) return false;
    const hora = ahora.getHours() + ahora.getMinutes() / 60;
    return hora >= h[0] && hora < h[1];
}

// Llenar el selector con las ciudades sin repetir
const ciudades = ["Todas"];
for (let i = 0; i < AGENCIAS.length; i++) {
    if (!ciudades.includes(AGENCIAS[i][1])) ciudades.push(AGENCIAS[i][1]);
}
ciudades.forEach(function (c) {
    const op = document.createElement("option");
    op.value = c;
    op.textContent = c;
    selCiudad.appendChild(op);
});

function mostrar() {
    const ciudad = selCiudad.value;
    const texto = inpTexto.value.trim().toLowerCase();
    const abierta = estaAbierta();
    filas.innerHTML = "";
    let n = 0;

    AGENCIAS.forEach(function (a) {
        const coincideCiudad = ciudad === "Todas" || a[1] === ciudad;
        const coincideTexto = (a[0] + " " + a[2] + " " + a[3]).toLowerCase().includes(texto);
        if (!(coincideCiudad && coincideTexto)) return;

        n++;
        const tr = filas.insertRow();
        tr.insertCell().innerHTML = "<strong>" + a[0] + "</strong><br><small>" + a[1] + " - " + a[2] + "</small>";
        tr.insertCell().textContent = a[3];
        tr.insertCell().innerHTML = abierta
            ? '<span class="insignia">Abierta</span>'
            : '<span class="insignia rojo">Cerrada</span>';

        // Al hacer clic en una fila se resalta y se centra el mapa
        tr.classList.add("fila-agencia");
        tr.addEventListener("click", function () {
            // Propiedades de navegación: parentNode.children recorre las filas hermanas
            const hermanas = this.parentNode.children;
            for (const h of hermanas) {
            h.classList.remove("seleccionada");
            }

    this.classList.add("seleccionada");
            const consulta = encodeURIComponent(a[3] + ", " + a[1] + ", Perú");
            mapa.src = "https://www.google.com/maps?q=" + consulta + "&output=embed";
        });
    });

    if (n === 0) {
        const tr = filas.insertRow();
        const td = tr.insertCell();
        td.colSpan = 3;
        td.textContent = "No se encontraron agencias. Prueba con otra ciudad o palabra.";
    }
    document.getElementById("cuenta").textContent = n;
}

selCiudad.addEventListener("change", function () {
    if (this.value !== "Todas") {
        mapa.src = "https://www.google.com/maps?q=" + encodeURIComponent(this.value + ", Perú") + "&output=embed";
    }
    mostrar();
});
inpTexto.addEventListener("input", mostrar);

document.getElementById("totalAgencias").textContent = AGENCIAS.length;
document.getElementById("totalAbiertas").textContent =
    estaAbierta() ? "En horario" : "Fuera de horario";


mostrar();
