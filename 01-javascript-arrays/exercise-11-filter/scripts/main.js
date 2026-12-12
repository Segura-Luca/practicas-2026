import { filterGreaterThan, filterLongWords, filterActiveUsers } from '../modules/arrayLogic.js';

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


let users = [];

// DOM Elements
const numInput = document.getElementById('numInput');
const numResult = document.getElementById('numResult');
const filterNumBtn = document.getElementById('filterNumBtn');

const wordInput = document.getElementById('wordInput');
const wordsResult = document.getElementById('wordsResult');
const filterWordsBtn = document.getElementById('filterWordsBtn');

const userNameInput = document.getElementById('userNameInput');
const userStatusInput = document.getElementById('userStatusInput');
const addUserBtn = document.getElementById('addUserBtn');
const usersResult = document.getElementById('usersResult');
const filterUsersBtn = document.getElementById('filterUsersBtn');
const resetUsersBtn = document.getElementById('resetUsersBtn');

const resetNumBtn = document.getElementById('resetNumBtn');
const resetWordsBtn = document.getElementById('resetWordsBtn');

// Regex para validar texto real (solo letras y espacios, mín 2 letras)
const realTextRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{2,}$/;

// Listeners
filterNumBtn.addEventListener('click', () => {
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
    const res = filterGreaterThan(numbers, 10);
    numResult.textContent = `Resultado (>10): [${res.join(', ')}]`;
    
    filterNumBtn.style.display = 'none';
    numInput.style.display = 'none';
});

resetNumBtn.addEventListener('click', () => {
    numResult.textContent = "Resultado: []";
    numResult.classList.remove('text-danger');
    filterNumBtn.style.display = 'inline-block';
    numInput.style.display = 'block';
    numInput.value = "";
});

filterWordsBtn.addEventListener('click', () => {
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
    const res = filterLongWords(wordsArr, 5);
    wordsResult.textContent = `Resultado (>5 letras): [${res.join(', ')}]`;
    
    filterWordsBtn.style.display = 'none';
    wordInput.style.display = 'none';
});

resetWordsBtn.addEventListener('click', () => {
    wordsResult.textContent = "Resultado: []";
    wordsResult.classList.remove('text-danger');
    filterWordsBtn.style.display = 'inline-block';
    wordInput.style.display = 'block';
    wordInput.value = "";
});

addUserBtn.addEventListener('click', () => {
    const name = userNameInput.value.trim();
    if (!realTextRegex.test(name)) {
        usersResult.textContent = "ingresa un nombre real";
        usersResult.classList.add('text-danger');
        return;
    }
    usersResult.classList.remove('text-danger');
    const status = userStatusInput.value === 'activo';
    users.push({ nombre: name, activo: status });
    usersResult.textContent = `Usuarios: [${users.map(u => `${u.nombre} (${u.activo ? 'Activo' : 'Inactivo'})`).join(', ')}]`;
    userNameInput.value = "";
});

filterUsersBtn.addEventListener('click', () => {
    if (users.length === 0) return;
    const res = filterActiveUsers(users);
    usersResult.innerHTML = "<strong>Activos:</strong><br>";
    res.forEach(user => {
        const div = document.createElement('div');
        div.className = "mb-1 border-bottom pb-1 text-success";
        div.textContent = `${user.nombre}`;
        usersResult.appendChild(div);
    });
    addUserBtn.style.display = 'none';
    filterUsersBtn.style.display = 'none';
    userNameInput.style.display = 'none';
    userStatusInput.style.display = 'none';
});

resetUsersBtn.addEventListener('click', () => {
    users = [];
    usersResult.textContent = "Usuarios: []";
    usersResult.classList.remove('text-danger');
    addUserBtn.style.display = 'inline-block';
    filterUsersBtn.style.display = 'inline-block';
    userNameInput.style.display = 'block';
    userStatusInput.style.display = 'block';
    userNameInput.value = "";
});
