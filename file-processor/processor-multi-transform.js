/**
 * Multi-Transform Pipeline
 * Separate filter + transform into MULTIPLE streams (better design!)
 *
 * Pipeline: Read → Parse CSV → Filter Stream → Transform Stream → Format Stream → Write
 *
 * Usage: node processor-multi-transform.js sample-data.csv output-multi.json
 */

const fs = require('fs');
const csv = require('csv-parser');
const { Transform } = require('stream');

const FILTER_MIN_AGE = 18;

// ============================================
// STREAM 1: Filter Stream (iba filtruje)
// ============================================
class FilterStream extends Transform {
  constructor(minAge) {
    super({ objectMode: true });
    this.minAge = minAge;
    this.totalRows = 0;
    this.filteredRows = 0;
  }

  _transform(row, encoding, callback) {
    this.totalRows++;

    // Convert age to number (CSV parser returns strings!)
    row.age = Number(row.age);

    // Filter: skip rows where age < minAge
    if(row.age < this.minAge) return callback();

    this.filteredRows++; // Count passed rows
    this.push(row);

    callback();
  }

  _flush(callback) {
    console.log(`\n[Filter] Total: ${this.totalRows}, Passed: ${this.filteredRows}, Filtered out: ${this.totalRows - this.filteredRows}`);
    callback();
  }
}

// ============================================
// STREAM 2: Transform Stream (iba transformuje)
// ============================================
class TransformDataStream extends Transform {
  constructor() {
    super({ objectMode: true });
  }

  _transform(row, encoding, callback) {
    row.name = row.name.toLowerCase();
    row.age = Number(row.age);
    row.isAdult  = row.age >= 18;
    const [local, domain] = row.email.split('@');
    row.email = `${local}@${domain.toUpperCase()}`;

    this.push(row);

    callback();
  }

  _flush(callback) {
    console.log('[Transform] All rows transformed');
    callback();
  }
}

// ============================================
// STREAM 3: JSON Format Stream (formatuje output)
// ============================================
class JSONFormatStream extends Transform {
  constructor() {
    super({ objectMode: true });
    this.isFirst = true;
  }

  _transform(row, encoding, callback) {
    if (this.isFirst) {
        this.isFirst = false;
        this.push('[\n');
    } else {
        this.push(',\n')
    }
    this.push('  ' + JSON.stringify(row));
    callback();
  }

  _flush(callback) {
    this.push('\n]\n')
    callback();
  }
}

// ============================================
// MAIN PIPELINE
// ============================================
function processFile(inputFile, outputFile) {
  console.log(`[MULTI-TRANSFORM] Processing ${inputFile} → ${outputFile}\n`);

  console.time('Processing time');

  fs.createReadStream(inputFile)
      .pipe(csv())
      .pipe(new FilterStream(FILTER_MIN_AGE))
      .pipe(new TransformDataStream())
      .pipe(new JSONFormatStream())
      .pipe(fs.createWriteStream(outputFile))
      .on('finish', () => {
        console.timeEnd('Processing time');
        console.log(`\n✅ Done! Output: ${outputFile}`);
      })
      .on('error', (err) => {
        console.error('❌ Pipeline error:', err.message);
        process.exit(1);
      });
}

const args = process.argv.slice(2);
if (args.length < 2) {
  console.error('Usage: node processor-multi-transform.js <input.csv> <output.json>');
  process.exit(1);
}

processFile(args[0], args[1]);
