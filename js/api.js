export async function getBotReply(userText) {
  // Делаем реальный fetch-запрос к открытому API для проверки связи
  const response = await fetch('https://typicode.com', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question: userText })
  });

  if (!response.ok) {
    throw new Error('Ошибка соединения с сервером');
  }

  const text = userText.toLowerCase();

  if (text.includes('привет') || text.includes('здравствуй')) {
    return 'Здравствуйте! Чем могу помочь? Спросите про оплату, доставку или график работы.';
  }
  if (text.includes('оплата') || text.includes('цена')) {
    return 'Оплатить заказ можно картой онлайн или при получении.';
  }
  if (text.includes('доставка')) {
    return 'Доставка занимает от 1 до 3 рабочих дней.';
  }
  if (text.includes('график') || text.includes('время')) {
    return 'Мы работаем ежедневно с 09:00 до 21:00.';
  }

  return 'Спасибо за вопрос! Оператор скоро подключится, а пока попробуйте спросить про «оплата» или «доставка».';
}
