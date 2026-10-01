// ============================================================
//  GROW EDUCATIVA - main.js
//  Este archivo controla todo el comportamiento interactivo
//  del sitio web: menú, carrusel, preguntas frecuentes,
//  animaciones y el formulario de contacto.
// ============================================================


// ============================================================
//  CONFIGURACION - URL DE GOOGLE APPS SCRIPT
//
//  Cuando tengas tu Google Apps Script publicado como
//  "aplicación web", pegá la URL que te da Google aquí abajo,
//  reemplazando el texto "PEGAR_URL_AQUI".
//
//  Ejemplo:
//  const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/XXXXXXXXXX/exec";
//
//  IMPORTANTE: No compartir esta URL públicamente.
// ============================================================

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyh0sfOfEeXVDI8_PGiZgCn7MupAQpRbzbPbAr3QsBSkOXf48udTEn0t2d82gjIsPgk/exec";


// ============================================================
//  NAVEGACION POR SECCIONES
//  El sitio muestra una sola sección a la vez (como pestañas).
//  Aquí se seleccionan todos los links del menú y todas
//  las secciones de la página para poder controlarlos.
// ============================================================

const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');

// Muestra la sección que el usuario eligió y oculta las demás.
// "sectionId" es el nombre de la sección, por ejemplo "#inicio".
function showSection(sectionId) {

    // Quita la clase "active" de todas las secciones (las oculta)
    sections.forEach(section => section.classList.remove('active'));

    // Busca la sección elegida y la hace visible
    const targetSection = document.querySelector(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Marca el link del menú correspondiente como activo
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === sectionId) {
            link.classList.add('active');
        }
    });

    // Sube la página al inicio con animación suave
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Agrega un listener a cada link del menú para que al hacer clic
// muestre la sección correspondiente sin recargar la página.
navLinks.forEach(link => {
    link.addEventListener('click', event => {
        event.preventDefault(); // Evita que el navegador salte bruscamente
        const targetId = link.getAttribute('href');
        showSection(targetId);
    });
});

// Al cargar la página, muestra la sección de inicio por defecto.
showSection('#inicio');


// ============================================================
//  MENU HAMBURGUESA (para pantallas pequeñas / celulares)
//  En mobile, el menú se oculta y aparece un botón con tres
//  rayas (hamburguesa) que lo abre y cierra.
// ============================================================

const menuToggle = document.getElementById('menuToggle');
const navMenu    = document.getElementById('navMenu');

if (menuToggle && navMenu) {

    // Al hacer clic en el botón, abre o cierra el menú
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Al hacer clic en cualquier link del menú, lo cierra automáticamente
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}


// ============================================================
//  CARRUSEL DE IMÁGENES
//  El carrusel muestra imágenes una por una y cambia
//  automáticamente cada 6 segundos. También se puede
//  navegar manualmente con los botones y los puntos.
// ============================================================

const carouselSlides = document.querySelectorAll('.carousel-slide');
const carouselDots   = document.querySelectorAll('.carousel-dot');
const prevBtn        = document.querySelector('.carousel-btn-prev');
const nextBtn        = document.querySelector('.carousel-btn-next');

let currentSlide  = 0;          // Índice de la imagen que se muestra ahora
const slideInterval = 6000;     // Tiempo entre cambios automáticos (6 segundos)
let autoPlayTimer;              // Guarda el temporizador para poder pausarlo

// Cambia al slide número "index", actualizando imagen y punto activo
function showSlide(index) {
    carouselSlides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
    carouselDots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
    currentSlide = index;
}

// Avanza al siguiente slide (vuelve al primero si llega al final)
function nextSlide() {
    showSlide((currentSlide + 1) % carouselSlides.length);
}

// Retrocede al slide anterior (va al último si está en el primero)
function prevSlide() {
    showSlide((currentSlide - 1 + carouselSlides.length) % carouselSlides.length);
}

// Inicia el cambio automático de imágenes
function startAutoPlay() {
    autoPlayTimer = setInterval(nextSlide, slideInterval);
}

// Detiene el cambio automático (útil cuando el usuario navega manualmente)
function stopAutoPlay() {
    clearInterval(autoPlayTimer);
}

// Solo activa el carrusel si hay slides en la página
if (carouselSlides.length > 0) {

    startAutoPlay();

    // Botón "siguiente": para el auto-play, avanza y lo reinicia
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            stopAutoPlay();
            nextSlide();
            startAutoPlay();
        });
    }

    // Botón "anterior": para el auto-play, retrocede y lo reinicia
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            stopAutoPlay();
            prevSlide();
            startAutoPlay();
        });
    }

    // Puntos de navegación: cada punto lleva a su slide correspondiente
    carouselDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopAutoPlay();
            showSlide(index);
            startAutoPlay();
        });
    });
}


