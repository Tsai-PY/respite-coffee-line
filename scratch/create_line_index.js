const fs = require('fs');
const path = require('path');

console.log('Building index.html for LINE Edition...');

const targetPath = path.join(__dirname, '..', 'index.html');

// Read the base index.html from respite-coffee-volunteer
const basePath = path.join(__dirname, '..', '..', 'respite-coffee-volunteer', 'index.html');
const baseHtml = fs.readFileSync(basePath, 'utf8');

console.log('Read base HTML, size:', baseHtml.length);
