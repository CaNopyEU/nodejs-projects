/**
 * Generate sample CSV file (100k rows, ~10MB)
 * Used for testing file processor
 */

const fs = require('fs');

const ROWS = 100000; // 100k rows
const OUTPUT_FILE = 'sample-data.csv';

console.log(`Generating ${ROWS} rows...`);

const writeStream = fs.createWriteStream(OUTPUT_FILE);

// CSV header
writeStream.write('id,name,age,email\n');

// Generate rows
for (let i = 1; i <= ROWS; i++) {
  const id = i;
  const name = `User${i}`;
  const age = Math.floor(Math.random() * 80) + 1; // 1-80
  const email = `user${i}@example.com`;

  writeStream.write(`${id},${name},${age},${email}\n`);

  // Progress indicator (every 10k rows)
  if (i % 10000 === 0) {
    console.log(`  Generated ${i} rows...`);
  }
}

writeStream.end(() => {
  console.log(`✅ Done! Generated ${OUTPUT_FILE} (${ROWS} rows)`);

  // Get file size
  const stats = fs.statSync(OUTPUT_FILE);
  const fileSizeMB = (stats.size / 1024 / 1024).toFixed(2);
  console.log(`   File size: ${fileSizeMB} MB`);
});
