import { qs } from "./utils.mjs";

async function getWordList() {
  const response = await fetch("data/words.json");
  if (!response.ok) {
    throw new Error("Could not load words.json");
  }
  return response.json();
}

function pickWordForToday(words) {
  const dayNumber = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
  return words[dayNumber % words.length];
}

export async function renderWordOfTheDay() {
  const container = qs("#word-of-day");
  if (!container) return;

  try {
    const words = await getWordList();
    const item = pickWordForToday(words);

    container.innerHTML = `
      <p class="wod-label">📅 Word of the day</p>
      <h2 class="word-title">${item.word}</h2>
      <span class="part-of-speech">${item.level}</span>
      <p class="definition">${item.definition}</p>
      <p class="example">"${item.example}"</p>
      <a class="wod-link" href="index.html?word=${encodeURIComponent(item.word)}">Listen and learn more →</a>
    `;
    container.classList.remove("hide");
  } catch (error) {
    console.error(error);
  }
}