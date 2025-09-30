// 🧾 Muestra un mensaje de confirmación al enviar cualquier formulario genérico
document.querySelector("form")?.addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Gracias por tu mensaje. Te responderé pronto.");
});

// 🎯 Oculta el header al hacer scroll hacia abajo y lo muestra al subir
let lastScrollTop = 0;
const header = document.querySelector("header");

window.addEventListener("scroll", function () {
  let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  if (scrollTop > lastScrollTop) {
    header.style.top = "-80px"; // Oculta el header
  } else {
    header.style.top = "0"; // Muestra el header
  }
  lastScrollTop = scrollTop;
});

// 📲 Envío de datos del formulario de contacto a WhatsApp
document.addEventListener("DOMContentLoaded", function () {
  const formulario = document.getElementById("formulario-contacto");

  if (formulario) {
    formulario.addEventListener("submit", function (e) {
      e.preventDefault();

      const nombre = document.getElementById("nombre").value;
      const numeroUsuario = document.getElementById("numWhatsapp").value;
      const correo = document.getElementById("correo").value;
      const mensaje = document.getElementById("mensaje").value;

      // Número de destino en WhatsApp (incluye lada sin espacios ni signos)
      const numeroDestino = "525587213205"; // ← Reemplaza con tu número real

      // Construye el mensaje para enviar por WhatsApp
      const texto = `Hola, soy ${nombre}. Mi número es ${numeroUsuario} y mi correo es ${correo}. Quiero decirte: ${mensaje}`;
      const url = `https://wa.me/${numeroDestino}?text=${encodeURIComponent(texto)}`;

      // Abre WhatsApp en una nueva pestaña con el mensaje prellenado
      window.open(url, "_blank");
    });
  }
});

// 🌌 Inicializa el fondo animado con particles.js
particlesJS("particles-js", {
  particles: {
    number: { value: 80, density: { enable: true, value_area: 800 } },
    color: { value: "#6900ff" },
    shape: {
      type: "circle",
      stroke: { width: 0, color: "#000000" },
      polygon: { nb_sides: 9 },
      image: { src: "img/github.svg", width: 100, height: 100 }
    },
    opacity: {
      value: 0.5,
      random: false,
      anim: { enable: false }
    },
    size: {
      value: 3,
      random: true,
      anim: { enable: false }
    },
    line_linked: {
      enable: true,
      distance: 150,
      color: "#ffffff",
      opacity: 0.4,
      width: 1
    },
    move: {
      enable: true,
      speed: 6,
      direction: "none",
      out_mode: "out",
      bounce: false
    }
  },
  interactivity: {
    detect_on: "window",
    events: {
      onhover: { enable: true, mode: "repulse" },
      onclick: { enable: true, mode: "push" },
      resize: true
    },
    modes: {
      grab: { distance: 400, line_linked: { opacity: 1 } },
      bubble: { distance: 400, size: 40, duration: 2, opacity: 8, speed: 3 },
      repulse: { distance: 200, duration: 0.4 },
      push: { particles_nb: 4 },
      remove: { particles_nb: 2 }
    }
  },
  retina_detect: true
});


document.addEventListener('DOMContentLoaded', () => {
  // Inicializa Splitting
  Splitting();

  const textoAnimado = document.getElementById('logoAnimado');

  // Verifica que Splitting haya generado las letras
  const letras = textoAnimado.querySelectorAll('.char');
  if (letras.length === 0) {
    console.warn("Splitting.js no generó las letras. Revisa que el texto esté visible y sin errores.");
    return;
  }

  // Evento al pasar el mouse
  textoAnimado.addEventListener('mouseenter', () => {
    letras.forEach((letra, i) => {
      letra.classList.remove('animate__bounce');
      void letra.offsetWidth;
      setTimeout(() => {
        letra.classList.add('animate__animated', 'animate__bounce');
      }, i * 100);
    });
  });
});

document.addEventListener('DOMContentLoaded', () => {
  Splitting();

  const textos = document.querySelectorAll('.textoAnimado');

  textos.forEach(texto => {
    texto.addEventListener('mouseenter', () => {
      const letras = texto.querySelectorAll('.char');
      letras.forEach((letra, i) => {
        letra.classList.remove('animate__bounce');
        void letra.offsetWidth;
        setTimeout(() => {
          letra.classList.add('animate__animated', 'animate__bounce');
        }, i * 100);
      });
    });
  });
});


