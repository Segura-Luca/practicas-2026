import { multiplyBy, toUpperCaseArray, calculateIVA } from '../modules/arrayLogic.js';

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


// DOM Elements
const numInput = document.getElementById('numInput');
const multiplyResult = document.getElementById('multiplyResult');
const multiplyBtn = document.getElementById('multiplyBtn');
const resetMultiplyBtn = document.getElementById('resetMultiplyBtn');

const nameInput = document.getElementById('nameInput');
const upperResult = document.getElementById('upperResult');
const upperBtn = document.getElementById('upperBtn');
const resetUpperBtn = document.getElementById('resetUpperBtn');

const priceInput = document.getElementById('priceInput');
const ivaResult = document.getElementById('ivaResult');
const ivaBtn = document.getElementById('ivaBtn');
const resetIvaBtn = document.getElementById('resetIvaBtn');

// Regex para validar texto real (solo letras y espacios, mín 2 letras)
const realTextRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{2,}$/;

// Listeners
multiplyBtn.addEventListener('click', () => {
    const val = numInput.value.trim();
    if (val === "") {
        multiplyResult.textContent = "ingresa un numero real";
        multiplyResult.classList.add('text-danger');
        return;
    }
    const numbers = val.split(',').map(n => parseFloat(n.trim()));
    if (numbers.some(isNaN)) {
        multiplyResult.textContent = "ingresa un numero real";
        multiplyResult.classList.add('text-danger');
        return;
    }
    multiplyResult.classList.remove('text-danger');
    const res = multiplyBy(numbers, 3);
    multiplyResult.textContent = `Resultado: [${res.join(', ')}]`;
    
    multiplyBtn.style.display = 'none';
    numInput.style.display = 'none';
});

resetMultiplyBtn.addEventListener('click', () => {
    multiplyResult.textContent = "Resultado: []";
    multiplyResult.classList.remove('text-danger');
    multiplyBtn.style.display = 'inline-block';
    numInput.style.display = 'block';
    numInput.value = "";
});

upperBtn.addEventListener('click', () => {
    const val = nameInput.value.trim();
    if (val === "") {
        upperResult.textContent = "ingresa un nombre real";
        upperResult.classList.add('text-danger');
        return;
    }
    const names = val.split(',').map(n => n.trim());
    const invalid = names.some(n => !realTextRegex.test(n));
    if (invalid) {
        upperResult.textContent = "ingresa un nombre real";
        upperResult.classList.add('text-danger');
        return;
    }
    upperResult.classList.remove('text-danger');
    const res = toUpperCaseArray(names);
    upperResult.textContent = `Resultado: [${res.join(', ')}]`;
    
    upperBtn.style.display = 'none';
    nameInput.style.display = 'none';
});

resetUpperBtn.addEventListener('click', () => {
    upperResult.textContent = "Resultado: []";
    upperResult.classList.remove('text-danger');
    upperBtn.style.display = 'inline-block';
    nameInput.style.display = 'block';
    nameInput.value = "";
});

ivaBtn.addEventListener('click', () => {
    const val = priceInput.value.trim();
    if (val === "") {
        ivaResult.textContent = "ingresa un numero real";
        ivaResult.classList.add('text-danger');
        return;
    }
    const prices = val.split(',').map(n => parseFloat(n.trim()));
    if (prices.some(isNaN) || prices.some(p => p < 0)) {
        ivaResult.textContent = "ingresa un numero real";
        ivaResult.classList.add('text-danger');
        return;
    }
    ivaResult.classList.remove('text-danger');
    const res = calculateIVA(prices);
    ivaResult.innerHTML = "";
    res.forEach(item => {
        const div = document.createElement('div');
        div.className = "mb-1 border-bottom pb-1";
        div.innerHTML = `Base: $${item.original} | IVA: $${item.iva.toFixed(2)} | <b>Total: $${item.total.toFixed(2)}</b>`;
        ivaResult.appendChild(div);
    });
    
    ivaBtn.style.display = 'none';
    priceInput.style.display = 'none';
});

resetIvaBtn.addEventListener('click', () => {
    ivaResult.innerHTML = "Resultado: -";
    ivaResult.classList.remove('text-danger');
    ivaBtn.style.display = 'inline-block';
    priceInput.style.display = 'block';
    priceInput.value = "";
});
