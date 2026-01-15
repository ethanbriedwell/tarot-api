const fs = require('fs');

const inputFile = './tarotdeck';
const outputFile = './tarotdeck.min.json';

// Read the original JSON file
fs.readFile(inputFile, 'utf8', (err, data) => {
  if (err) {
    console.error(`Error reading file from disk: ${err}`);
    return;
  }

  // Parse the JSON data
  const jsonData = JSON.parse(data);

  // Stringify the JSON data without whitespace
  const minifiedData = JSON.stringify(jsonData, null, 0);

  // Write the minified data to a new file
  fs.writeFile(outputFile, minifiedData, 'utf8', (err) => {
    if (err) {
      console.error(`Error writing file to disk: ${err}`);
      return;
    }
    console.log(`Successfully minified ${inputFile} to ${outputFile}`);
  });
});
