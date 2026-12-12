/**
 * Entry Point: Sitio Web 2 (Puerto 3002)
 * Ejecuta exclusivamente los controladores para el Punto 2 (Formulario POST) y el Modo Oscuro.
 */

import { inicializarTema } from './ui.js';
import { initPunto2 } from './components/punto2.js';

document.addEventListener('DOMContentLoaded', () => {
    inicializarTema();
    initPunto2();
    console.log("[PUERTO 3002] Sitio Web 2 inicializado.");
});
