// CUARTA ENTREGA - FORMULARIO DE CONTACTO

const formularioContacto = document.querySelector("form");

formularioContacto.addEventListener("submit", function (e) {
  e.preventDefault();

  const servicio = document.getElementById("servicio").value;
  const mensaje = document.getElementById("mensaje").value.trim();

  const tipo = document.querySelector('input[name="tipo"]:checked').value;

  if (servicio === "") {
    alert("Selecciona un servicio de interés.");
    return;
  }

  if (mensaje.length < 10) {
    alert("El mensaje debe tener al menos 10 caracteres.");
    return;
  }

  const solicitud = {
    servicio: servicio,
    tipo: tipo,
    mensaje: mensaje,
    fecha: new Date().toLocaleString("es-PE"),
  };

  if (!confirm("¿Deseas confirmar esta solicitud?")) {
    return;
  }

  alert(
    "Formulario validado correctamente.\n" +
      "Tipo: " +
      solicitud.tipo +
      "\n" +
      "Servicio: " +
      solicitud.servicio +
      "\n" +
      "Fecha: " +
      solicitud.fecha +
      "\n" +
      "Esta es una simulación de contacto.",
  );

  formularioContacto.reset();
});
