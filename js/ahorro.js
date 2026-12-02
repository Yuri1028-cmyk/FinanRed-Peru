
/* SIMULADOR DE AHORRO - FINANRED PERÚ */

// Seleccionamos el formulario
const formulario = document.getElementById("formAhorro");

// Función que calcula el ahorro
function calcularAhorro() {

    // Obtener los valores ingresados
    const capital = Number(document.getElementById("capital").value);
    const aporte = Number(document.getElementById("aporte").value);
    const tasa = Number(document.getElementById("tasa").value);
    const meses = Number(document.getElementById("meses").value);

    // Validar los datos
    if (!Number.isFinite(capital) ||
        !Number.isFinite(aporte) ||
        !Number.isFinite(tasa) ||
        !Number.isInteger(meses) ||
        capital < 0 || aporte < 0 ||
        tasa < 0 || tasa > 100 ||
        meses < 1 || meses > 600) {

        alert("Ingresa valores válidos.");
        return;
    }

    // Convertir la tasa anual efectiva en tasa mensual
    const tasaMensual = Math.pow(1 + tasa / 100, 1 / 12) - 1;

    let saldo = capital;

    // Calcular el crecimiento mes por mes
    for (let i = 1; i <= meses; i++) {
        saldo = saldo * (1 + tasaMensual);
        saldo = saldo + aporte;
    }

    // Calcular los aportes y los intereses
    const totalAportado = capital + aporte * meses;
    const intereses = saldo - totalAportado;

    // Mostrar valores en soles
    const formatoSoles = new Intl.NumberFormat("es-PE", {
        style: "currency",
        currency: "PEN"
    });

    document.getElementById("saldoFinal").textContent =
        formatoSoles.format(saldo);

    document.getElementById("totalAportado").textContent =
        formatoSoles.format(totalAportado);

    document.getElementById("intereses").textContent =
        formatoSoles.format(intereses);

    document.getElementById("plazo").textContent =
        meses + " meses";
}

// Evitar que el formulario recargue la página
formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();
    calcularAhorro();
});

// Calcular nuevamente al cambiar cualquier valor
formulario.querySelectorAll("input").forEach(function(campo) {
    campo.addEventListener("input", calcularAhorro);
});

// Restablecer los resultados cuando se limpia el formulario
formulario.addEventListener("reset", function() {
    setTimeout(calcularAhorro, 0);
});

// Mostrar resultados al abrir la página
calcularAhorro();
