import { reverseArray, reverseString } from '../modules/arrayLogic.js';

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


const letters = ["A", "B", "C", "D"];
const numbers = [1, 2, 3, 4, 5];

// DOM Elements
const lettersResult = document.getElementById('lettersResult');
const revLettersBtn = document.getElementById('revLettersBtn');
const resetLettersBtn = document.getElementById('resetLettersBtn');

const numsResult = document.getElementById('numsResult');
const revNumsBtn = document.getElementById('revNumsBtn');
const resetNumsBtn = document.getElementById('resetNumsBtn');

const strInput = document.getElementById('strInput');
const strResult = document.getElementById('strResult');
const revStrBtn = document.getElementById('revStrBtn');
const resetStrBtn = document.getElementById('resetStrBtn');

// Regex para validar texto real (solo letras y espacios, mín 2 letras)
const realTextRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{2,}$/;

// Listeners
revLettersBtn.addEventListener('click', () => {
    const res = reverseArray(letters);
    lettersResult.textContent = `Resultado: [${res.join(', ')}]`;
    revLettersBtn.style.display = 'none';
});

resetLettersBtn.addEventListener('click', () => {
    lettersResult.textContent = "Resultado: -";
    revLettersBtn.style.display = 'block';
});

revNumsBtn.addEventListener('click', () => {
    const res = reverseArray(numbers);
    numsResult.textContent = `Resultado: [${res.join(', ')}]`;
    revNumsBtn.style.display = 'none';
});

resetNumsBtn.addEventListener('click', () => {
    numsResult.textContent = "Resultado: -";
    revNumsBtn.style.display = 'block';
});

revStrBtn.addEventListener('click', () => {
    const val = strInput.value.trim();
    if (!realTextRegex.test(val)) {
        strResult.textContent = "ingresa un texto real";
        strResult.classList.add('text-danger');
        return;
    }
    strResult.classList.remove('text-danger');
    
    // Paso 1: Convertir a array explícitamente
    const asArray = val.split('');
    // Paso 2: Revertir
    const reversedArray = [...asArray].reverse();
    // Paso 3: Unir
    const res = reversedArray.join('');
    
    strResult.innerHTML = `
        <div class="mb-1"><strong>Paso 1 (Array):</strong> [${asArray.join(', ')}]</div>
        <div><strong>Paso 2 (Reverso):</strong> ${res}</div>
    `;
    
    revStrBtn.style.display = 'none';
    strInput.style.display = 'none';
});

resetStrBtn.addEventListener('click', () => {
    strResult.textContent = "Resultado: -";
    strResult.classList.remove('text-danger');
    revStrBtn.style.display = 'inline-block';
    strInput.style.display = 'block';
    strInput.value = "";
});
