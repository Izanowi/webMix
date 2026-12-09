
// Texto que el usuario tendrá que escribir.
const textoObjetivo = "Aprender a escribir con rapidez requiere práctica y concentración. Lo importante no es solamente pulsar las teclas deprisa, sino también escribir correctamente. Con un poco de entrenamiento cada día podemos mejorar nuestra velocidad, cometer menos errores y ganar confianza al utilizar el teclado.";

const DURACION_TEST = 60;

// Buscamos los elementos de la página.
const textoReferencia = document.getElementById("textoReferencia");
const textoUsuario = document.getElementById("textoUsuario");
const tiempo = document.getElementById("tiempo");
const palabrasPorMinuto = document.getElementById("palabrasPorMinuto");
const errores = document.getElementById("errores");
const precision = document.getElementById("precision");
const botonComenzar = document.getElementById("botonComenzar");
const botonReiniciar = document.getElementById("botonReiniciar");
const mensaje = document.getElementById("mensaje");

let inicio = null;
let intervalo = null;
let testTerminado = false;

// Mostramos el texto que hay que copiar.
textoReferencia.textContent = textoObjetivo;

// Cuenta los caracteres que no coinciden con el texto original.
function calcularErrores(textoEscrito) {
    let cantidadErrores = 0;

    for (let i = 0; i < textoEscrito.length; i++) {
        if (textoEscrito[i] !== textoObjetivo[i]) {
            cantidadErrores++;
        }
    }

    return cantidadErrores;
}

// Calcula las palabras por minuto, errores y precisión.
function actualizarEstadisticas() {
    const textoEscrito = textoUsuario.value;
    const cantidadErrores = calcularErrores(textoEscrito);

    errores.textContent = cantidadErrores;

    if (textoEscrito.length === 0 || inicio === null) {
        palabrasPorMinuto.textContent = "0";
        precision.textContent = "0%";
        return;
    }

    const caracteresCorrectos = textoEscrito.length - cantidadErrores;

    const segundos = Math.max((Date.now() - inicio) / 1000, 1);

    // Se consideran 5 caracteres como una palabra.
    const palabrasEscritas = textoEscrito.length / 5;

    const minutos = segundos / 60;

    const velocidad = Math.round(palabrasEscritas / minutos);

    const porcentajePrecision = Math.round(
        (caracteresCorrectos / textoEscrito.length) * 100
    );

    palabrasPorMinuto.textContent = velocidad;
    precision.textContent = porcentajePrecision + "%";
}

// Actualiza el contador de tiempo.
function actualizarTiempo() {
    const segundosPasados = Math.floor((Date.now() - inicio) / 1000);

    const segundosRestantes = DURACION_TEST - segundosPasados;

    tiempo.textContent = Math.max(segundosRestantes, 0);

    actualizarEstadisticas();

    if (segundosRestantes <= 0) {
        finalizarTest("¡Se ha acabado el tiempo!");
    }
}

// Comienza el test.
function comenzarTest() {
    if (inicio !== null || testTerminado) {
        return;
    }

    inicio = Date.now();

    textoUsuario.disabled = false;
    botonComenzar.disabled = true;

    mensaje.textContent = "¡Adelante! Escribe el texto lo más rápido posible.";

    textoUsuario.focus();

    intervalo = setInterval(actualizarTiempo, 1000);

    actualizarTiempo();
}

// Finaliza el test.
function finalizarTest(mensajeFinal) {
    if (testTerminado) {
        return;
    }

    testTerminado = true;

    clearInterval(intervalo);

    actualizarEstadisticas();

    textoUsuario.disabled = true;

    botonComenzar.disabled = true;

    mensaje.textContent = mensajeFinal;
}

// Comprueba el texto cada vez que el usuario escribe.
textoUsuario.addEventListener("input", function () {

    actualizarEstadisticas();

    if (textoUsuario.value === textoObjetivo) {
        finalizarTest("¡Has terminado de copiar el texto!");
    }

});

// Reinicia el test.
function reiniciarTest() {
    clearInterval(intervalo);

    inicio = null;
    intervalo = null;
    testTerminado = false;

    textoUsuario.value = "";
    textoUsuario.disabled = true;

    tiempo.textContent = DURACION_TEST;

    palabrasPorMinuto.textContent = "0";
    errores.textContent = "0";
    precision.textContent = "0%";

    botonComenzar.disabled = false;

    mensaje.textContent = "Pulsa comenzar cuando estés preparado.";
}

// Asociamos los botones con sus funciones.
botonComenzar.addEventListener("click", comenzarTest);

botonReiniciar.addEventListener("click", reiniciarTest);

// Inicializamos la aplicación.
reiniciarTest();
