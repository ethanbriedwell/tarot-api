const fs = require('fs');
const path = require('path');

const inputFile = process.argv[2];

if (!inputFile) {
  console.error('Usage: node scripts/minify-json.js <file>');
  process.exit(1);
}

const outputFile = `${inputFile}.min`;

try {
  const data = fs.readFileSync(inputFile, 'utf8');
  const json = JSON.parse(data);
  fs.writeFileSync(outputFile, JSON.stringify(json));
  console.log(`Successfully minified ${inputFile} to ${outputFile}`);
} catch (error) {
  console.error(`Error processing file ${inputFile}:`, error.message);
  process.exit(1);
}
