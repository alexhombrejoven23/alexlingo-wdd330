const BASE_URL = "https://api.datamuse.com/sug?max=6&s=";

export async function getSuggestions(word) {
  const response = await fetch(BASE_URL + encodeURIComponent(word));
  if (!response.ok) {
    return [];
  }
  const data = await response.json();
  return data
    .map((item) => item.word)
    .filter((suggestion) => suggestion.toLowerCase() !== word.toLowerCase());
}
