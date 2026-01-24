const fs = require('fs');

const inputFile = 'tarotdeck';
const outputFile = 'tarotdeck.min.json';

try {
  // Read the source JSON file
  const jsonData = fs.readFileSync(inputFile, 'utf8');

  // Parse the JSON to remove any formatting
  const parsedData = JSON.parse(jsonData);

  // Stringify the data without extra whitespace to minify it
  const minifiedData = JSON.stringify(parsedData);

  // Write the minified data to the output file
  fs.writeFileSync(outputFile, minifiedData);

  console.log(`Successfully minified ${inputFile} to ${outputFile}`);
} catch (error) {
  console.error(`Error processing files: ${error.message}`);
  process.exit(1);
}
