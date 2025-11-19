// --- Cargar usuarios desde localStorage o usar base inicial --- //
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [
    {user: 'caren', password: '123'},
    {user: 'ruiz', password: '111'}
];

// --- FUNCIÓN INICIAR SESIÓN --- //
function inicioSesion(){
    if(event) event.preventDefault();

    let usu = document.getElementById('usu').value;
    let pass = document.getElementById('pass').value;

    let verifica = usuarios.find(u => u.user === usu && u.password === pass);

    if(verifica){
        alert("Usuario correcto..!!");
        window.location.href = "pages/inicio.html";
    } else {
        alert("Usuario o password incorrectos...!!");
    }
}

// --- FUNCIÓN REGISTRAR USUARIO --- //
function registrarUsuario(event){
    event.preventDefault();

    let nombre = document.getElementById('nombre').value;
    let nuevoUsu = document.getElementById('nuevoUsu').value;
    let nuevoPass = document.getElementById('nuevoPass').value;

    // Validar campos
    if(nuevoUsu === "" || nuevoPass === "" || nombre === ""){
        alert("Complete todos los campos");
        return;
    }

    // Verificar si el usuario ya existe
    let existe = usuarios.find(u => u.user === nuevoUsu);

    if(existe){
        alert("El usuario ya existe");
        return;
    }

    // Registrar usuario
    usuarios.push({ user: nuevoUsu, password: nuevoPass });

    // Guardar en localStorage
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("Usuario registrado correctamente!");

    // Opcional: volver al login automáticamente
    // document.querySelector(".login-link").click();
}
