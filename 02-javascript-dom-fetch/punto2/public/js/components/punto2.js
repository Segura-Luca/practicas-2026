/**
 * Componente: Punto 2 del TP
 * Captura el evento de envío del formulario de registro y realiza una petición POST
 * hacia Nuestro Servidor Node.js Local (/api/usuarios) para guardar en disco.
 * Valida profesionalmente los campos usando Expresiones Regulares (RegEx).
 * Muestra el ID de respuesta devuelto en un Pop-up emergente (Modal de Bootstrap).
 */

import { postWithFetch } from '../services/fetchService.js';
import { postWithAxios } from '../services/axiosService.js';
import { mostrarModalRespuesta, mostrarInfoModal } from '../ui.js';

// Endpoint de nuestra API propia para persistencia en archivo JSON
const API_LOCAL_URL = '/api/usuarios';

/**
 * Inicializa el comportamiento del formulario y selectores del Punto 2.
 */
export function initPunto2() {
    const formulario = document.getElementById('formPunto2');
    const inputNombre = document.getElementById('nombreP2');
    const inputEmail = document.getElementById('emailP2');
    const radiosTech = document.querySelectorAll('input[name="tech-p2"]');
    const labelMethod = document.getElementById('labelMethodP2');

    // Cambiar la etiqueta indicadora del botón al cambiar el método (Fetch vs Axios)
    radiosTech.forEach(radio => {
        radio.addEventListener('change', (e) => {
            const tech = e.target.value;
            labelMethod.textContent = tech === 'fetch' ? 'Fetch' : 'Axios';
        });
    });

    // Validadores en tiempo real (al perder el foco del campo)
    inputNombre.addEventListener('blur', () => validarCampoNombre());
    inputEmail.addEventListener('blur', () => validarCampoEmail());

    // Escuchar el evento submit del formulario
    formulario.addEventListener('submit', async (evento) => {
        evento.preventDefault();
        evento.stopPropagation();

        // Ejecutar validaciones profesionales estrictas
        const nombreValido = validarCampoNombre();
        const emailValido = validarCampoEmail();

        if (!nombreValido || !emailValido) {
            formulario.classList.add('was-validated');
            return;
        }

        const nombre = inputNombre.value.trim();
        const email = inputEmail.value.trim();
        const techSeleccionada = document.querySelector('input[name="tech-p2"]:checked').value;

        await procesarEnvio(nombre, email, techSeleccionada);
    });
}

/**
 * Valida profesionalmente el campo de Nombre mediante Expresiones Regulares.
 * Acepta caracteres alfabéticos, tildes, ñ y espacios (mínimo 3 letras).
 * @returns {boolean} Indica si el formato es correcto.
 */
function validarCampoNombre() {
    const inputNombre = document.getElementById('nombreP2');
    const valor = inputNombre.value.trim();
    const regexNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{3,50}$/;

    if (!regexNombre.test(valor)) {
        inputNombre.setCustomValidity("Nombre inválido");
        inputNombre.classList.add('is-invalid');
        inputNombre.classList.remove('is-valid');
        return false;
    } else {
        inputNombre.setCustomValidity("");
        inputNombre.classList.remove('is-invalid');
        inputNombre.classList.add('is-valid');
        return true;
    }
}

/**
 * Valida estrictamente el correo electrónico mediante RegEx estándar.
 * @returns {boolean} Indica si el formato del correo es válido.
 */
function validarCampoEmail() {
    const inputEmail = document.getElementById('emailP2');
    const valor = inputEmail.value.trim();
    const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!regexEmail.test(valor)) {
        inputEmail.setCustomValidity("Correo electrónico inválido");
        inputEmail.classList.add('is-invalid');
        inputEmail.classList.remove('is-valid');
        return false;
    } else {
        inputEmail.setCustomValidity("");
        inputEmail.classList.remove('is-invalid');
        inputEmail.classList.add('is-valid');
        return true;
    }
}

/**
 * Ejecuta la llamada POST e invoca el modal de respuesta.
 * @param {string} nombre - Nombre ingresado.
 * @param {string} email - Correo ingresado.
 * @param {string} tecnologia - Método elegido ("fetch" o "axios").
 */
async function procesarEnvio(nombre, email, tecnologia) {
    const btnEnviar = document.getElementById('btnEnviarP2');
    const btnText = document.getElementById('btnTextP2');
    const btnLoader = document.getElementById('btnLoaderP2');
    const formulario = document.getElementById('formPunto2');
    const inputNombre = document.getElementById('nombreP2');
    const inputEmail = document.getElementById('emailP2');

    // Estado visual de carga en el botón
    btnEnviar.disabled = true;
    btnText.classList.add('d-none');
    btnLoader.classList.remove('d-none');

    const nuevoUsuario = {
        name: nombre,
        email: email,
        username: nombre.toLowerCase().replace(/\s+/g, '.')
    };

    try {
        let respuestaData;

        // Decidir el motor de envío en base a la opción marcada
        if (tecnologia === 'fetch') {
            respuestaData = await postWithFetch(API_LOCAL_URL, nuevoUsuario);
        } else {
            respuestaData = await postWithAxios(API_LOCAL_URL, nuevoUsuario);
        }

        // Restaurar botón
        btnEnviar.disabled = false;
        btnText.classList.remove('d-none');
        btnLoader.classList.add('d-none');

        // Limpiar validaciones y campos
        formulario.reset();
        formulario.classList.remove('was-validated');
        inputNombre.classList.remove('is-valid', 'is-invalid');
        inputEmail.classList.remove('is-valid', 'is-invalid');

        // Capturar el ID devuelto por nuestro servidor Node.js
        const idGenerado = respuestaData.id || 'N/A';

        // Lanzar pop-up modal obligatorio en reemplazo de alerts
        const textoMetodo = `${tecnologia === 'fetch' ? 'Fetch API' : 'Axios'} (Servidor Node.js)`;
        mostrarModalRespuesta(idGenerado, textoMetodo);

        mostrarInfoModal("¡Guardado Exitoso!", `El usuario "${nombre}" fue registrado y guardado permanentemente en el archivo data/usuarios.json del servidor.`, false);

    } catch (error) {
        btnEnviar.disabled = false;
        btnText.classList.remove('d-none');
        btnLoader.classList.add('d-none');

        mostrarInfoModal("Error en Envío POST", "No se pudo conectar con el servidor Node.js. Verifique que la terminal esté ejecutando el backend.", true);
    }
}
