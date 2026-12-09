
// Lista de textos disponibles para practicar.
const textosDisponibles = [

    "La mecanografía es una habilidad que nos permite escribir de forma rápida y precisa utilizando un teclado. Para mejorar necesitamos practicar con frecuencia y mantener una buena concentración.",

    "La tecnología forma parte de nuestra vida diaria. Utilizamos ordenadores para estudiar, trabajar, comunicarnos y descubrir nuevas formas de aprender.",

    "La programación permite crear aplicaciones y resolver problemas mediante instrucciones. Para aprender necesitamos paciencia, creatividad y muchas ganas de practicar.",

    "Internet nos permite acceder a una gran cantidad de información. Podemos aprender cosas nuevas, compartir conocimientos y comunicarnos con personas de cualquier parte del mundo.",

    "Escribir correctamente es tan importante como escribir rápido. Una buena técnica de mecanografía permite ahorrar tiempo y cometer menos errores.",

    "La concentración es fundamental para conseguir buenos resultados. Practicar unos minutos cada día puede ayudarnos a mejorar nuestras habilidades.",

    "Los ordenadores están presentes en prácticamente todos los trabajos. Conocer sus herramientas y funciones nos permite aprovechar mejor sus posibilidades.",

    "La inteligencia artificial está cambiando la forma en la que trabajamos y aprendemos. Cada día aparecen nuevas herramientas que facilitan diferentes tareas.",

    "El desarrollo de software requiere planificación, organización y creatividad. Antes de programar es importante entender el problema y pensar en una solución.",

    "Los videojuegos combinan tecnología, diseño, programación y creatividad. Detrás de cada juego existe un equipo de personas que trabaja para crear una experiencia única.",

    "La naturaleza es fundamental para la vida en nuestro planeta. Los bosques, los océanos y los animales forman parte de un equilibrio que debemos proteger.",

    "Leer es una de las mejores formas de aprender. Los libros nos permiten descubrir nuevas ideas, conocer diferentes culturas y desarrollar nuestra imaginación.",

    "El ejercicio físico ayuda a mantener una vida saludable. Caminar, correr o practicar algún deporte son actividades que podemos incorporar a nuestra rutina.",

    "La música tiene la capacidad de transmitir emociones y acompañarnos en diferentes momentos. Existen muchos estilos musicales y cada persona tiene sus propias preferencias.",

    "El trabajo en equipo permite compartir ideas y encontrar soluciones diferentes. Cuando colaboramos podemos conseguir resultados que serían más difíciles individualmente.",

    "La seguridad informática es muy importante cuando utilizamos Internet. Debemos proteger nuestras contraseñas y evitar compartir información personal con desconocidos.",

    "Los teléfonos móviles han transformado nuestra forma de comunicarnos. Actualmente podemos acceder a información, utilizar aplicaciones y hablar con otras personas desde casi cualquier lugar.",

    "La ciencia nos ayuda a comprender cómo funciona el mundo. Gracias a la investigación se descubren nuevos conocimientos y se desarrollan tecnologías que mejoran nuestra vida.",

    "El cambio climático es uno de los grandes desafíos actuales. Ahorrar energía, reciclar y cuidar los recursos naturales son acciones que pueden ayudar al medioambiente.",

    "Aprender un lenguaje de programación abre muchas posibilidades. Podemos desarrollar páginas web, aplicaciones móviles, videojuegos y herramientas para resolver problemas.",

    "La creatividad consiste en imaginar nuevas ideas y encontrar formas diferentes de hacer las cosas. Es una habilidad importante tanto en el estudio como en el trabajo.",

    "Una buena organización permite aprovechar mejor nuestro tiempo. Planificar las tareas y establecer prioridades ayuda a completar los objetivos con menos dificultades.",

    "Las bases de datos permiten almacenar y organizar grandes cantidades de información. Son fundamentales para muchas aplicaciones y servicios que utilizamos diariamente.",

    "Los lenguajes de programación tienen diferentes características y aplicaciones. Elegir uno depende del tipo de proyecto que queremos desarrollar y de nuestros objetivos.",

    "La historia nos permite conocer los acontecimientos que han marcado el desarrollo de las sociedades. Estudiar el pasado también nos ayuda a comprender mejor el presente.",

    "Los animales tienen un papel importante en los ecosistemas. Cada especie contribuye al equilibrio natural y forma parte de una compleja cadena de relaciones.",

    "La fotografía permite capturar momentos y conservar recuerdos. Gracias a las cámaras digitales podemos almacenar miles de imágenes y compartirlas fácilmente.",

    "El espacio exterior todavía guarda muchos misterios. Los científicos estudian los planetas, las estrellas y las galaxias para comprender mejor el universo.",

    "La educación nos proporciona conocimientos y herramientas para afrontar diferentes situaciones. Aprender no termina cuando acabamos los estudios, sino que continúa durante toda la vida.",

    "Las páginas web utilizan diferentes tecnologías para mostrar información. HTML organiza el contenido, CSS define su apariencia y JavaScript añade interactividad."
];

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
const barraProgreso = document.getElementById("barraProgreso");

// Variables del test.
let textoObjetivo = "";
let ultimoTexto = -1;
let inicio = null;
let intervalo = null;
let testTerminado = false;


// Muestra el texto de referencia letra por letra.
function mostrarTexto() {

    textoReferencia.innerHTML = "";

    for (let letra of textoObjetivo) {

        const span = document.createElement("span");

        span.classList.add("caracter");

        if (letra === " ") {
            span.textContent = "\u00A0";
        } else {
            span.textContent = letra;
        }

        textoReferencia.appendChild(span);
    }
}


