import { qs, getLocalStorage, setLocalStorage } from "./utils.mjs";

export function renderWordList(storageKey, emptyText) {
  const list = qs("#word-list");
  const words = getLocalStorage(storageKey);

  if (words.length === 0) {
    list.innerHTML = `<p class="empty">${emptyText}</p>`;
    return;
  }

  list.innerHTML = words
    .map(
      (item) => `
      <li class="card word-item">
        <a href="index.html?word=${encodeURIComponent(item.word)}" class="word-link">${item.word}</a>
        <p>${item.definition}</p>
        <button class="remove-btn" data-word="${item.word}" aria-label="Remove ${item.word}">✕</button>
      </li>`
    )
    .join("");

  list.querySelectorAll(".remove-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const updated = getLocalStorage(storageKey).filter(
        (item) => item.word !== button.dataset.word
      );
      setLocalStorage(storageKey, updated);
      renderWordList(storageKey, emptyText);
    });
  });
}