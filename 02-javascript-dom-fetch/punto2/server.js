/**
 * Servidor Node.js Independiente - Punto 2: Formulario Registro POST
 * Ejecutándose en el Puerto 3002
 */

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs/promises';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PUERTO = 3002;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const RUTA_DB = path.join(__dirname, 'data', 'usuarios.json');

app.post('/api/usuarios', async (req, res) => {
    try {
        const { name, email, username } = req.body;
        if (!name || !email) return res.status(400).json({ ok: false });

        const act = await fs.readFile(RUTA_DB, 'utf-8').catch(() => '[]');
        const usuarios = JSON.parse(act || '[]');
        const nuevoId = usuarios.length > 0 ? usuarios[usuarios.length - 1].id + 1 : 1;

        const nuevoUsuario = {
            id: nuevoId,
            name,
            email,
            username: username || name.toLowerCase().replace(/\s+/g, '.'),
            fechaRegistro: new Date().toISOString()
        };

        usuarios.push(nuevoUsuario);
        await fs.writeFile(RUTA_DB, JSON.stringify(usuarios, null, 4), 'utf-8');

        console.log(`[PUNTO 2] Nuevo usuario persistido en data/usuarios.json con ID #${nuevoId}`);
        res.status(201).json({ ok: true, id: nuevoId, data: nuevoUsuario });
    } catch (err) {
        console.error(err);
        res.status(500).json({ ok: false });
    }
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PUERTO, () => {
    console.log(`===================================================`);
    console.log(`✅ [PUNTO2] Servidor activo en http://localhost:3002`);
    console.log(`===================================================`);
});
