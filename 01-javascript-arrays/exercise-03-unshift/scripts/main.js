import { addAtStart, formatUsers } from '../modules/arrayLogic.js';

// Theme Logic
const themeToggle = document.getElementById('themeToggle');
const currentTheme = localStorage.getItem('theme') || 'dark';

if (currentTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        if (theme === 'light') {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
        }
    });
}


const colors = [];
const tasks = ["Lavar platos", "Estudiar JS", "Hacer ejercicio"]; // 3 tareas ya creadas
const users = [];

// DOM Elements
const colorInput = document.getElementById('colorInput');
const addColorBtn = document.getElementById('addColorBtn');
const resetColorBtn = document.getElementById('resetColorBtn');
const colorResult = document.getElementById('colorResult');

const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const resetTaskBtn = document.getElementById('resetTaskBtn');
const taskResult = document.getElementById('taskResult');

const userInput = document.getElementById('userInput');
const addUserBtn = document.getElementById('addUserBtn');
const resetUserBtn = document.getElementById('resetUserBtn');
const userResult = document.getElementById('userResult');

// Regex para validar texto real (solo letras y espacios, mín 2 letras)
const realTextRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{2,}$/;
// Regex para nombre de usuario (letras y números, mín 1 caracter, sin caracteres especiales raros)
const usernameRegex = /^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\s]{1,}$/;

// Inicializar vistas
const initialTasks = ["Lavar platos", "Estudiar JS", "Hacer ejercicio"];
taskResult.textContent = `Pendientes: [${tasks.join(', ')}]`;

// Event Listeners
addColorBtn.addEventListener('click', () => {
    const val = colorInput.value.trim();
    if (!realTextRegex.test(val)) {
        colorResult.textContent = "ingresa un color real";
        colorResult.classList.add('text-danger');
        return;
    }
    colorResult.classList.remove('text-danger');
    addAtStart(colors, val);
    colorResult.textContent = `Colores: [${colors.join(', ')}]`;
    colorInput.value = "";

    if (colors.length >= 3) {
        addColorBtn.style.display = 'none';
        colorInput.style.display = 'none';
    }
});

resetColorBtn.addEventListener('click', () => {
    colors.length = 0;
    colorResult.textContent = "Colores: []";
    colorResult.classList.remove('text-danger');
    addColorBtn.style.display = 'inline-block';
    colorInput.style.display = 'block';
    colorInput.value = "";
});

addTaskBtn.addEventListener('click', () => {
    const val = taskInput.value.trim();
    if (!realTextRegex.test(val)) {
        taskResult.textContent = "ingresa una tarea real";
        taskResult.classList.add('text-danger');
        return;
    }
    taskResult.classList.remove('text-danger');
    addAtStart(tasks, val);
    taskResult.textContent = `Pendientes: [${tasks.join(', ')}]`;
    taskInput.value = "";
});

resetTaskBtn.addEventListener('click', () => {
    tasks.length = 0;
    tasks.push(...initialTasks);
    taskResult.textContent = `Pendientes: [${tasks.join(', ')}]`;
    taskResult.classList.remove('text-danger');
    taskInput.value = "";
});

addUserBtn.addEventListener('click', () => {
    const val = userInput.value.trim();
    if (!usernameRegex.test(val)) {
        userResult.textContent = "ingresa un nombre real";
        userResult.classList.add('text-danger');
        return;
    }
    userResult.classList.remove('text-danger');
    addAtStart(users, val);
    userResult.textContent = formatUsers(users);
    userInput.value = "";
});

resetUserBtn.addEventListener('click', () => {
    users.length = 0;
    userResult.textContent = "Nadie conectado";
    userResult.classList.remove('text-danger');
    userInput.value = "";
});
