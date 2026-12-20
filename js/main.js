import { getBotReply } from './api.js';

const chatWindow = document.getElementById('chat-window');
const chatForm = document.getElementById('chat-form');
const msgInput = document.getElementById('msg-input');
const sendBtn = document.getElementById('send-btn');
const clearBtn = document.getElementById('clear-btn');
const typing = document.getElementById('typing');
const errorBox = document.getElementById('error-box');

let history = JSON.parse(localStorage.getItem('chat_history')) || [];

function addMessage(sender, text, save = true) {
  const div = document.createElement('div');
  div.className = `msg ${sender}`;
  div.textContent = text;
  chatWindow.appendChild(div);
  chatWindow.scrollTop = chatWindow.scrollHeight;

  if (save) {
    history.push({ sender, text });
    localStorage.setItem('chat_history', JSON.stringify(history));
  }
}

// Загружаем старые сообщения при открытии
if (history.length === 0) {
  addMessage('bot', 'Привет! Я бот поддержки. Напишите ваш вопрос.');
} else {
  history.forEach(item => addMessage(item.sender, item.text, false));
}

// Отправка сообщения (работает и по кнопке, и по Enter)
chatForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  errorBox.classList.add('hidden');

  const text = msgInput.value.trim();

  // Валидация
  if (!text) {
    errorBox.textContent = 'Ошибка: нельзя отправить пустое сообщение!';
    errorBox.classList.remove('hidden');
    return;
  }

  addMessage('user', text);
  msgInput.value = '';

  // Блокируем ввод и показываем "Бот печатает..."
  typing.classList.remove('hidden');
  msgInput.disabled = true;
  sendBtn.disabled = true;

  try {
    // Задержка 1 секунда + запрос к API
    await new Promise(resolve => setTimeout(resolve, 1000));
    const reply = await getBotReply(text);
    addMessage('bot', reply);
  } catch (err) {
    errorBox.textContent = 'Не удалось получить ответ от бота. Проверьте интернет.';
    errorBox.classList.remove('hidden');
  } finally {
    typing.classList.add('hidden');
    msgInput.disabled = false;
    sendBtn.disabled = false;
    msgInput.focus();
  }
});

// Очистка чата
clearBtn.addEventListener('click', () => {
  localStorage.removeItem('chat_history');
  history = [];
  chatWindow.innerHTML = '';
  errorBox.classList.add('hidden');
  addMessage('bot', 'Чат очищен. Задайте новый вопрос!');
});
