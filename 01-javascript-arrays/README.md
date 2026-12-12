# 01 · Métodos de arrays en JavaScript

14 mini-apps, una por método de array. Cada una tiene tres ejercicios con botones para ejecutar y reiniciar, validación de lo que escribe el usuario y modo claro/oscuro.

| Ejercicio | Método | Puerto |
|-----------|--------|--------|
| exercise-01-push | `push()` | 3001 |
| exercise-02-pop | `pop()` | 3002 |
| exercise-03-unshift | `unshift()` | 3003 |
| exercise-04-shift | `shift()` | 3004 |
| exercise-05-splice | `splice()` | 3005 |
| exercise-06-slice | `slice()` | 3006 |
| exercise-07-indexof | `indexOf()` | 3007 |
| exercise-08-includes | `includes()` | 3008 |
| exercise-09-foreach | `forEach()` | 3009 |
| exercise-10-map | `map()` | 3010 |
| exercise-11-filter | `filter()` | 3011 |
| exercise-12-reduce | `reduce()` | 3012 |
| exercise-13-sort | `sort()` | 3013 |
| exercise-14-reverse | `reverse()` | 3014 |

## Estructura de cada ejercicio

```
exercise-XX/
├── modules/arrayLogic.js   lógica pura (funciones exportadas)
├── scripts/main.js         interacción con el DOM
├── pages/index.html        interfaz (Bootstrap)
├── styles/style.css        tema claro/oscuro
└── server.js               Express sirve la página
```

## Cómo correrlo

```bash
cd exercise-10-map
npm install
node server.js      # http://localhost:3010
```
