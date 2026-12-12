/**
 * Módulo de Interfaz de Usuario (UI)
 * Gestiona el Modo Claro/Oscuro, la navegación del menú superior
 * y la presentación emergente de Modales de Bootstrap (Pop-ups).
 */

/**
 * Inicializa el tema visual (Claro / Oscuro) leyendo localStorage
 */
export function inicializarTema() {
    const htmlElement = document.documentElement;
    const btnTheme = document.getElementById('themeToggleBtn');
    const themeIcon = document.getElementById('themeIcon');

    // Recuperar tema guardado o usar 'light' por defecto
    const temaGuardado = localStorage.getItem('theme') || 'light';
    aplicarTema(temaGuardado);

    // Asignar evento de clic al botón del menú
    btnTheme.addEventListener('click', () => {
        const temaActual = htmlElement.getAttribute('data-bs-theme');
        const nuevoTema = temaActual === 'light' ? 'dark' : 'light';
        aplicarTema(nuevoTema);
        localStorage.setItem('theme', nuevoTema);
    });

    function aplicarTema(tema) {
        htmlElement.setAttribute('data-bs-theme', tema);
        if (tema === 'dark') {
            themeIcon.className = 'bi bi-sun-fill text-warning';
        } else {
            themeIcon.className = 'bi bi-moon-stars-fill';
        }
    }
}

/**
 * Configura la navegación por pestañas/secciones del menú principal.
 */
export function configurarNavegacion() {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link, .navbar-brand');
    const secciones = document.querySelectorAll('.app-section');

    navLinks.forEach(enlace => {
        enlace.addEventListener('click', (evento) => {
            evento.preventDefault();
            const targetSection = enlace.getAttribute('data-section');

            if (!targetSection) return;

            // Desactivar todos los enlaces y activar el actual
            document.querySelectorAll('.navbar-nav .nav-link').forEach(l => l.classList.remove('active'));
            if (enlace.classList.contains('nav-link')) {
                enlace.classList.add('active');
            }

            // Ocultar todas las secciones
            secciones.forEach(sec => sec.classList.add('d-none'));

            // Mostrar la sección destino con animación
            const secDestino = document.getElementById(`sec-${targetSection}`);
            if (secDestino) {
                secDestino.classList.remove('d-none');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });
}

/**
 * Muestra el Modal de Bootstrap con el ID de respuesta de la API (Punto 2).
 * Reemplazo obligatorio de las alertas nativas prohibidas.
 * @param {string|number} id - Identificador devuelto por la API.
 * @param {string} metodo - Nombre del método utilizado ("Fetch" o "Axios").
 */
export function mostrarModalRespuesta(id, metodo) {
    const modalElement = document.getElementById('responseModal');
    const modalResponseId = document.getElementById('modalResponseId');
    const modalMethodBadge = document.getElementById('modalMethodBadge');

    modalResponseId.textContent = `#${id}`;
    modalMethodBadge.textContent = metodo;

    const bsModal = new bootstrap.Modal(modalElement);
    bsModal.show();
}

/**
 * Muestra un Pop-up informativo genérico (para avisos o errores).
 * @param {string} titulo - Encabezado de alerta.
 * @param {string} mensaje - Cuerpo descriptivo del aviso.
 * @param {boolean} esError - Define si el color del icono es rojo o amarillo.
 */
export function mostrarInfoModal(titulo, mensaje, esError = false) {
    const modalElement = document.getElementById('infoModal');
    const infoModalTitle = document.getElementById('infoModalTitle');
    const infoModalMessage = document.getElementById('infoModalMessage');
    const infoModalIcon = document.getElementById('infoModalIcon');

    infoModalTitle.textContent = titulo;
    infoModalMessage.textContent = mensaje;

    if (esError) {
        infoModalIcon.className = 'bi bi-x-circle-fill text-danger display-3 mb-3';
    } else {
        infoModalIcon.className = 'bi bi-exclamation-triangle-fill text-warning display-3 mb-3';
    }

    const bsModal = new bootstrap.Modal(modalElement);
    bsModal.show();
}
