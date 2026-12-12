import { sumAll, multiplyAll, sumPrices } from '../modules/arrayLogic.js';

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
const sumInput = document.getElementById('sumInput');
const sumResult = document.getElementById('sumResult');
const sumBtn = document.getElementById('sumBtn');
const resetSumBtn = document.getElementById('resetSumBtn');

const multInput = document.getElementById('multInput');
const multiplyResult = document.getElementById('multiplyResult');
const multiplyBtn = document.getElementById('multiplyBtn');
const resetMultiplyBtn = document.getElementById('resetMultiplyBtn');

const priceInput = document.getElementById('priceInput');
const pricesResult = document.getElementById('pricesResult');
const pricesBtn = document.getElementById('pricesBtn');
const resetPricesBtn = document.getElementById('resetPricesBtn');

// Listeners
sumBtn.addEventListener('click', () => {
    const val = sumInput.value.trim();
    if (val === "") {
        sumResult.textContent = "ingresa un numero real";
        sumResult.classList.add('text-danger');
        return;
    }
    const numbers = val.split(',').map(n => parseFloat(n.trim()));
    if (numbers.some(isNaN)) {
        sumResult.textContent = "ingresa un numero real";
        sumResult.classList.add('text-danger');
        return;
    }
    sumResult.classList.remove('text-danger');
    const total = sumAll(numbers);
    sumResult.textContent = `Total: ${total}`;
    
    sumBtn.style.display = 'none';
    sumInput.style.display = 'none';
});

resetSumBtn.addEventListener('click', () => {
    sumResult.textContent = "Total: -";
    sumResult.classList.remove('text-danger');
    sumBtn.style.display = 'inline-block';
    sumInput.style.display = 'block';
    sumInput.value = "";
});

multiplyBtn.addEventListener('click', () => {
    const val = multInput.value.trim();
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
    const total = multiplyAll(numbers);
    multiplyResult.textContent = `Total: ${total}`;
    
    multiplyBtn.style.display = 'none';
    multInput.style.display = 'none';
});

resetMultiplyBtn.addEventListener('click', () => {
    multiplyResult.textContent = "Total: -";
    multiplyResult.classList.remove('text-danger');
    multiplyBtn.style.display = 'inline-block';
    multInput.style.display = 'block';
    multInput.value = "";
});

pricesBtn.addEventListener('click', () => {
    const val = priceInput.value.trim();
    if (val === "") {
        pricesResult.textContent = "ingresa un numero real";
        pricesResult.classList.add('text-danger');
        return;
    }
    const prices = val.split(',').map(n => parseFloat(n.trim()));
    if (prices.some(isNaN) || prices.some(p => p < 0)) {
        pricesResult.textContent = "ingresa un numero real";
        pricesResult.classList.add('text-danger');
        return;
    }
    pricesResult.classList.remove('text-danger');
    const productsArr = prices.map((p) => ({ precio: p }));
    const total = sumPrices(productsArr);
    pricesResult.textContent = `Total Carrito: $${total.toFixed(2)}`;
    
    pricesBtn.style.display = 'none';
    priceInput.style.display = 'none';
});

resetPricesBtn.addEventListener('click', () => {
    pricesResult.textContent = "Total: -";
    pricesResult.classList.remove('text-danger');
    pricesBtn.style.display = 'inline-block';
    priceInput.style.display = 'block';
    priceInput.value = "";
});
