/**
 * CSV to JSON File Processor (Streaming)
 *
 * Features:
 * - Read large CSV files (streaming - memory-efficient)
 * - Filter rows (e.g., age > 18)
 * - Transform data (e.g., lowercase names)
 * - Write JSON output (streaming)
 *
 * Usage:
 *   node processor.js input.csv output.json
 */

const fs = require('fs');
const csv = require('csv-parser');
const { Transform } = require('stream');

// ============================================
// CONFIGURATION
// ============================================

const FILTER_MIN_AGE = 18; // Filter: only include age >= 18

// ============================================
// CUSTOM TRANSFORM STREAM
// ============================================

class FilterTransform extends Transform {
  constructor(options) {
    super({ objectMode: true }); // objectMode = work with objects, not buffers
    this.isFirst = true;
    this.rowCount = 0;
    this.filteredCount = 0;
  }

  _transform(row, encoding, callback) {
    this.rowCount++;

    if(row.age < FILTER_MIN_AGE) {
        callback();
        return;
    }
    row.age = Number(row.age);
    row.name = row.name.toLowerCase();
    // For now, just pass through all rows
    this.filteredCount++;

    // Write JSON array format
    if (this.isFirst) {
      this.push('[\n');
      this.isFirst = false;
    } else {
      this.push(',\n');
    }

    this.push('  ' + JSON.stringify(row));

    // Progress indicator (every 10k rows)
    if (this.rowCount % 10000 === 0) {
      console.log(`  Processed ${this.rowCount} rows...`);
    }

    callback();
  }

  _flush(callback) {
    // Close JSON array
    this.push('\n]\n');

    console.log(`\n✅ Done!`);
    console.log(`   Total rows: ${this.rowCount}`);
    console.log(`   Filtered rows: ${this.filteredCount}`);
    console.log(`   Filtered out: ${this.rowCount - this.filteredCount}`);

    callback();
  }
}

// ============================================
// MAIN PROCESSOR
// ============================================

function processFile(inputFile, outputFile) {
  console.log(`Processing ${inputFile} → ${outputFile}\n`);

  // Memory usage before
  const memBefore = process.memoryUsage();
  console.log(`Memory before: ${(memBefore.heapUsed / 1024 / 1024).toFixed(2)} MB`);

  // Start timer
  console.time('Processing time');

  // Stream pipeline: Read CSV → Parse → Filter/Transform → Write JSON
  fs.createReadStream(inputFile)
    .pipe(csv()) // Parse CSV
    .pipe(new FilterTransform()) // Custom transform (filter + map)
    .pipe(fs.createWriteStream(outputFile)) // Write JSON
    .on('finish', () => {
      console.timeEnd('Processing time');

      // Memory usage after
      const memAfter = process.memoryUsage();
      console.log(`Memory after:  ${(memAfter.heapUsed / 1024 / 1024).toFixed(2)} MB`);
      console.log(`Memory delta:  ${((memAfter.heapUsed - memBefore.heapUsed) / 1024 / 1024).toFixed(2)} MB`);

      // File size
      const stats = fs.statSync(outputFile);
      console.log(`Output size:   ${(stats.size / 1024 / 1024).toFixed(2)} MB`);
    })
    .on('error', (error) => {
      console.error('❌ Error:', error.message);
      process.exit(1);
    });
}

// ============================================
// CLI
// ============================================

const args = process.argv.slice(2);

if (args.length < 2) {
  console.error('Usage: node processor.js <input.csv> <output.json>');
  console.error('Example: node processor.js sample-data.csv output.json');
  process.exit(1);
}

const [inputFile, outputFile] = args;

// Check input file exists
if (!fs.existsSync(inputFile)) {
  console.error(`❌ Input file not found: ${inputFile}`);
  console.error('   Run "node generate-csv.js" first to create sample data.');
  process.exit(1);
}

processFile(inputFile, outputFile);