// Selecciona un texto aleatorio para cada intento.
function generarTextoAleatorio() {

    let numeroAleatorio;

    // Evitamos repetir el último texto utilizado.
    do {
        numeroAleatorio = Math.floor(
            Math.random() * textosDisponibles.length
        );

    } while (numeroAleatorio === ultimoTexto);

    ultimoTexto = numeroAleatorio;

    // Guardamos el nuevo texto.
    textoObjetivo = textosDisponibles[numeroAleatorio];

    // Limitamos la escritura a la longitud del texto.
    textoUsuario.maxLength = textoObjetivo.length;

    // Mostramos el nuevo texto.
    mostrarTexto();
}


// Cuenta los errores del usuario.
function calcularErrores(textoEscrito) {

    let cantidadErrores = 0;

    for (let i = 0; i < textoEscrito.length; i++) {

        if (textoEscrito[i] !== textoObjetivo[i]) {
            cantidadErrores++;
        }
    }

    return cantidadErrores;
}


// Cambia los colores de las letras según lo que escribe el usuario.
function actualizarTexto() {

    const textoEscrito = textoUsuario.value;

    const caracteres = textoReferencia.querySelectorAll(".caracter");

    for (let i = 0; i < caracteres.length; i++) {

        caracteres[i].classList.remove(
            "correcto",
            "error",
            "actual"
        );

        if (i < textoEscrito.length) {

            if (textoEscrito[i] === textoObjetivo[i]) {

                caracteres[i].classList.add("correcto");

            } else {

                caracteres[i].classList.add("error");
            }

        } else if (i === textoEscrito.length && !testTerminado) {

            caracteres[i].classList.add("actual");
        }
    }

    // Calculamos el porcentaje de progreso.
    const porcentaje =
        (textoEscrito.length / textoObjetivo.length) * 100;

    barraProgreso.style.width = porcentaje + "%";
}


// Calcula las estadísticas.
function actualizarEstadisticas() {

    const textoEscrito = textoUsuario.value;

    const cantidadErrores = calcularErrores(textoEscrito);

    const caracteresCorrectos =
        textoEscrito.length - cantidadErrores;

    errores.textContent = cantidadErrores;

    if (textoEscrito.length === 0 || inicio === null) {

        palabrasPorMinuto.textContent = "0";

        precision.textContent = "0%";

        return;
    }

    const segundos = Math.max(
        (Date.now() - inicio) / 1000,
        1
    );

    // Se consideran 5 caracteres como una palabra.
    const palabrasEscritas = caracteresCorrectos / 5;

    const minutos = segundos / 60;

    const velocidad = Math.round(
        palabrasEscritas / minutos
    );

    const porcentajePrecision = Math.round(
        (caracteresCorrectos / textoEscrito.length) * 100
    );

    palabrasPorMinuto.textContent = velocidad;

    precision.textContent = porcentajePrecision + "%";
}


// Actualiza el temporizador.
function actualizarTiempo() {

    const segundosPasados = Math.floor(
        (Date.now() - inicio) / 1000
    );

    const segundosRestantes = DURACION_TEST - segundosPasados;

    const minutos = Math.floor(segundosRestantes / 60);

    const segundos = segundosRestantes % 60;

    tiempo.textContent =
        String(Math.max(minutos, 0)).padStart(2, "0") + ":" +
        String(Math.max(segundos, 0)).padStart(2, "0");

    actualizarEstadisticas();

    // Si llega a cero, terminamos la prueba.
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

    mensaje.textContent =
        "¡Adelante! Escribe el texto lo más rápido posible.";

    textoUsuario.focus();

    intervalo = setInterval(actualizarTiempo, 250);

    actualizarTiempo();
}


// Finaliza el test y muestra los resultados.
function finalizarTest(mensajeFinal) {

    if (testTerminado) {
        return;
    }

    testTerminado = true;

    clearInterval(intervalo);

    actualizarEstadisticas();

    actualizarTexto();

    textoUsuario.disabled = true;

    botonComenzar.disabled = true;

    mensaje.textContent = mensajeFinal;
}


// Comprueba el texto cada vez que el usuario escribe.
textoUsuario.addEventListener("input", function () {

    actualizarTexto();

    actualizarEstadisticas();

    // Si completa todo el texto correctamente, termina.
    if (textoUsuario.value === textoObjetivo) {

        finalizarTest("¡Has completado el texto! ¡Buen trabajo!");
    }
});


// Reinicia la prueba y selecciona otro texto.
function reiniciarTest() {

    clearInterval(intervalo);

    inicio = null;

    intervalo = null;

    testTerminado = false;

    textoUsuario.value = "";

    textoUsuario.disabled = true;

    tiempo.textContent = "01:00";

    palabrasPorMinuto.textContent = "0";

    errores.textContent = "0";

    precision.textContent = "0%";

    barraProgreso.style.width = "0%";

    botonComenzar.disabled = false;

    mensaje.textContent =
        "Pulsa comenzar cuando estés preparado.";

    // Generamos un nuevo texto aleatorio.
    generarTextoAleatorio();

    actualizarTexto();
}


// Asociamos los botones con sus funciones.
botonComenzar.addEventListener("click", comenzarTest);

botonReiniciar.addEventListener("click", reiniciarTest);


// Inicializamos la aplicación.
reiniciarTest();
