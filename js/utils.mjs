export function qs(selector, parent = document) {
  return parent.querySelector(selector);
}

export function showMessage(text) {
  qs("#message").textContent = text;
}

export function clearMessage() {
  qs("#message").textContent = "";
}

export function getLocalStorage(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

export function setLocalStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

export function addToHistory(wordData) {
  const history = getLocalStorage("alexlingo-history").filter(
    (item) => item.word !== wordData.word
  );
  history.unshift({ word: wordData.word, definition: wordData.definition });
  setLocalStorage("alexlingo-history", history.slice(0, 20));
}

export function isSaved(word) {
  return getLocalStorage("alexlingo-saved").some((item) => item.word === word);
}

export function toggleSaved(wordData) {
  let saved = getLocalStorage("alexlingo-saved");
  if (isSaved(wordData.word)) {
    saved = saved.filter((item) => item.word !== wordData.word);
  } else {
    saved.push({ word: wordData.word, definition: wordData.definition });
  }
  setLocalStorage("alexlingo-saved", saved);
}