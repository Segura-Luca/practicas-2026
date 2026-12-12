# 04 · InvesTrend: servidor HTTP sin framework

Sitio sobre inversiones (cripto, bolsa, real estate) servido con el módulo `http` de Node, **sin Express**.

- **Ruteo propio** con `switch` sobre la URL y página 404.
- **Componentes reutilizables**: el servidor reemplaza marcadores como `{{MENU}}` o `{{CLIMA}}` por el HTML de cada módulo.
- **Clima en vivo** según la ubicación (geolocalización por IP + Open-Meteo) y **reloj** que se actualiza cada segundo.
- **Calculadora de interés compuesto** (`/CIC`) con validación.
- Uso de una librería de npm (`upper-case`) dentro del servidor.

## Cómo correrlo

```bash
npm install
npm start           # http://localhost:3000
```
