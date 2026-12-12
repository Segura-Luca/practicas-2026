import { removeFirst, processQueue } from '../modules/arrayLogic.js';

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


let numbers = [10, 20, 30, 40];
let messages = ["Hola", "Qué tal?", "Adiós"];
let queue = ["Juan", "María", "Pedro", "Ana"];

// DOM Elements
const numResult = document.getElementById('numResult');
const shiftNumBtn = document.getElementById('shiftNumBtn');
const resetNumBtn = document.getElementById('resetNumBtn');

const msgResult = document.getElementById('msgResult');
const shiftMsgBtn = document.getElementById('shiftMsgBtn');
const resetMsgBtn = document.getElementById('resetMsgBtn');

const queueResult = document.getElementById('queueResult');
const queueList = document.getElementById('queueList');
const processBtn = document.getElementById('processBtn');
const resetQueueBtn = document.getElementById('resetQueueBtn');

// Initial setup
const initialNumbers = [10, 20, 30, 40];
const initialMessages = ["Hola", "Qué tal?", "Adiós"];
const initialQueue = ["Juan", "María", "Pedro", "Ana"];

const updateViews = () => {
    numResult.textContent = `Números: [${numbers.join(', ')}]`;
    msgResult.textContent = `Mensajes: [${messages.join(', ')}]`;
    queueList.textContent = `Cola actual: [${queue.join(', ')}]`;
};
updateViews();

// Event Listeners
shiftNumBtn.addEventListener('click', () => {
    if (numbers.length === 0) return;
    removeFirst(numbers);
    updateViews();
    if (numbers.length === 0) {
        shiftNumBtn.style.display = 'none';
        numResult.textContent = "No quedan números.";
    }
});

resetNumBtn.addEventListener('click', () => {
    numbers = [...initialNumbers];
    shiftNumBtn.style.display = 'block';
    updateViews();
});

shiftMsgBtn.addEventListener('click', () => {
    if (messages.length === 0) return;
    removeFirst(messages);
    updateViews();
    if (messages.length === 0) {
        shiftMsgBtn.style.display = 'none';
        msgResult.textContent = "Chat vacío.";
    }
});

resetMsgBtn.addEventListener('click', () => {
    messages = [...initialMessages];
    shiftMsgBtn.style.display = 'block';
    updateViews();
});

processBtn.addEventListener('click', () => {
    if (queue.length === 0) return;
    const message = processQueue(queue);
    queueResult.textContent = message;
    updateViews();
    if (queue.length === 0) {
        processBtn.style.display = 'none';
        queueList.textContent = "Atención completada.";
    }
});

resetQueueBtn.addEventListener('click', () => {
    queue = [...initialQueue];
    processBtn.style.display = 'block';
    queueResult.textContent = "Esperando...";
    updateViews();
});
