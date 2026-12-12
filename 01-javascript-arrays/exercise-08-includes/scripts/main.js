import { checkExists, verifyAndSum } from '../modules/arrayLogic.js';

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


const roles = ["user", "editor", "guest"];
const colors = ["rojo", "azul", "verde", "amarillo"];
const numbers = [5, 10, 15, 20];

// DOM Elements
const adminResult = document.getElementById('adminResult');
const checkAdminBtn = document.getElementById('checkAdminBtn');
const resetAdminBtn = document.getElementById('resetAdminBtn');

const greenResult = document.getElementById('greenResult');
const checkGreenBtn = document.getElementById('checkGreenBtn');
const resetGreenBtn = document.getElementById('resetGreenBtn');

const numInput = document.getElementById('numInput');
const sumResult = document.getElementById('sumResult');
const sumBtn = document.getElementById('sumBtn');
const resetSumBtn = document.getElementById('resetSumBtn');

// Listeners
checkAdminBtn.addEventListener('click', () => {
    const exists = checkExists(roles, "admin");
    adminResult.textContent = exists ? "Sí, existe admin." : "No, no existe admin.";
    adminResult.style.color = exists ? "var(--success)" : "var(--warning)";
    checkAdminBtn.style.display = 'none';
});

resetAdminBtn.addEventListener('click', () => {
    adminResult.textContent = "Resultado: -";
    adminResult.style.color = "inherit";
    checkAdminBtn.style.display = 'block';
});

checkGreenBtn.addEventListener('click', () => {
    const exists = checkExists(colors, "verde");
    greenResult.textContent = exists ? "Sí, está el verde." : "No está el verde.";
    greenResult.style.color = exists ? "var(--success)" : "var(--warning)";
    checkGreenBtn.style.display = 'none';
});

resetGreenBtn.addEventListener('click', () => {
    greenResult.textContent = "Resultado: -";
    greenResult.style.color = "inherit";
    checkGreenBtn.style.display = 'block';
});

const initialNumbers = [5, 10, 15, 20];

sumBtn.addEventListener('click', () => {
    const valStr = numInput.value.trim();
    if (valStr === "") {
        sumResult.textContent = "ingresa un numero real";
        sumResult.classList.add('text-danger');
        return;
    }
    const val = parseInt(valStr);
    if (isNaN(val)) {
        sumResult.textContent = "ingresa un numero real";
        sumResult.classList.add('text-danger');
        return;
    }
    sumResult.classList.remove('text-danger');
    
    if (!numbers.includes(val)) {
        numbers.push(val);
        sumResult.textContent = `Agregado. Array: [${numbers.join(', ')}]`;
        sumResult.classList.remove('text-warning');
        sumResult.classList.add('text-success');
    } else {
        sumResult.textContent = `Ya existe en el array.`;
        sumResult.classList.add('text-warning');
    }
    
    numInput.value = "";
});

resetSumBtn.addEventListener('click', () => {
    numbers.length = 0;
    numbers.push(...initialNumbers);
    sumResult.textContent = "Resultado: -";
    sumResult.classList.remove('text-danger', 'text-warning', 'text-success');
    numInput.value = "";
});
