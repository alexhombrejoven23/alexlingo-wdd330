const BASE_URL = "https://api.dictionaryapi.dev/api/v2/entries/en/";

// Gets a word from the Free Dictionary API and returns a simple object
export async function getWord(word) {
  const response = await fetch(BASE_URL + encodeURIComponent(word));

  if (response.status === 404) {
    throw new Error("not-found");
  }
  if (!response.ok) {
    throw new Error("server-error");
  }

  const data = await response.json();
  return formatWord(data[0]);
}

// Keeps only the data Alexlingo needs
function formatWord(entry) {
  const audioInfo = entry.phonetics.find((p) => p.audio);
  const phoneticInfo = entry.phonetics.find((p) => p.text);
  const meaning = entry.meanings[0];
  const firstDefinition = meaning.definitions[0];

  // Collect synonyms from all meanings, without repeats, max 5
  const allSynonyms = entry.meanings.flatMap((m) => m.synonyms);
  const synonyms = [...new Set(allSynonyms)].slice(0, 5);

  return {
    word: entry.word,
    phonetic: entry.phonetic || (phoneticInfo ? phoneticInfo.text : ""),
    audio: audioInfo ? audioInfo.audio : "",
    partOfSpeech: meaning.partOfSpeech,
    definition: firstDefinition.definition,
    example: firstDefinition.example || "",
    synonyms: synonyms,
  };
}