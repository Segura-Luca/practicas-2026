import { removeLast, clearWithWhile } from '../modules/arrayLogic.js';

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


let animals = ["Perro", "Gato", "Loro"];
let products = ["Laptop", "Mouse", "Teclado", "Monitor"];
let numbers = [1, 2, 3, 4, 5];

// Elementos del DOM
const animalResult = document.getElementById('animalResult');
const removeAnimalBtn = document.getElementById('removeAnimalBtn');
const resetAnimalBtn = document.getElementById('resetAnimalBtn');

const productResult = document.getElementById('productResult');
const productList = document.getElementById('productList');
const removeProductBtn = document.getElementById('removeProductBtn');
const resetProductBtn = document.getElementById('resetProductBtn');

const clearResult = document.getElementById('clearResult');
const clearBtn = document.getElementById('clearBtn');
const resetClearBtn = document.getElementById('resetClearBtn');

// Inicializar vistas
const initialAnimals = ["Perro", "Gato", "Loro"];
const initialProducts = ["Laptop", "Mouse", "Teclado", "Monitor"];
const initialNumbers = [1, 2, 3, 4, 5];

const updateViews = () => {
    animalResult.textContent = `Animales: [${animals.join(', ')}]`;
    productList.textContent = `Lista: [${products.join(', ')}]`;
    clearResult.textContent = `Array: [${numbers.join(', ')}]`;
};
updateViews();

// Lógica de Animales
removeAnimalBtn.addEventListener('click', () => {
    if (animals.length === 0) return;
    removeLast(animals);
    updateViews();
    if (animals.length === 0) {
        removeAnimalBtn.style.display = 'none';
        animalResult.textContent = "Lista vacía";
    }
});

resetAnimalBtn.addEventListener('click', () => {
    animals = [...initialAnimals];
    removeAnimalBtn.style.display = 'block';
    updateViews();
});

// Lógica de Productos
removeProductBtn.addEventListener('click', () => {
    if (products.length === 0) return;
    const removed = removeLast(products);
    productResult.textContent = `Eliminado: ${removed}`;
    updateViews();
    if (products.length === 0) {
        removeProductBtn.style.display = 'none';
        productList.textContent = "No hay productos";
    }
});

resetProductBtn.addEventListener('click', () => {
    products = [...initialProducts];
    removeProductBtn.style.display = 'block';
    productResult.textContent = "Último: -";
    updateViews();
});

// Lógica de Vaciar
clearBtn.addEventListener('click', () => {
    if (numbers.length === 0) return;
    clearWithWhile(numbers);
    updateViews();
    clearResult.textContent = `Array vaciado.`;
    clearBtn.style.display = 'none';
});

resetClearBtn.addEventListener('click', () => {
    numbers = [...initialNumbers];
    clearBtn.style.display = 'block';
    updateViews();
});
