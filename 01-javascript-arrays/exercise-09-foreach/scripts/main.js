import { greetAll, doubleNumbers, showInfo } from '../modules/arrayLogic.js';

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


const names = ["Ana", "Luis", "Marta", "Jorge"];
const numbers = [1, 5, 10, 20];
const people = [
    { nombre: "Carlos", edad: 25 },
    { nombre: "Sofía", edad: 30 },
    { nombre: "Pedro", edad: 18 }
];

// DOM Elements
const greetResult = document.getElementById('greetResult');
const greetBtn = document.getElementById('greetBtn');
const resetGreetBtn = document.getElementById('resetGreetBtn');
const greetArrayDisplay = document.getElementById('greetArrayDisplay');

const doubleResult = document.getElementById('doubleResult');
const doubleBtn = document.getElementById('doubleBtn');
const resetDoubleBtn = document.getElementById('resetDoubleBtn');
const doubleArrayDisplay = document.getElementById('doubleArrayDisplay');

const infoResult = document.getElementById('infoResult');
const infoBtn = document.getElementById('infoBtn');
const resetInfoBtn = document.getElementById('resetInfoBtn');
const infoArrayDisplay = document.getElementById('infoArrayDisplay');

// Mostrar arrays iniciales
const showInitials = () => {
    greetArrayDisplay.textContent = `Nombres: [${names.join(', ')}]`;
    doubleArrayDisplay.textContent = `Números: [${numbers.join(', ')}]`;
    infoArrayDisplay.textContent = `Personas: [${people.map(p => `{${p.nombre}, ${p.edad}}`).join(', ')}]`;
};
showInitials();

// Listeners
greetBtn.addEventListener('click', () => {
    greetResult.innerHTML = "";
    greetAll(names, (msg) => {
        const p = document.createElement('p');
        p.className = "mb-1";
        p.textContent = msg;
        greetResult.appendChild(p);
    });
    greetBtn.style.display = 'none';
    greetArrayDisplay.style.display = 'none';
});

resetGreetBtn.addEventListener('click', () => {
    greetResult.innerHTML = "";
    greetBtn.style.display = 'block';
    greetArrayDisplay.style.display = 'block';
});

doubleBtn.addEventListener('click', () => {
    doubleResult.innerHTML = "";
    doubleNumbers(numbers, (res) => {
        const span = document.createElement('span');
        span.className = "badge bg-secondary me-1";
        span.textContent = res;
        doubleResult.appendChild(span);
    });
    doubleBtn.style.display = 'none';
    doubleArrayDisplay.style.display = 'none';
});

resetDoubleBtn.addEventListener('click', () => {
    doubleResult.innerHTML = "";
    doubleBtn.style.display = 'block';
    doubleArrayDisplay.style.display = 'block';
});

infoBtn.addEventListener('click', () => {
    infoResult.innerHTML = "";
    showInfo(people, (msg) => {
        const div = document.createElement('div');
        div.className = "border-bottom py-1";
        div.textContent = msg;
        infoResult.appendChild(div);
    });
    infoBtn.style.display = 'none';
    infoArrayDisplay.style.display = 'none';
});

resetInfoBtn.addEventListener('click', () => {
    infoResult.innerHTML = "";
    infoBtn.style.display = 'block';
    infoArrayDisplay.style.display = 'block';
});
