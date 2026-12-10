const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

if (!html.includes('<h1>Game Center</h1>')) {
  console.error('Missing header');
  process.exit(1);
}

const cardCount = (html.match(/class="game-card"/g) || []).length;
if (cardCount !== 3) {
  console.error(`Expected 3 game cards, found ${cardCount}`);
  process.exit(1);
}

if (!html.startsWith('<!DOCTYPE html>') || /^\+/m.test(html)) throw new Error('HTML contains diff artifacts');
const links = [...html.matchAll(/class="game-card" href="([^"]+)"/g)].map((match) => match[1]);
if (new Set(links).size !== 3 || links.some(link => !link.startsWith('https://'))) throw new Error('Every game needs its own HTTPS destination');
for (const target of html.matchAll(/href="#([^"]*)"/g)) if (!target[1] || !html.includes('id="' + target[1] + '"')) throw new Error('Broken in-page navigation');
console.log('All tests passed.');
