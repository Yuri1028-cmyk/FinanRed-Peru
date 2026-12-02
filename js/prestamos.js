/* SIMULADOR DE PRÉSTAMOS - FinanRed Perú
   Temas: constantes, variables, operadores aritméticos y lógicos, funciones,
   if-else anidado, switch-case, for, while, prompt, confirm y alert. */

const SEGURO_MENSUAL = 0.0005;      // 0.05 % mensual sobre el saldo
const LIMITE_ENDEUDAMIENTO = 0.40;  // la cuota no debería pasar del 40 % del ingreso
const MESES_VISIBLES = 12;

const soles = new Intl.NumberFormat("es-PE", { style: "currency", currency: "PEN" });

const el = id => document.getElementById(id);
let ultimaCuota = 0;

// Cada tipo de préstamo propone una tasa y un plazo de referencia
function sugerenciaPorTipo(tipo) {
    let tasa, plazo, monto;
    switch (tipo) {
        case "vehicular":   tasa = 14;   plazo = 48;  monto = 40000;  break;
        case "estudios":    tasa = 12;   plazo = 36;  monto = 15000;  break;
        case "hipotecario": tasa = 9.5;  plazo = 240; monto = 200000; break;
        case "personal":
        default:            tasa = 22;   plazo = 24;  monto = 10000;
    }
    return { tasa, plazo, monto };
}

function leerDatos() {
    return {
        monto: Number(el("monto").value),
        plazo: Number(el("plazo").value),
        tea: Number(el("tea").value),
        seguro: el("seguro").checked
    };
}


/* Validación de los datos del préstamo */
function datosValidos(d) {
    return Number.isFinite(d.monto) && d.monto >= 500 &&
        Number.isInteger(d.plazo) && d.plazo >= 3 && d.plazo <= 360 &&
        Number.isFinite(d.tea) && d.tea >= 1 && d.tea <= 100;
}

// Cuota fija: C = M * i / (1 - (1 + i)^-n)
function calcularCuota(monto, plazo, tea) {
    const i = Math.pow(1 + tea / 100, 1 / 12) - 1;
    return monto * i / (1 - Math.pow(1 + i, -plazo));
}


function calcular() {
    const d = leerDatos();

    if (!datosValidos(d)) {
        // Evita conservar una cuota anterior
        ultimaCuota = 0;

        // Limpia los resultados del simulador
        el("rCuota").textContent = "--";
        el("rTotal").textContent = "--";
        el("rInteres").textContent = "--";
        el("rCosto").textContent = "--";
        el("cronograma").innerHTML = "";

        return;
    }


    const i = Math.pow(1 + d.tea / 100, 1 / 12) - 1;
    const cuotaBase = calcularCuota(d.monto, d.plazo, d.tea);
    const tbody = el("cronograma");
    tbody.innerHTML = "";

    let saldo = d.monto;
    let totalPagado = 0;
    let mes = 1;

    // Se recorre todo el plazo con while y se dibujan solo los primeros meses
    while (mes <= d.plazo) {
        const interes = saldo * i;
        const seguro = d.seguro ? saldo * SEGURO_MENSUAL : 0;
        const capital = cuotaBase - interes;
        const cuota = cuotaBase + seguro;
        saldo = Math.max(saldo - capital, 0);
        totalPagado += cuota;

        if (mes <= MESES_VISIBLES) {
            const fila = tbody.insertRow();
            const valores = [mes, soles.format(cuota), soles.format(interes + seguro),
                             soles.format(capital), soles.format(saldo)];
            valores.forEach(function (v, k) {
                const celda = fila.insertCell();
                celda.textContent = v;
                if (k > 0) celda.className = "num";
            });
        }
        mes++;
    }

    ultimaCuota = d.seguro ? totalPagado / d.plazo : cuotaBase;
    el("rCuota").textContent = soles.format(ultimaCuota);
    el("rTotal").textContent = soles.format(totalPagado);
    el("rInteres").textContent = soles.format(totalPagado - d.monto);
    el("rCosto").textContent = (((totalPagado - d.monto) / d.monto) * 100).toFixed(1) + "%";
}

// Entrada con prompt, decisión anidada y salida con alert
function evaluarCapacidad() {
    if (ultimaCuota <= 0) {
        alert("Primero calcula tu cuota.");
        return;
    }
    const respuesta = prompt("¿Cuál es tu ingreso mensual neto en soles?", "2500");
    if (respuesta === null) return;                      // el usuario canceló

    const ingreso = Number(respuesta);
    if (!Number.isFinite(ingreso) || ingreso <= 0) {
        alert("Ingresa un número válido, por ejemplo 2500.");
        return;
    }

    const porcentaje = (ultimaCuota / ingreso) * 100;
    let mensaje;
    if (porcentaje <= 25) {
        mensaje = "Excelente: la cuota es el " + porcentaje.toFixed(1) + "% de tu ingreso.";
    } else if (porcentaje <= LIMITE_ENDEUDAMIENTO * 100) {
        mensaje = "Aceptable: la cuota es el " + porcentaje.toFixed(1) + "% de tu ingreso, cerca del límite recomendado (40%).";
    } else {
        mensaje = "Riesgoso: la cuota es el " + porcentaje.toFixed(1) + "% de tu ingreso. Prueba con un monto menor o un plazo mayor.";
    }
    alert(mensaje); 
}

el("tipoPrestamo").addEventListener("change", function () {
    const s = sugerenciaPorTipo(this.value);
    el("tea").value = s.tasa;
    el("plazo").value = s.plazo;
    el("monto").value = s.monto;
    calcular();
});

el("formPrestamo").addEventListener("submit", function (e) { e.preventDefault(); calcular(); });
el("btnCapacidad").addEventListener("click", evaluarCapacidad);
el("btnLimpiar").addEventListener("click", function () {
    if (confirm("¿Quieres restablecer los valores iniciales?")) {
        el("formPrestamo").reset();
        calcular();
    }
});
el("formPrestamo").querySelectorAll("input").forEach(function (c) { c.addEventListener("input", calcular); });

calcular();
