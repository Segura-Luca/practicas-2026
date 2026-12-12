/**
 * Servidor Node.js Independiente - Punto 3: Buscador por Coincidencia
 * Ejecutándose en el Puerto 3003
 */

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PUERTO = 3003;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PUERTO, () => {
    console.log(`===================================================`);
    console.log(`✅ [PUNTO3] Servidor activo en http://localhost:3003`);
    console.log(`===================================================`);
});
