/**
 * NON-STREAMING CSV to JSON Processor
 * Compare memory usage with streaming version!
 *
 * Usage: node processor-non-streaming.js sample-data.csv output-non-streaming.json
 */

const fs = require('fs');

function processFileNonStreaming(inputFile, outputFile) {
  console.log(`[NON-STREAMING] Processing ${inputFile} → ${outputFile}\n`);

  const memBefore = process.memoryUsage();
  console.log(`Memory before: ${(memBefore.heapUsed / 1024 / 1024).toFixed(2)} MB`);

  console.time('Processing time');

  // HINT: This will use MUCH MORE memory than streaming!
  // Expected: ~50-100MB RAM for 3.9MB CSV file
    const rows = fs.readFileSync(inputFile).toString().split('\n');
    const header = rows[0].split(',')
    let parsed = [];
    for (let i = 1; i < rows.length; i++) {
        const values = rows[i].split(',');
        const row = {}
        for (let j = 0; j < header.length; j++) {
            row[header[j]] = values[j];
        }
        row.name = row.name?.toLowerCase();
        if(row.age > 17) parsed.push(row);
    }
    fs.writeFileSync(outputFile, JSON.stringify(parsed));

  console.timeEnd('Processing time');

  const memAfter = process.memoryUsage();
  console.log(`Memory after:  ${(memAfter.heapUsed / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Memory delta:  ${((memAfter.heapUsed - memBefore.heapUsed) / 1024 / 1024).toFixed(2)} MB`);
}

const args = process.argv.slice(2);
if (args.length < 2) {
  console.error('Usage: node processor-non-streaming.js <input.csv> <output.json>');
  process.exit(1);
}

processFileNonStreaming(args[0], args[1]);
