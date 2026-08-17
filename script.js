/* ==================================================
   ABRIR CARTA
================================================== */

function abrirCarta() {

    const inicio =
        document.getElementById("inicio");

    const carta =
        document.getElementById("carta");


    inicio.style.transition =
        "opacity 1.5s ease";


    inicio.style.opacity = "0";


    setTimeout(() => {

        inicio.style.display =
            "none";

        carta.style.display =
            "block";


        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });


        comenzarCorazones();

    }, 1500);

}



/* ==================================================
   CORAZONES FLOTANTES
================================================== */

function crearCorazon() {


    const heart =
        document.createElement("div");


    heart.classList.add("heart");


    const corazones = [

        "❤️",

        "💗",

        "💖",

        "💕",

        "💓",

        "💘",

        "💞",

        "💝"

    ];


    heart.innerHTML =
        corazones[
            Math.floor(
                Math.random()
                * corazones.length
            )
        ];


    heart.style.left =
        Math.random() * 100 + "vw";


    heart.style.fontSize =
        (15 + Math.random() * 30)
        + "px";


    const duracion =
        4 + Math.random() * 5;


    heart.style.animationDuration =
        duracion + "s";


    document.body.appendChild(
        heart
    );


    setTimeout(() => {

        heart.remove();

    }, duracion * 1000);

}



/* ==================================================
   COMENZAR CORAZONES
================================================== */

function comenzarCorazones() {


    setInterval(() => {

        crearCorazon();

    }, 500);

}



/* ==================================================
   CREAR ESTRELLAS
================================================== */

function crearEstrellas() {


    const contenedor =
        document.getElementById(
            "stars"
        );


    for (
        let i = 0;
        i < 120;
        i++
    ) {


        const estrella =
            document.createElement(
                "div"
            );


        estrella.classList.add(
            "estrella-fondo"
        );


        estrella.style.left =
            Math.random() * 100 + "vw";


        estrella.style.top =
            Math.random() * 100 + "vh";


        estrella.style.animationDelay =
            Math.random() * 3 + "s";


        estrella.style.opacity =
            Math.random();


        contenedor.appendChild(
            estrella
        );

    }

}


crearEstrellas();