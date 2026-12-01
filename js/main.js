
/* ========================================
   PURPLE VOID
   Funciones principales
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    // Identificar la página actual
    const currentPage = window.location.pathname;

    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {

        const linkPage = new URL(link.href).pathname;

        if (linkPage === currentPage) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }

    });


    // Efecto de aparición al cargar la página
    document.body.classList.add("page-loaded");

});




const lightbox = document.createElement("div");

lightbox.className = "lightbox";

lightbox.innerHTML = `
    <button class="lightbox-close" aria-label="Cerrar">&times;</button>
    <img src="" alt="">
`;

document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector("img");
const closeButton = lightbox.querySelector(".lightbox-close");

document.querySelectorAll(".lightbox-trigger").forEach(image => {

    image.addEventListener("click", () => {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    });

});

function closeLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
}

closeButton.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeLightbox();
    }
});






















