import { getSlice, getLastN } from '../modules/arrayLogic.js';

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


const numbers = [10, 20, 30, 40, 50, 60];
const movies = ["Inception", "Matrix", "Interstellar", "Gladiator", "Avatar", "Titanic"];

// DOM Elements
const firstResult = document.getElementById('firstResult');
const sliceFirstBtn = document.getElementById('sliceFirstBtn');
const resetFirstBtn = document.getElementById('resetFirstBtn');

const partialResult = document.getElementById('partialResult');
const slicePartialBtn = document.getElementById('slicePartialBtn');
const resetPartialBtn = document.getElementById('resetPartialBtn');

const lastResult = document.getElementById('lastResult');
const sliceLastBtn = document.getElementById('sliceLastBtn');
const resetLastBtn = document.getElementById('resetLastBtn');

// Initial setup
const originalAlert = document.querySelector('.exercise-card.text-center code');
if (originalAlert) {
    originalAlert.textContent = `números: [10, 20, 30, 40, 50, 60] · películas: ["Inception", "Matrix", "Interstellar", "Gladiator", "Avatar", "Titanic"]`;
}

// Listeners
sliceFirstBtn.addEventListener('click', () => {
    const res = getSlice(numbers, 0, 3);
    firstResult.textContent = `Copia: [${res.join(', ')}]`;
    sliceFirstBtn.style.display = 'none';
});

resetFirstBtn.addEventListener('click', () => {
    firstResult.textContent = "Copia: []";
    sliceFirstBtn.style.display = 'block';
});

slicePartialBtn.addEventListener('click', () => {
    const res = getSlice(movies, 2, 5);
    partialResult.textContent = `Copia: [${res.join(', ')}]`;
    slicePartialBtn.style.display = 'none';
});

resetPartialBtn.addEventListener('click', () => {
    partialResult.textContent = "Copia: []";
    slicePartialBtn.style.display = 'block';
});

sliceLastBtn.addEventListener('click', () => {
    const res = getLastN(movies, 3);
    lastResult.textContent = `Copia: [${res.join(', ')}]`;
    sliceLastBtn.style.display = 'none';
});

resetLastBtn.addEventListener('click', () => {
    lastResult.textContent = "Copia: []";
    sliceLastBtn.style.display = 'block';
});
