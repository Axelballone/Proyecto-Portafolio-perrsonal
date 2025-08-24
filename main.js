// === Función para enviar mensaje a WhatsApp ===
function enviarWhatsApp() {
  // Tomamos valores de los inputs
  const nombre = document.querySelector('input[name=nombre]').value;
  const correo = document.querySelector('input[name=correo]').value;
  const asunto = document.querySelector('input[name=asunto]').value;

  // Este textarea es opcional: si no existe, enviamos cadena vacía
  const mensaje = document.querySelector('textarea[name=mensaje]')
    ? document.querySelector('textarea[name=mensaje]').value
    : "";

  // Texto formateado para WhatsApp (usa %0A como salto de línea)
  const texto = `Hola, soy ${nombre}%0AEmail: ${correo}%0AAsunto: ${asunto}%0AMensaje: ${mensaje}`;

  // 👉 Cambia por tu número real con código de país
  const numero = '5492236006819';

  // Abrimos WhatsApp en pestaña nueva
  const url = `https://wa.me/${numero}?text=${texto}`;
  window.open(url, '_blank');
}

// === Efecto máquina de escribir (typewriter) ===
const typewriterElement = document.getElementById("typewriter"); // <h4 id="typewriter">
const text = "Tecnico Programador  | Full Stack Developer";       // texto a escribir
let index = 0;                                                   // índice actual

function typeWriter() {                     // función recursiva
  if (index < text.length) {                // si aún faltan letras
    typewriterElement.innerHTML += text.charAt(index); // agrega 1 letra
    index++;                                // avanza índice
    setTimeout(typeWriter, 100);            // espera 100ms y repite
  }
}
document.addEventListener("DOMContentLoaded", typeWriter); // inicia al cargar

// === Scroll Reveal (muestra .hidden al hacer scroll) ===
const hiddenElements = document.querySelectorAll(".hidden"); // nodos a revelar

function revealOnScroll() {                             // chequeo en scroll
  const triggerBottom = window.innerHeight * 0.8;       // umbral 80% altura

  hiddenElements.forEach((el) => {
    const boxTop = el.getBoundingClientRect().top;      // top relativo a viewport
    if (boxTop < triggerBottom) {                       // si cruzó el umbral
      el.classList.add("show");                         // animo a visible
    }
  });
}
window.addEventListener("scroll", revealOnScroll);      // escucha scroll
window.addEventListener("DOMContentLoaded", revealOnScroll); // primer pase

// === THREE.JS — Fondo de partículas SOLO del header (.starBox) ===

// 1) Referencias DOM necesarias
const canvas = document.getElementById("bgCanvas");     // canvas de fondo
const hero = document.querySelector(".starBox");        // contenedor del header

// 2) Crear escena, cámara y renderer
const scene = new THREE.Scene();                        // escena vacía
const camera = new THREE.PerspectiveCamera(            // cámara perspectiva
  75,                                                  // fov
  hero.clientWidth / hero.clientHeight,                // relación aspecto = tamaño del hero
  0.1,                                                 // plano cercano
  1000                                                 // plano lejano
);
camera.position.z = 5;                                  // alejo la cámara

const renderer = new THREE.WebGLRenderer({             // renderer WebGL
  canvas: canvas,                                      // usa nuestro canvas
  alpha: true                                          // fondo transparente
});
renderer.setPixelRatio(window.devicePixelRatio);       // nitidez en pantallas retina

// 3) Tamaño del renderer ligado al tamaño real del header (no toda la ventana)
function resizeHeroRenderer() {
  const w = hero.clientWidth;                           // ancho real del header
  const h = hero.clientHeight;                          // alto real del header
  renderer.setSize(w, h);                               // dimensiona el canvas
  camera.aspect = w / h;                                // actualiza relación de aspecto
  camera.updateProjectionMatrix();                      // recalcula proyección
}
resizeHeroRenderer();                                   // primer dimensionado

