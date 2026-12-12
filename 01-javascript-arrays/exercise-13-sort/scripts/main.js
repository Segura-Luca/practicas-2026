import { sortNumbers, sortWords, sortByAge } from '../modules/arrayLogic.js';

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


let people = [];

// DOM Elements
const numInput = document.getElementById('numInput');
const numResult = document.getElementById('numResult');
const sortNumBtn = document.getElementById('sortNumBtn');
const resetNumBtn = document.getElementById('resetNumBtn');

const wordInput = document.getElementById('wordInput');
const wordsResult = document.getElementById('wordsResult');
const sortWordsBtn = document.getElementById('sortWordsBtn');
const resetWordsBtn = document.getElementById('resetWordsBtn');

const ageNameInput = document.getElementById('ageNameInput');
const ageValueInput = document.getElementById('ageValueInput');
const addAgeBtn = document.getElementById('addAgeBtn');
const ageResult = document.getElementById('ageResult');
const sortAgeBtn = document.getElementById('sortAgeBtn');
const resetAgeBtn = document.getElementById('resetAgeBtn');

// Regex para validar texto real (solo letras y espacios, mín 2 letras)
const realTextRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{2,}$/;

// Listeners
sortNumBtn.addEventListener('click', () => {
    const val = numInput.value.trim();
    if (val === "") {
        numResult.textContent = "ingresa un numero real";
        numResult.classList.add('text-danger');
        return;
    }
    const numbers = val.split(',').map(n => parseFloat(n.trim()));
    if (numbers.some(isNaN)) {
        numResult.textContent = "ingresa un numero real";
        numResult.classList.add('text-danger');
        return;
    }
    numResult.classList.remove('text-danger');
    const res = sortNumbers(numbers);
    numResult.textContent = `Ordenado: [${res.join(', ')}]`;
    
    sortNumBtn.style.display = 'none';
    numInput.style.display = 'none';
});

resetNumBtn.addEventListener('click', () => {
    numResult.textContent = "Resultado: -";
    numResult.classList.remove('text-danger');
    sortNumBtn.style.display = 'inline-block';
    numInput.style.display = 'block';
    numInput.value = "";
});

sortWordsBtn.addEventListener('click', () => {
    const val = wordInput.value.trim();
    if (val === "") {
        wordsResult.textContent = "ingresa una palabra real";
        wordsResult.classList.add('text-danger');
        return;
    }
    const wordsArr = val.split(',').map(w => w.trim());
    if (wordsArr.some(w => !realTextRegex.test(w))) {
        wordsResult.textContent = "ingresa una palabra real";
        wordsResult.classList.add('text-danger');
        return;
    }
    wordsResult.classList.remove('text-danger');
    const res = sortWords(wordsArr);
    wordsResult.textContent = `Ordenado: [${res.join(', ')}]`;
    
    sortWordsBtn.style.display = 'none';
    wordInput.style.display = 'none';
});

resetWordsBtn.addEventListener('click', () => {
    wordsResult.textContent = "Resultado: -";
    wordsResult.classList.remove('text-danger');
    sortWordsBtn.style.display = 'inline-block';
    wordInput.style.display = 'block';
    wordInput.value = "";
});

addAgeBtn.addEventListener('click', () => {
    const name = ageNameInput.value.trim();
    const age = parseInt(ageValueInput.value);
    
    if (!realTextRegex.test(name)) {
        ageResult.textContent = "ingresa un nombre real";
        ageResult.classList.add('text-danger');
        return;
    }
    if (isNaN(age) || age < 0) {
        ageResult.textContent = "ingresa un numero real";
        ageResult.classList.add('text-danger');
        return;
    }
    
    ageResult.classList.remove('text-danger');
    people.push({ nombre: name, edad: age });
    ageResult.textContent = `Personas: [${people.map(p => `${p.nombre} (${p.edad})`).join(', ')}]`;
    ageNameInput.value = "";
    ageValueInput.value = "";
});

sortAgeBtn.addEventListener('click', () => {
    if (people.length === 0) return;
    const res = sortByAge(people);
    ageResult.innerHTML = "<strong>Ordenados por edad:</strong><br>";
    res.forEach(p => {
        const div = document.createElement('div');
        div.className = "mb-1 border-bottom pb-1";
        div.textContent = `${p.nombre} - ${p.edad} años`;
        ageResult.appendChild(div);
    });
    addAgeBtn.style.display = 'none';
    sortAgeBtn.style.display = 'none';
    ageNameInput.style.display = 'none';
    ageValueInput.style.display = 'none';
});

resetAgeBtn.addEventListener('click', () => {
    people = [];
    ageResult.textContent = "Personas: []";
    ageResult.classList.remove('text-danger');
    addAgeBtn.style.display = 'inline-block';
    sortAgeBtn.style.display = 'inline-block';
    ageNameInput.style.display = 'block';
    ageValueInput.style.display = 'block';
    ageNameInput.value = "";
    ageValueInput.value = "";
});
