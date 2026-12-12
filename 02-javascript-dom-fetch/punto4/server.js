/**
 * Servidor Node.js Independiente - Punto 4: API Académica Alumnos
 * Ejecutándose en el Puerto 3004
 */

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs/promises';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PUERTO = 3004;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const RUTA_DB = path.join(__dirname, 'data', 'alumnos.json');

app.get('/api/alumnos', async (req, res) => {
    try {
        const contenido = await fs.readFile(RUTA_DB, 'utf-8');
        const alumnos = JSON.parse(contenido);
        res.status(200).json({ ok: true, data: alumnos });
    } catch (err) {
        res.status(500).json({ ok: false });
    }
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PUERTO, () => {
    console.log(`===================================================`);
    console.log(`✅ [PUNTO4] Servidor activo en http://localhost:3004`);
    console.log(`===================================================`);
});
