import { getWord } from "./DictionaryAPI.mjs";
import {
  qs,
  showMessage,
  clearMessage,
  addToHistory,
  isSaved,
  toggleSaved,
} from "./utils.mjs";
import { renderWordOfTheDay } from "./WordOfTheDay.mjs";
import { getSuggestions } from "./DatamuseAPI.mjs";

const form = qs("#search-form");
const input = qs("#search-input");
const resultSection = qs("#word-result");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  searchWord(input.value.trim());
});

async function searchWord(word) {
  if (!word) return;
  clearMessage();
  resultSection.classList.add("hide");

  try {
    const wordData = await getWord(word);
    renderWord(wordData);
    addToHistory(wordData);
  } catch (error) {
    if (error.message === "not-found") {
      showMessage(`Sorry, "${word}" was not found. Check the spelling and try again.`);
      showSuggestions(word);
    } else {
      showMessage("Something went wrong. Please try again later.");
    }
  }
}

async function showSuggestions(word) {
  const suggestions = await getSuggestions(word);
  if (suggestions.length === 0) return;

  const message = qs("#message");
  message.insertAdjacentHTML(
    "beforeend",
    `<span class="suggestions">Did you mean:
      ${suggestions
        .map((s) => `<button type="button" class="suggestion-btn" data-word="${s}">${s}</button>`)
        .join("")}
    </span>`
  );

  message.querySelectorAll(".suggestion-btn").forEach((button) => {
    button.addEventListener("click", () => {
      input.value = button.dataset.word;
      searchWord(button.dataset.word);
    });
  });
}

function renderWord(data) {
  resultSection.innerHTML = wordTemplate(data);
  resultSection.classList.remove("hide");

  const audioBtn = qs("#audio-btn", resultSection);
  if (audioBtn) {
    audioBtn.addEventListener("click", () => {
      new Audio(audioBtn.dataset.audio).play();
    });
  }

  const saveBtn = qs("#save-btn", resultSection);
  saveBtn.addEventListener("click", () => {
    toggleSaved(data);
    saveBtn.textContent = isSaved(data.word) ? "★ Saved" : "☆ Save";
  });
}

function wordTemplate(data) {
  return `
    <div class="word-header">
      <div>
        <h2 class="word-title">${data.word}</h2>
        <p class="phonetic">${data.phonetic}</p>
      </div>
      <div class="word-actions">
        ${data.audio
          ? `<button id="audio-btn" data-audio="${data.audio}" aria-label="Listen to pronunciation">🔊</button>`
          : ""}
        <button id="save-btn">${isSaved(data.word) ? "★ Saved" : "☆ Save"}</button>
      </div>
    </div>
    <span class="part-of-speech">${data.partOfSpeech}</span>
    <p class="definition">${data.definition}</p>
    ${data.example ? `<p class="example">"${data.example}"</p>` : ""}
    ${data.synonyms.length
      ? `<p class="synonyms">Synonyms: <span>${data.synonyms.join(", ")}</span></p>`
      : ""}
  `;
}

const wordFromUrl = new URLSearchParams(window.location.search).get("word");
if (wordFromUrl) {
  input.value = wordFromUrl;
  searchWord(wordFromUrl);
}

window.addEventListener("load", renderWordOfTheDay);