// 4) Geometría de puntos (nube de partículas)
const particlesCount = 5000;                            // cantidad total
const positions = new Float32Array(particlesCount * 3); // x,y,z por partícula
for (let i = 0; i < particlesCount * 3; i++) {
  positions[i] = (Math.random() - 0.5) * 20;           // dispersión en un cubo
}
const geometry = new THREE.BufferGeometry();            // malla de buffers
geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3)); // setea posiciones

// 5) Material de los puntos
const material = new THREE.PointsMaterial({
  color: 0x35c8f9,                                      // celeste de tu paleta
  size: 0.06,                                           // tamaño más notorio
  transparent: true,                                    // permite opacidad
  opacity: 0.8                                          // un poco más sólido
});

// 6) Combino geometría + material en un objeto de puntos
const particles = new THREE.Points(geometry, material);
scene.add(particles);                                   // agrego a escena

// 7) Animación del fondo
function animate() {
  requestAnimationFrame(animate);                       // loop animación
  particles.rotation.y += 0.0008;                       // movimiento sutil
  particles.rotation.x += 0.0005;
  renderer.render(scene, camera);                       // dibuja frame
}
animate();                                              // inicia animación

// 8) Redimensionar cuando cambie el layout/ventana
window.addEventListener("resize", resizeHeroRenderer);  // recalcula tamaños

// === particles.js — Fondo interactivo del PORTAFOLIO ===
particlesJS("particles-js", {
  "particles": {
    "number": { "value": 700 },                 // muchas partículas para efecto fuerte
    "color": { "value": "#00b7ff" },            // celeste
    "shape": { "type": "circle" },
    "opacity": { "value": 0.7, "random": true },
    "size": { "value": 4, "random": true },
    "line_linked": {
      "enable": true,
      "distance": 150,
      "color": "#00b7ff",
      "opacity": 0.4,
      "width": 1
    },
    "move": {
      "enable": true,
      "speed": 3,
      "direction": "none",
      "out_mode": "out"
    }
  },
  "interactivity": {
    "detect_on": "window",                      // 👈 ahora escucha el mouse en toda la ventana
    "events": {
      "onhover": { "enable": true, "mode": "repulse" }, // aleja partículas al pasar
   
    },
    "modes": {
      "repulse": { "distance": 120 },                   // un poco más notorio
      "push": { "particles_nb": 4 }
    }
  },
  "retina_detect": true
});

// === Navegación con scroll suave (aseguramos que el DOM exista) ===
document.addEventListener("DOMContentLoaded", () => {
  // Sobre mí → scroll a la sección
  document.getElementById("btn-sobre-mi")?.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("about-me")?.scrollIntoView({ behavior: "smooth" });
  });

  // Contacto → scroll a la sección
  document.getElementById("btn-contacto")?.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("Contacto")?.scrollIntoView({ behavior: "smooth" });
  });

  // Portafolio → scroll a la sección
  document.getElementById("btn-portafolio")?.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("portafolio")?.scrollIntoView({ behavior: "smooth" });
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("theme-toggle");
  const icon = toggleBtn.querySelector("i");

  let dark = false;

  toggleBtn.addEventListener("click", () => {
    dark = !dark;
    document.body.classList.toggle("dark-mode", dark);

    // Cambiar ícono
    if (dark) {
      icon.classList.remove("fa-moon");
      icon.classList.add("fa-sun");
    } else {
      icon.classList.remove("fa-sun");
      icon.classList.add("fa-moon");
    }

    // Cambiar color partículas Three.js
    particles.material.color.set(dark ? 0xffffff : 0x35c8f9);

    // Cambiar color partículas.js (portafolio)
    pJSDom[0].pJS.particles.color.value = dark ? "#ffffff" : "#00b7ff";
    pJSDom[0].pJS.particles.line_linked.color = dark ? "#ffffff" : "#00b7ff";
    pJSDom[0].pJS.fn.particlesRefresh();
  });
});
