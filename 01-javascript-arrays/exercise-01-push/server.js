// Este archivo es el "servidor". Su único trabajo es entregar la página web
// cuando alguien escribe la dirección en el navegador.

import express from 'express'; // El cartero que entrega los archivos
import path from 'path'; // Ayudante para encontrar las carpetas
import { fileURLToPath } from 'url';

// Configuramos dónde estamos parados en la computadora
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001; // El "número de puerta" por donde atiende el servidor

// Le decimos al servidor que permita ver los archivos de esta carpeta (fotos, estilos, etc.)
app.use(express.static(path.join(__dirname)));

// Cuando alguien entra a la dirección principal, le entregamos el archivo 'index.html'
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'pages', 'index.html'));
});

// Empezamos a escuchar a los usuarios
app.listen(PORT, () => {
    console.log('Servidor listo en: http://localhost:' + PORT);
});
