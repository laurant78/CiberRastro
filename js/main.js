
/* =========================================
   CIBERRASTRO - JAVASCRIPT PRINCIPAL
   ========================================= */


/* 1. ACTUALIZAR EL AÑO DEL PIE DE PÁGINA */

const footerParagraph = document.querySelector("footer p");

if (footerParagraph) {
    const currentYear = new Date().getFullYear();

    footerParagraph.textContent =
        `© ${currentYear} CiberRastro. Todos los derechos reservados.`;
}


/* 2. RESALTAR LA PÁGINA ACTUAL EN EL MENÚ */

const menuLinks = document.querySelectorAll(".nav-links a");
const currentPage = window.location.pathname;

menuLinks.forEach(link => {

    const linkPage = new URL(link.href).pathname;

    const isHomePage =
        currentPage.endsWith("/") ||
        currentPage.endsWith("/index.html");

    const isCurrentPage = isHomePage
        ? linkPage.endsWith("/index.html")
        : linkPage === currentPage;

    if (isCurrentPage) {
        link.classList.add("active");
    }

});


/* 3. VALIDACIÓN DEL FORMULARIO DE CONTACTO */

const contactForm = document.querySelector("#contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const nombre = document.querySelector("#nombre").value.trim();
        const email = document.querySelector("#email").value.trim();
        const asunto = document.querySelector("#asunto").value;
        const mensaje = document.querySelector("#mensaje").value.trim();
        const privacidad = document.querySelector("#privacidad").checked;

        const formMessage = document.querySelector("#form-message");

        // Comprobar los campos obligatorios
        if (
            nombre.length < 3 ||
            email === "" ||
            asunto === "" ||
            mensaje.length < 10 ||
            !privacidad
        ) {

            formMessage.textContent =
                "Por favor, completa correctamente todos los campos.";

            formMessage.style.color = "#ff7777";

            return;
        }

        // Comprobar el formato del correo electrónico
        const emailValido =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!emailValido) {

            formMessage.textContent =
                "Introduce una dirección de correo electrónico válida.";

            formMessage.style.color = "#ff7777";

            return;
        }

        // Mostrar confirmación
        formMessage.textContent =
            "Formulario validado correctamente. Esta demostración no envía datos a ningún servidor.";

        formMessage.style.color = "#35D6D0";

        contactForm.reset();

    });

}


/* 4. MENSAJES DE COMPROBACIÓN */

console.log("CiberRastro se ha cargado correctamente.");
console.log("Sistema de navegación iniciado.");
