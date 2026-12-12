/**
 * Entry Point: Sitio Web 3 (Puerto 3003)
 * Ejecuta exclusivamente los controladores para el Punto 3 (Buscador) y el Modo Oscuro.
 */

import { inicializarTema } from './ui.js';
import { initPunto3 } from './components/punto3.js';

document.addEventListener('DOMContentLoaded', () => {
    inicializarTema();
    initPunto3();
    console.log("[PUERTO 3003] Sitio Web 3 inicializado.");
});
