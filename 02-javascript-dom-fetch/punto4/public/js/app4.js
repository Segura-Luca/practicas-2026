/**
 * Entry Point: Sitio Web 4 (Puerto 3004)
 * Ejecuta exclusivamente los controladores para el Punto 4 (API Alumnos) y el Modo Oscuro.
 */

import { inicializarTema } from './ui.js';
import { initPunto4 } from './components/punto4.js';

document.addEventListener('DOMContentLoaded', () => {
    inicializarTema();
    initPunto4();
    console.log("[PUERTO 3004] Sitio Web 4 inicializado.");
});
