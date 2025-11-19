// --- EFECTO SONORO LIGERO AL ABRIR MODAL ---
const modalSound = new Audio("../sonidos/click.mp3"); // opcional

document.querySelectorAll(".modal-checkbox").forEach(check => {
    check.addEventListener("change", () => {
        if (check.checked) {
            modalSound.play().catch(() => {});
        }
    });
});


// --- EFECTO SUAVE AL HACER SCROLL A LA SECCIÓN ---
// (Solo si se entra a esta página desde otro enlace)
window.addEventListener("load", () => {
    const section = document.querySelector(".nosotros");
    if (section) {
        section.style.opacity = "0";
        section.style.transition = "opacity 1s ease";

        setTimeout(() => {
            section.style.opacity = "1";
        }, 200);
    }
});


// --- PEQUEÑA ANIMACIÓN DE TARJETAS CON INTERSECCIÓN ---
const cards = document.querySelectorAll(".nosotros-card");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.transform = "translateY(0)";
            entry.target.style.opacity = "1";
        }
    });
}, { threshold: 0.2 });

cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = "0.6s ease";
    observer.observe(card);
});
