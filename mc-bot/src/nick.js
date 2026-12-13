const ADJECTIVES = [
  'Crazy', 'Swift', 'Silent', 'Lucky', 'Fuzzy',
  'Mighty', 'Clever', 'Brave', 'Hyper', 'Neon',
];

const NOUNS = [
  'Panda', 'Wolf', 'Fox', 'Tiger', 'Eagle',
  'Shark', 'Dragon', 'Cactus', 'Pixel', 'Block',
];

function randomNick() {
  const a = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
  const n = NOUNS[Math.floor(Math.random() * NOUNS.length)];
  return `${a}${n}${Math.floor(10 + Math.random() * 90)}`;
}

module.exports = { randomNick };
