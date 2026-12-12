// Este archivo es el "cerebro" de la pantalla. 
// Se encarga de escuchar cuando haces clic y decidir qué mostrar.

import { addElement, isGreater } from '../modules/arrayLogic.js';

// Theme Logic
const themeToggle = document.getElementById('themeToggle');
const currentTheme = localStorage.getItem('theme') || 'dark';

if (currentTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
}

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

// Aquí guardamos los datos que vamos recolectando mientras usas la página
const fruits = []; // Lista de frutas vacía al empezar
const friends = ["Juan", "María", "Pedro"]; // Esta lista ya viene con 3 nombres
let lastNumber = null; // Guardamos el último número que escribiste para comparar
const numberSequence = [10, 20, 30]; // Lista de números que ya existen

// Buscamos los elementos en la página (botones, cajas de texto, etc.) para poder usarlos
const fruitInput = document.getElementById('fruitInput');
const addFruitBtn = document.getElementById('addFruitBtn');
const resetFruitBtn = document.getElementById('resetFruitBtn');
const fruitResult = document.getElementById('fruitResult');

const friendInput = document.getElementById('friendInput');
const addFriendBtn = document.getElementById('addFriendBtn');
const friendResult = document.getElementById('friendResult');
const resetFriendBtn = document.getElementById('resetFriendBtn');

const numberInput = document.getElementById('numberInput');
const checkNumberBtn = document.getElementById('checkNumberBtn');
const resetNumberBtn = document.getElementById('resetNumberBtn');
const numberResult = document.getElementById('numberResult');

// Esta regla dice: "Solo se valen letras, espacios y al menos 2 caracteres"
const realTextRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{2,}$/;

// Datos de respaldo para cuando quieras borrar todo y volver a empezar
const initialFriends = ["Juan", "María", "Pedro"];
const initialNumbers = [10, 20, 30];

// Esta función limpia lo que ves y pone los datos iniciales en la pantalla
const resetViews = () => {
    fruitResult.textContent = `Frutas: [${fruits.join(', ')}]`;
    friendResult.textContent = `Amigos: [${friends.join(', ')}]`;
    numberResult.textContent = `Secuencia: [${numberSequence.join(', ')}]`;
    lastNumber = numberSequence[numberSequence.length - 1];
};
resetViews(); // La ejecutamos apenas carga la página

// --- SECCIÓN DE FRUTAS ---
addFruitBtn.addEventListener('click', () => {
    const value = fruitInput.value.trim(); // Leemos lo que escribiste
    
    // Si lo que escribiste no parece una fruta real (tiene números o es muy corto)
    if (!realTextRegex.test(value)) {
        fruitResult.textContent = "ingresa una fruta real";
        fruitResult.classList.add('text-danger');
        return;
    }

    fruitResult.classList.remove('text-danger');
    addElement(fruits, value); // Guardamos la fruta usando nuestra lógica
    fruitResult.textContent = `Frutas: [${fruits.join(', ')}]`; // Mostramos la lista actualizada
    fruitInput.value = ""; // Limpiamos la caja de texto

    // Si ya pusiste 3 frutas, escondemos el botón para que no pongas más
    if (fruits.length >= 3) {
        addFruitBtn.style.display = 'none';
        fruitInput.style.display = 'none';
    }
});

// Botón para borrar las frutas y volver a empezar
resetFruitBtn.addEventListener('click', () => {
    fruits.length = 0; // Vaciamos la lista
    fruitResult.textContent = "Frutas: []";
    fruitResult.classList.remove('text-danger');
    addFruitBtn.style.display = 'inline-block'; // Volvemos a mostrar el botón
    fruitInput.style.display = 'block';
    fruitInput.value = "";
});

// --- SECCIÓN DE AMIGOS ---
let newFriendsCount = 0; // Llevamos la cuenta de cuántos amigos nuevos agregas
addFriendBtn.addEventListener('click', () => {
    const value = friendInput.value.trim();

    if (!realTextRegex.test(value)) {
        friendResult.textContent = "ingresa un amigo real";
        friendResult.classList.add('text-danger');
        return;
    }

    friendResult.classList.remove('text-danger');
    addElement(friends, value);
    newFriendsCount++;
    friendResult.textContent = `Amigos: [${friends.join(', ')}]`;
    friendInput.value = "";

    if (newFriendsCount >= 3) {
        addFriendBtn.style.display = 'none';
        friendInput.style.display = 'none';
    }
});

resetFriendBtn.addEventListener('click', () => {
    friends.length = 0;
    friends.push(...initialFriends); // Volvemos a poner los amigos que venían al inicio
    newFriendsCount = 0;
    friendResult.textContent = `Amigos: [${friends.join(', ')}]`;
    friendResult.classList.remove('text-danger');
    addFriendBtn.style.display = 'inline-block';
    friendInput.style.display = 'block';
    friendInput.value = "";
});

// --- SECCIÓN DE NÚMEROS ---
checkNumberBtn.addEventListener('click', () => {
    const value = parseFloat(numberInput.value);
    
    // Si no escribiste un número válido
    if (isNaN(value)) {
        numberResult.textContent = "ingresa un numero real";
        numberResult.classList.add('text-danger');
        return;
    }

    // Si el número no es más grande que el anterior
    if (lastNumber !== null && value <= lastNumber) {
        numberResult.textContent = "ingresa un numero real";
        numberResult.classList.add('text-danger');
        return;
    }

    numberResult.classList.remove('text-danger');
    lastNumber = value;
    numberSequence.push(value);
    numberResult.textContent = `Secuencia: [${numberSequence.join(', ')}]`;
    numberInput.value = "";
});

resetNumberBtn.addEventListener('click', () => {
    numberSequence.length = 0;
    numberSequence.push(...initialNumbers);
    lastNumber = numberSequence[numberSequence.length - 1];
    numberResult.textContent = `Secuencia: [${numberSequence.join(', ')}]`;
    numberResult.classList.remove('text-danger');
    numberInput.value = "";
});
