/* MENÚ RESPONSIVO, VENTANAS FLOTANTES Y UTILIDADES - FinanRed Perú */
(function () {
    "use strict";

    const boton = document.getElementById("menuBtn");
    const nav = document.querySelector("header nav");
    const mas = document.querySelector(".mas");

    // Abrir y cerrar el menú en móviles
    if (boton && nav) {
        boton.addEventListener("click", function () {
            const abierto = nav.classList.toggle("abierto");
            boton.setAttribute("aria-expanded", abierto);
            boton.textContent = abierto ? "✕" : "☰";
        });
    }

    // Menú desplegable "Más"
    if (mas) {
        mas.querySelector("button").addEventListener("click", function (e) {
            e.stopPropagation();
            mas.classList.toggle("abierto");
        });
        document.addEventListener("click", function (e) {
            if (!mas.contains(e.target)) mas.classList.remove("abierto");
        });
    }

    // Botón volver arriba
    const subir = document.createElement("button");
    subir.id = "subir";
    subir.type = "button";
    subir.setAttribute("aria-label", "Volver arriba");
    subir.textContent = "↑";
    document.body.appendChild(subir);
    window.addEventListener("scroll", function () {
        subir.classList.toggle("visible", window.scrollY > 400);
    });
    subir.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Ventana flotante reutilizable: abrirModal(titulo, htmlContenido)
    let fondo = null;
    window.cerrarModal = function () {
        if (fondo) fondo.classList.remove("activo");
    };
    window.abrirModal = function (titulo, contenido) {
        if (!fondo) {
            fondo = document.createElement("div");
            fondo.className = "modal-fondo";
            fondo.innerHTML =
                '<div class="modal" role="dialog" aria-modal="true">' +
                '<button class="modal-cerrar" type="button" aria-label="Cerrar">✕</button>' +
                '<div class="modal-cuerpo"></div></div>';
            document.body.appendChild(fondo);
            fondo.addEventListener("click", function (e) {
                if (e.target === fondo) window.cerrarModal();
            });
            fondo.querySelector(".modal-cerrar").addEventListener("click", window.cerrarModal);
            document.addEventListener("keydown", function (e) {
                if (e.key === "Escape") window.cerrarModal();
            });
        }
        fondo.querySelector(".modal-cuerpo").innerHTML = "<h3>" + titulo + "</h3>" + contenido;
        fondo.classList.add("activo");
    };
})();
