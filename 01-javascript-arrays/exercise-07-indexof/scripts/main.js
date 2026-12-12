import { findIndex, getSearchMessage } from '../modules/arrayLogic.js';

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


const animals = ["gato", "perro", "loro"];
const numbers = [10, 20, 30, 40, 50];
const cities = ["Londres", "París", "Berlín"];

// DOM Elements
const dogResult = document.getElementById('dogResult');
const findDogBtn = document.getElementById('findDogBtn');
const resetDogBtn = document.getElementById('resetDogBtn');

const numResult = document.getElementById('numResult');
const find50Btn = document.getElementById('find50Btn');
const resetNumBtn = document.getElementById('resetNumBtn');

const cityResult = document.getElementById('cityResult');
const findMadridBtn = document.getElementById('findMadridBtn');
const resetCityBtn = document.getElementById('resetCityBtn');

// Listeners
findDogBtn.addEventListener('click', () => {
    const idx = findIndex(animals, "perro");
    dogResult.textContent = `Índice: ${idx}`;
    findDogBtn.style.display = 'none';
});

resetDogBtn.addEventListener('click', () => {
    dogResult.textContent = "Índice: -";
    findDogBtn.style.display = 'block';
});

find50Btn.addEventListener('click', () => {
    const idx = findIndex(numbers, 50);
    numResult.textContent = `Índice: ${idx}`;
    find50Btn.style.display = 'none';
});

resetNumBtn.addEventListener('click', () => {
    numResult.textContent = "Índice: -";
    find50Btn.style.display = 'block';
});

findMadridBtn.addEventListener('click', () => {
    const msg = getSearchMessage(cities, "Madrid");
    cityResult.textContent = msg;
    if (msg.startsWith('Error')) {
        cityResult.classList.add('text-danger');
    } else {
        cityResult.classList.remove('text-danger');
    }
    findMadridBtn.style.display = 'none';
});

resetCityBtn.addEventListener('click', () => {
    cityResult.textContent = "Resultado: -";
    cityResult.classList.remove('text-danger');
    findMadridBtn.style.display = 'block';
});
