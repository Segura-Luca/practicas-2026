# 05 · Formularios con Express

| Punto | Qué hace | Puerto |
|-------|----------|--------|
| punto1 | Suscripción con validación **en el servidor** usando `express-validator` (campos obligatorios y formato de email); devuelve los errores en JSON | 3001 |
| punto2 | CMS de noticias: formulario completo (titular, cuerpo, categoría, autor, imagen, fecha, prioridad) que publica con `POST /api/noticias` | 3002 |
| punto3 | Registro de miembros con validación **en el cliente**: RegEx, edad coherente con la fecha de nacimiento, campos condicionales (hijos) y listado de registrados | 4000 |

## Cómo correrlo

```bash
cd punto1
npm install
npm start
```
