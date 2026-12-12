/**
 * Entry Point: Sitio Web 1 (Puerto 3001)
 * Ejecuta exclusivamente los controladores para el Punto 1 y el Modo Oscuro.
 */

import { inicializarTema } from './ui.js';
import { initPunto1 } from './components/punto1.js';

document.addEventListener('DOMContentLoaded', () => {
    inicializarTema();
    initPunto1();
    console.log("[PUERTO 3001] Sitio Web 1 inicializado.");
});