// ============================================================
//  PREGUNTAS FRECUENTES (FAQ - Acordeón)
//  Al hacer clic en una pregunta, se expande para mostrar
//  la respuesta. Si había otra abierta, se cierra.
// ============================================================

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');

    if (question) {
        question.addEventListener('click', () => {

            // Comprueba si este item ya estaba abierto
            const wasOpen = item.classList.contains('active');

            // Cierra todos los items del FAQ
            faqItems.forEach(i => i.classList.remove('active'));

            // Si no estaba abierto, lo abre ahora
            if (!wasOpen) {
                item.classList.add('active');
            }
        });
    }
});


// ============================================================
//  ANIMACIONES DE APARICION (Fade In al hacer scroll)
//  Los elementos con la clase "fade-in" aparecen con una
//  animación suave cuando el usuario hace scroll y los ve.
// ============================================================

const fadeElements = document.querySelectorAll('.fade-in');

const observerOptions = {
    threshold: 0.1,                  // Se activa cuando el 10% del elemento es visible
    rootMargin: '0px 0px -50px 0px'  // Un poco antes de llegar al borde inferior
};

const fadeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible'); // Activa la animación
        }
    });
}, observerOptions);

// Registra cada elemento para que el observer lo vigile
fadeElements.forEach(element => fadeObserver.observe(element));


// ============================================================
//  EFECTO DE NAVBAR AL HACER SCROLL
//  Cuando el usuario baja más de 50px, la barra de navegación
//  recibe una sombra más marcada para que resalte sobre
//  el contenido de la página.
// ============================================================

const navbar = document.getElementById('navbar');

if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}


// ============================================================
//  LINKS DEL FOOTER
//  Los links del pie de página también navegan entre secciones,
//  igual que los del menú principal.
// ============================================================

const footerLinks = document.querySelectorAll('.footer-links a');

footerLinks.forEach(link => {
    link.addEventListener('click', event => {
        event.preventDefault();
        const targetId = link.getAttribute('href');
        showSection(targetId);
    });
});


// ============================================================
//  FORMULARIO DE CONTACTO — Envío a Google Sheets
//
//  Cuando el usuario envía el formulario, los datos se mandan
//  a Google Sheets mediante la URL de Google Apps Script
//  definida al inicio de este archivo (GOOGLE_SCRIPT_URL).
//
//  PASOS PARA ACTIVAR:
//   1. Creá tu Google Apps Script y publicalo como app web.
//   2. Copiá la URL que te da Google.
//   3. Pegala en la constante GOOGLE_SCRIPT_URL del inicio.
//   ¡Listo! El formulario comenzará a guardar datos en Sheets.
// ============================================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {

    // Usamos "async" para poder esperar la respuesta del servidor
    // sin bloquear el resto de la página
    contactForm.addEventListener('submit', async event => {

        event.preventDefault(); // Evita que la página se recargue al enviar

        // --- Captura los valores que escribió el usuario ---
        const nombre   = document.getElementById('name').value.trim();
        const email    = document.getElementById('email').value.trim();
        const telefono = document.getElementById('phone').value.trim();
        const mensaje  = document.getElementById('message').value.trim();

        // --- Arma el objeto JSON que se enviará a Google Sheets ---
        const payload = {
            nombre:   nombre,
            email:    email,
            telefono: telefono,
            mensaje:  mensaje
        };

        // --- Referencia al botón de envío para darle feedback visual ---
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const textoOriginal = submitBtn ? submitBtn.textContent : '';

        if (submitBtn) {
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true; // Desactiva el botón mientras se envía
        }

        // --- Intenta enviar los datos. Si falla, muestra un error ---
        try {

            // fetch() realiza la petición POST a Google Apps Script
            const response = await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',

                // Google Apps Script requiere este modo para aceptar peticiones externas
                mode: 'no-cors',

                headers: {
                    'Content-Type': 'application/json'
                },

                // Convierte el objeto a texto JSON para enviarlo
                body: JSON.stringify(payload)
            });

            // --- Envío exitoso ---
            alert('Gracias por tu mensaje, ' + nombre + '. Te contactaremos pronto!');
            contactForm.reset(); // Limpia todos los campos del formulario

        } catch (error) {

            // --- Si algo falla (sin internet, URL incorrecta, etc.) ---
            console.error('Error al enviar el formulario:', error);
            alert('Ocurrió un error al enviar tu mensaje. Por favor intentá de nuevo o contactanos por WhatsApp.');

        } finally {

            // Restaura el botón siempre, haya salido bien o mal
            if (submitBtn) {
                submitBtn.textContent = textoOriginal;
                submitBtn.disabled = false;
            }
        }
    });
}

if (window.lucide) {
    lucide.createIcons();
}