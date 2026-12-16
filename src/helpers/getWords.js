import fallbackWords from "./fallbackWords.js";

const URL = "https://random-word-api.herokuapp.com/word?number=";

function randomFallback(num) {
  const words = [];
  for (let i = 0; i < num; i++) {
    words.push(fallbackWords[Math.floor(Math.random() * fallbackWords.length)]);
  }
  return words;
}

export default async function getWords(num) {
  try {
    const response = await fetch(URL.concat(num));
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const words = await response.json();
    if (!Array.isArray(words) || words.length === 0) throw new Error("empty");
    return words;
  } catch (err) {
    return randomFallback(num);
  }
}
