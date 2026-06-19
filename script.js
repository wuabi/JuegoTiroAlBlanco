const objetivo = document.getElementById("objetivo");
const zona = document.getElementById("zonaJuego");
const puntosTexto = document.getElementById("puntos");
const tiempoTexto = document.getElementById("tiempo");
const nivelTexto = document.getElementById("nivel");

let puntos = 0;
let tiempo = 30;
let nivel = 1;
let velocidad = 1000;
let movimiento;

function iniciarJuego() {

    puntos = 0;
    tiempo = 30;
    nivel = 1;
    velocidad = 1000;

    puntosTexto.textContent = 0;
    tiempoTexto.textContent = 30;
    nivelTexto.textContent = 1;

    moverObjetivo();

    clearInterval(movimiento);

    movimiento = setInterval(() => {
        moverObjetivo();
    }, velocidad);

    let reloj = setInterval(() => {

        tiempo--;

        tiempoTexto.textContent = tiempo;

        if (tiempo <= 0) {
            clearInterval(reloj);
            clearInterval(movimiento);

            resultadoFinal.innerHTML =
                "⭐ Puntuación final: <b>" +
                puntos +
                "</b><br><br>" +
                "🔥 Nivel alcanzado: <b>" +
                nivel +
                "</b>";

            modalResultado.style.display = "flex";
        }
    }, 1000);
}

function moverObjetivo() {

    let x = Math.random() * (zona.clientWidth - 70);

    let y = Math.random() * (zona.clientHeight - 70);

    objetivo.style.left = x + "px";
    objetivo.style.top = y + "px";
}

objetivo.onclick = function () {

    puntos += 10;
    puntosTexto.textContent = puntos;

    objetivo.classList.add(
        "explosion"
    );

    setTimeout(() => {
        objetivo.classList.remove(
            "explosion"
        );

        moverObjetivo();
    }, 300);

    if (puntos % 100 === 0) {

        nivel++;
        nivelTexto.textContent = nivel;
        velocidad -= 100;

        if (velocidad < 300) {
            velocidad = 300;
        }

        clearInterval(movimiento);

        movimiento = setInterval(() => {
            moverObjetivo();
        }, velocidad);
    }
};

function cerrarResultado() {

    modalResultado.style.display = "none";
    iniciarJuego();
}