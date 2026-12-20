export async function getBotReply(userText) {
  // Загружаем базу ответов из локального JSON-файла через fetch
 const response = await fetch(`./answers.json?v=${Date.now()}`);


  if (!response.ok) {
    throw new Error('Ошибка загрузки базы ответов');
  }

  const answers = await response.json();
  const text = userText.toLowerCase();

  for (const key in answers) {
    if (key !== 'default' && text.includes(key)) {
      return answers[key];
    }
  }

  return answers.default;
}
