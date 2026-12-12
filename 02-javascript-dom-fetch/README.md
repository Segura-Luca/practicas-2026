# 02 · Consumo de APIs con Fetch y Axios

Cuatro sitios independientes. En cada uno se puede elegir si las peticiones se hacen con **Fetch** o con **Axios**.

| Punto | Qué hace | Puerto |
|-------|----------|--------|
| punto1 | Directorio de usuarios: trae nombres y emails de una API externa ([JSONPlaceholder](https://jsonplaceholder.typicode.com)) | 3001 |
| punto2 | Registro de usuarios: formulario validado con RegEx que hace `POST` y guarda en `data/usuarios.json` | 3002 |
| punto3 | Buscador instantáneo: filtra usuarios por nombre mientras escribís | 3003 |
| punto4 | API académica propia: el servidor expone `GET /api/alumnos` y el front la consume | 3004 |

El código del front está separado en servicios (`fetchService.js`, `axiosService.js`), componentes y UI.

## Cómo correrlo

```bash
cd punto2
npm install
npm start           # http://localhost:3002
```
