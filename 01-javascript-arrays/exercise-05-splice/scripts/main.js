import { removeItems, insertItems, replaceItems } from '../modules/arrayLogic.js';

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


let array1 = ["A", "B", "C", "D", "E"]; // Array de letras
let array2 = ["Juan", "Ana", "Luis"]; // Array de nombres
let array3 = ["Rojo", "Verde", "Azul", "Gris"];

// DOM Elements
const removeResult = document.getElementById('removeResult');
const removeBtn = document.getElementById('removeBtn');
const resetRemoveBtn = document.getElementById('resetRemoveBtn');

const insertResult = document.getElementById('insertResult');
const insertBtn = document.getElementById('insertBtn');
const resetInsertBtn = document.getElementById('resetInsertBtn');

const replaceResult = document.getElementById('replaceResult');
const replaceBtn = document.getElementById('replaceBtn');
const resetReplaceBtn = document.getElementById('resetReplaceBtn');
const replacePos1Input = document.getElementById('replacePos1');
const replaceColor1Input = document.getElementById('replaceColor1');
const replacePos2Input = document.getElementById('replacePos2');
const replaceColor2Input = document.getElementById('replaceColor2');
const replaceControls = document.getElementById('replaceControls');

// Regex para validar texto real (solo letras y espacios, mín 2 letras)
const realTextRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{2,}$/;

// Initial States
const initialArray1 = ["A", "B", "C", "D", "E"];
const initialArray2 = ["Juan", "Ana", "Luis"];
const initialArray3 = ["Rojo", "Verde", "Azul", "Gris"];

// Update views
const update = () => {
    removeResult.textContent = `Letras: [${array1.join(', ')}]`;
    insertResult.textContent = `Nombres: [${array2.join(', ')}]`;
    replaceResult.textContent = `Colores: [${array3.join(', ')}]`;
};
update();

// Listeners
removeBtn.addEventListener('click', () => {
    if (array1.length >= 3) {
        removeItems(array1, 1, 2);
        update();
        removeBtn.style.display = 'none';
    }
});

resetRemoveBtn.addEventListener('click', () => {
    array1 = [...initialArray1];
    removeBtn.style.display = 'block';
    update();
});

insertBtn.addEventListener('click', () => {
    insertItems(array2, 1, "Marta");
    update();
    insertBtn.style.display = 'none';
});

resetInsertBtn.addEventListener('click', () => {
    array2 = [...initialArray2];
    insertBtn.style.display = 'block';
    update();
});

replaceBtn.addEventListener('click', () => {
    const pos1 = parseInt(replacePos1Input.value);
    const color1 = replaceColor1Input.value.trim();
    const pos2 = parseInt(replacePos2Input.value);
    const color2 = replaceColor2Input.value.trim();

    if (isNaN(pos1) || isNaN(pos2) || color1 === "" || color2 === "") {
        replaceResult.textContent = "ingresa un dato real";
        replaceResult.classList.add('text-danger');
        return;
    }

    if (!realTextRegex.test(color1) || !realTextRegex.test(color2)) {
        replaceResult.textContent = "ingresa un color real";
        replaceResult.classList.add('text-danger');
        return;
    }

    if (pos1 < 0 || pos1 >= array3.length || pos2 < 0 || pos2 >= array3.length) {
        replaceResult.textContent = "ingresa una posicion real";
        replaceResult.classList.add('text-danger');
        return;
    }

    replaceResult.classList.remove('text-danger');
    replaceItems(array3, pos1, 1, color1);
    replaceItems(array3, pos2, 1, color2);
    update();
    replaceControls.style.display = 'none';
});

resetReplaceBtn.addEventListener('click', () => {
    array3 = [...initialArray3];
    replaceControls.style.display = 'block';
    replacePos1Input.value = "";
    replaceColor1Input.value = "";
    replacePos2Input.value = "";
    replaceColor2Input.value = "";
    replaceResult.classList.remove('text-danger');
    update();
});
