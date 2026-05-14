/* =========================
   ELEMENTOS
========================= */

const noBtn = document.getElementById("noBtn");
const siBtn = document.getElementById("siBtn");
const inicio = document.getElementById("inicio");

let escala = 1;

/* 1 = pantalla inicio
   2 = pantalla principal */

let pantallaActual = 1;

/* =========================
   BOTÓN "NO" ESCAPA
========================= */

noBtn.addEventListener("mouseenter", () => {

  const x =
  Math.random() * (window.innerWidth - 120);

  const y =
  Math.random() * (window.innerHeight - 120);

  noBtn.style.position = "fixed";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";

});

/* =========================
   EN CELULAR:
   EL BOTÓN SÍ CRECE
========================= */

noBtn.addEventListener("click", (e) => {

  e.preventDefault();

  escala += 0.2;

  siBtn.style.transform =
  `scale(${escala})`;

});

/* =========================
   ENTRAR A PANTALLA 2
========================= */

function entrar() {

  inicio.style.display = "none";

  document.getElementById("principal")
  .style.display = "flex";

  const musica =
  document.getElementById("musica");

  musica.play();

  /* CAMBIAR DE PANTALLA */

  pantallaActual = 2;

  /* 🔥 FORZAR RENDER DEL GIF */

  setTimeout(() => {

    window.dispatchEvent(
      new Event("resize")
    );

  }, 300);
}

/* =========================
   CREAR CORAZONES
========================= */

function crearCorazon() {

  const corazon =
  document.createElement("div");

  corazon.classList.add("corazon");

  /* =========================
     PANTALLA 1
     ❤️🤍 MEZCLADOS
  ========================= */

  if (pantallaActual === 1) {

    const corazones =
    ["❤️", "🤍"];

    corazon.innerHTML =
    corazones[
      Math.floor(
        Math.random() * corazones.length
      )
    ];
  }

  /* =========================
     PANTALLA 2
     🤍 SOLO BLANCOS
  ========================= */

  else {

    corazon.innerHTML = "🤍";
  }

  /* POSICIÓN */

  corazon.style.left =
  Math.random() * 100 + "vw";

  /* TAMAÑO */

  corazon.style.fontSize =
  (Math.random() * 20 + 15) + "px";

  /* VELOCIDAD */

  corazon.style.animationDuration =
  (Math.random() * 3 + 2) + "s";

  document.body.appendChild(corazon);

  /* ELIMINAR */

  setTimeout(() => {

    corazon.remove();

  }, 5000);
}

/* =========================
   GENERAR INFINITOS
========================= */

setInterval(() => {

  crearCorazon();

}, 200);