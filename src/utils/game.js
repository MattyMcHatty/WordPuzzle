import wordList from 'an-array-of-english-words'

const wordSet = new Set(wordList)

const VOWELS = 'AEIOU'
const CONSONANTS = 'BCDFGHJKLMNPQRSTVWXYZ'

function randomFrom(str) {
  return str[Math.floor(Math.random() * str.length)]
}

export function generateGrid() {
  const letters = [
    ...Array.from({ length: 8 }, () => randomFrom(VOWELS)),
    ...Array.from({ length: 17 }, () => randomFrom(CONSONANTS)),
  ]
  for (let i = letters.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [letters[i], letters[j]] = [letters[j], letters[i]]
  }
  return letters
}

export function checkWord(word) {
  return wordSet.has(word.toLowerCase())
}

export function wordScore(length) {
  let a = 1, b = 2
  for (let i = 3; i < length; i++) [a, b] = [b, a + b]
  return length >= 3 ? a : 0
}
