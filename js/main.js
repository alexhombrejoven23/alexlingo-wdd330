import { getWord } from "./DictionaryAPI.mjs";
import { qs, showMessage, clearMessage } from "./utils.mjs";

const form = qs("#search-form");
const input = qs("#search-input");
const resultSection = qs("#word-result");

// Word finder: search when the form is submitted
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const word = input.value.trim();
  if (!word) return;

  clearMessage();
  resultSection.classList.add("hide");

  try {
    const wordData = await getWord(word);
    renderWord(wordData);
  } catch (error) {
    if (error.message === "not-found") {
      showMessage(`Sorry, "${word}" was not found. Check the spelling and try again.`);
    } else {
      showMessage("Something went wrong. Please try again later.");
    }
  }
});

// Shows the word card on the page
function renderWord(data) {
  resultSection.innerHTML = wordTemplate(data);
  resultSection.classList.remove("hide");

  // Listening time: play the pronunciation
  const audioBtn = qs("#audio-btn", resultSection);
  if (audioBtn) {
    audioBtn.addEventListener("click", () => {
      const audio = new Audio(audioBtn.dataset.audio);
      audio.play();
    });
  }
}

// HTML template for the word card
function wordTemplate(data) {
  return `
    <div class="word-header">
      <div>
        <h2 class="word-title">${data.word}</h2>
        <p class="phonetic">${data.phonetic}</p>
      </div>
      ${data.audio
        ? `<button id="audio-btn" data-audio="${data.audio}" aria-label="Listen to pronunciation">🔊</button>`
        : ""}
    </div>
    <span class="part-of-speech">${data.partOfSpeech}</span>
    <p class="definition">${data.definition}</p>
    ${data.example ? `<p class="example">"${data.example}"</p>` : ""}
    ${data.synonyms.length
      ? `<p class="synonyms">Synonyms: <span>${data.synonyms.join(", ")}</span></p>`
      : ""}
  `;
}