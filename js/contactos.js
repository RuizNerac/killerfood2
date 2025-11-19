// Validación simple del formulario de contacto
document.getElementById("formContacto").addEventListener("submit", function(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();
    const formMensaje = document.getElementById("formMensaje");

    // Validación básica
    if(nombre === "" || email === "" || mensaje === "") {
        formMensaje.style.color = "red";
        formMensaje.textContent = "Por favor completa todos los campos.";
        return;
    }

    // Validación de email simple
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email)) {
        formMensaje.style.color = "red";
        formMensaje.textContent = "Ingresa un correo válido.";
        return;
    }

    // Mensaje de éxito
    formMensaje.style.color = "green";
    formMensaje.textContent = "¡Mensaje enviado correctamente!";

    // Limpiar formulario
    this.reset();
});