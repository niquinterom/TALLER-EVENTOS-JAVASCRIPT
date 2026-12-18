const btnSaludar = document.querySelector("#btnSaludar");
const resultado = document.querySelector("#resultado");

btnSaludar.addEventListener("click", function () {
    resultado.textContent = "Hola estudiante";
});
function saludar(nombre) {
    alert(`Hola ${nombre}`);
}

// Pasar parámetros
document.querySelector("#btnParametro")
    .addEventListener("click", () => {
        saludar("Carlos");
    });

// Utilizar this
document.querySelector("#btnThis")
    .addEventListener("click", function () {
        this.style.backgroundColor = "green";
    });

// Utilizar event
document.querySelector("#btnEvent")
    .addEventListener("click", event => {
        console.log(event);
        console.log(event.type);
        console.log(event.target);
    });

    const btnRegistro = document.querySelector("#btnRegistro");

// Reemplaza el manejador anterior
btnRegistro.onclick = () => console.log("Primero");
btnRegistro.onclick = () => console.log("Segundo");

// Registra múltiples manejadores
btnRegistro.addEventListener("click", () => {
    console.log("Listener 1");
});

btnRegistro.addEventListener("click", () => {
    console.log("Listener 2");
});

// Ejecutar una sola vez
document.querySelector("#btnOnce")
    .addEventListener("click", () => {
        alert("Ejecutado una vez");
    }, { once: true });

const btnAccion = document.querySelector("#btnAccion");

function ejecutar() {
    alert("Acción ejecutada");
}

// Activar listener
document.querySelector("#btnActivar")
    .addEventListener("click", () => {
        btnAccion.addEventListener("click", ejecutar);
    });

// Eliminar listener
document.querySelector("#btnDesactivar")
    .addEventListener("click", () => {
        btnAccion.removeEventListener("click", ejecutar);
    });

    const zona = document.querySelector("#zona");
const resultadoRaton = document.querySelector("#resultadoRaton");

zona.addEventListener("click", event => {
    console.log(event.target);
    console.log(event.currentTarget);
    resultadoRaton.textContent = "Click";
});

zona.addEventListener("dblclick", () => {
    resultadoRaton.textContent = "Doble click";
});

zona.addEventListener("mouseenter", () => {
    zona.style.backgroundColor = "orange";
});

zona.addEventListener("mouseleave", () => {
    zona.style.backgroundColor = "lightblue";
});

zona.addEventListener("mousemove", event => {
    resultadoRaton.textContent =
        `X: ${event.clientX} - Y: ${event.clientY}`;
});

const campoTexto = document.querySelector("#campoTexto");
const resultadoTeclado = document.querySelector("#resultadoTeclado");

campoTexto.addEventListener("keydown", event => {
    console.log("Presionada:", event.key);
});

campoTexto.addEventListener("keyup", event => {
    console.log("Liberada:", event.key);
});

campoTexto.addEventListener("input", event => {
    resultadoTeclado.textContent = event.target.value;
});