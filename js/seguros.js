/* SEGUROS - FinanRed Perú
   Temas: arreglo de objetos, switch-case, if-else-if, operadores,
   ventana flotante y creación de elementos con el DOM. */

const SEGUROS = [
    { id: "vida",      nombre: "Seguro de vida",     icono: "imagenes/consulta.svg",  texto: "Respaldo económico para tu familia ante fallecimiento o invalidez.", etiqueta: "Familia" },
    { id: "salud",     nombre: "Seguro de salud",    icono: "imagenes/noti.svg",      texto: "Atención médica, consultas y hospitalización en clínicas afiliadas.", etiqueta: "Bienestar" },
    { id: "vehicular", nombre: "Seguro vehicular",   icono: "imagenes/intercambio.svg", texto: "Cobertura ante choque, robo y daños a terceros.",                etiqueta: "Auto" },
    { id: "hogar",     nombre: "Seguro del hogar",   icono: "imagenes/ubicacion.svg", texto: "Protege tu vivienda y tus bienes ante incendio, sismo o robo.",   etiqueta: "Vivienda" }
];

const contenedor = document.getElementById("listaSeguros");

SEGUROS.forEach(function (s) {
    const art = document.createElement("article");
    art.className = "tarjeta";
    art.innerHTML =
        '<div class="icono"><img src="' + s.icono + '" alt="Icono de ' + s.nombre + '"></div>' +
        '<span class="insignia insignia-seguro">' + s.etiqueta + "</span>" +
        "<h3>" + s.nombre + "</h3><p>" + s.texto + "</p>";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "boton";
    btn.textContent = "Cotizar";
    btn.addEventListener("click", function () { abrirCotizador(s); });
    art.appendChild(btn);
    contenedor.appendChild(art);
});

// Prima mensual referencial (S/) según tipo de seguro y edad
function calcularPrima(tipo, edad, suma) {
    let tasaBase;                       // porcentaje mensual sobre la suma asegurada
    switch (tipo) {
        case "vida":      tasaBase = 0.06; break;
        case "salud":     tasaBase = 0.45; break;
        case "vehicular": tasaBase = 0.28; break;
        case "hogar":     tasaBase = 0.09; break;
        default:          tasaBase = 0.10;
    }

    let recargo;                        // recargo por rango de edad
    if (edad < 26)      recargo = 1.0;
    else if (edad < 41) recargo = 1.2;
    else if (edad < 56) recargo = 1.6;
    else                recargo = 2.1;

    // En seguros de bienes (vehicular y hogar) la edad pesa menos
    if (tipo === "vehicular" || tipo === "hogar") {
        recargo = 1 + (recargo - 1) / 3;
    }
    return (suma * tasaBase / 100) * recargo;
}

function abrirCotizador(s) {
    abrirModal("Cotizar " + s.nombre.toLowerCase(),
        "<p>Ingresa tus datos para ver una prima mensual referencial.</p>" +
        '<div class="campo"><label for="edadSeg">Tu edad</label><input type="number" id="edadSeg" min="18" max="80" value="30"></div>' +
        '<div class="campo campo-suma-seguro"><label for="sumaSeg">Suma asegurada (S/)</label><input type="number" id="sumaSeg" min="1000" step="1000" value="50000"></div>' +
        '<p id="resSeg" class="resultado-seguro"></p>' +
        '<button type="button" class="boton" id="btnCot">Calcular prima</button>');

    document.getElementById("btnCot").addEventListener("click", function () {
        const edad = Number(document.getElementById("edadSeg").value);
        const suma = Number(document.getElementById("sumaSeg").value);
        const salida = document.getElementById("resSeg");

        if (!Number.isInteger(edad) || edad < 18 || edad > 80 || !(suma >= 1000)) {
            salida.textContent = "Revisa los datos: edad entre 18 y 80 años y suma desde S/ 1,000.";
            return;
        }
        const prima = calcularPrima(s.id, edad, suma);
        salida.textContent = "Prima estimada: S/ " + prima.toFixed(2) + " al mes (S/ " + (prima * 12).toFixed(2) + " al año). Valor referencial.";
    });
}
