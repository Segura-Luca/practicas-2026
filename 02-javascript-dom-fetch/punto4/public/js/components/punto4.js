/**
 * Componente: Punto 4 del TP
 * Realiza consultas HTTP hacia nuestra propia API local (/api/alumnos) servida
 * por Node.js y renderiza la información académica en tarjetas responsivas.
 * Soporta ejecución dual con Fetch o Axios.
 */

import { getWithFetch } from '../services/fetchService.js';
import { getWithAxios } from '../services/axiosService.js';
import { mostrarInfoModal } from '../ui.js';

// Ruta relativa al propio servidor Node.js
const LOCAL_API_URL = '/api/alumnos';

/**
 * Inicializa los controladores e interruptores del Punto 4.
 */
export function initPunto4() {
    const btnObtener = document.getElementById('btnObtenerP4');
    const badgeTech = document.getElementById('badgeTechP4');
    const radiosTech = document.querySelectorAll('input[name="tech-p4"]');

    // Cambiar texto de medalla al alternar tecnología
    radiosTech.forEach(radio => {
        radio.addEventListener('change', (e) => {
            const tech = e.target.value.toUpperCase();
            badgeTech.textContent = `Modo actual: ${tech}`;
            badgeTech.className = tech === 'FETCH' 
                ? 'badge bg-info-subtle text-info border border-info-subtle px-3 py-2 rounded-pill'
                : 'badge bg-success-subtle text-success border border-success-subtle px-3 py-2 rounded-pill';
        });
    });

    // Evento de clic para consultar nuestro servidor Express
    btnObtener.addEventListener('click', async () => {
        const techSeleccionada = document.querySelector('input[name="tech-p4"]:checked').value;
        await consultarAPILocal(techSeleccionada);
    });
}

/**
 * Llama a /api/alumnos e inyecta la lista de estudiantes en el DOM.
 * @param {string} tecnologia - "fetch" o "axios"
 */
async function consultarAPILocal(tecnologia) {
    const contenedor = document.getElementById('resultadosP4');
    const loader = document.getElementById('loaderP4');

    contenedor.innerHTML = '';
    loader.classList.remove('d-none');

    try {
        let respuestaJSON;

        if (tecnologia === 'fetch') {
            respuestaJSON = await getWithFetch(LOCAL_API_URL);
        } else {
            respuestaJSON = await getWithAxios(LOCAL_API_URL);
        }

        loader.classList.add('d-none');

        // El endpoint local devuelve un objeto: { ok: true, total: X, data: [...] }
        const alumnos = respuestaJSON.data || [];

        if (alumnos.length === 0) {
            contenedor.innerHTML = `<div class="col-12 text-center text-muted">No hay alumnos cargados en la base de datos local.</div>`;
            return;
        }

        // Renderizado de tarjetas de alumnos en grilla Bootstrap
        alumnos.forEach(alumno => {
            const col = document.createElement('div');
            col.className = 'col-md-6 col-lg-4';

            // Determinar color de la medalla de estado
            const colorEstado = alumno.estado === 'Aprobado' ? 'success' : 'warning';

            col.innerHTML = `
                <div class="card h-100 border shadow-sm rounded-4 p-3 student-card">
                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <span class="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill">
                                Estudiante ID #${alumno.id}
                            </span>
                            <span class="badge bg-${colorEstado}-subtle text-${colorEstado} border border-${colorEstado}-subtle rounded-pill">
                                ${alumno.estado}
                            </span>
                        </div>
                        <h5 class="fw-bold mb-1">${alumno.nombre}</h5>
                        <p class="text-secondary small mb-3"><i class="bi bi-envelope me-1"></i>${alumno.email}</p>
                        
                        <div class="bg-body-tertiary rounded-3 p-3 border d-flex justify-content-between align-items-center">
                            <div>
                                <small class="text-muted d-block" style="font-size: 0.75rem;">CURSO INSCRIPTO</small>
                                <span class="fw-semibold small text-primary">${alumno.curso}</span>
                            </div>
                            <div class="text-end ps-2 border-start">
                                <small class="text-muted d-block" style="font-size: 0.75rem;">PROMEDIO</small>
                                <span class="fs-4 fw-bold text-body">${alumno.promedio.toFixed(1)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            contenedor.appendChild(col);
        });

    } catch (error) {
        loader.classList.add('d-none');
        mostrarInfoModal("Error en Servidor Local", "No se pudo contactar al endpoint /api/alumnos. Asegúrese de que Node.js esté ejecutando el backend.", true);
    }
}
