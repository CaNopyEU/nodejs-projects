/**
 * NDJSON (Newline-Delimited JSON) Processor
 * Output format: One JSON object per line (better for streaming!)
 *
 * Example output:
 * {"id":1,"name":"user1","age":25}
 * {"id":2,"name":"user2","age":30}
 *
 * Benefits over JSON array:
 * - Can process line-by-line (no need to load entire array)
 * - Easier to append new records
 * - Popular format for logs, streaming APIs
 *
 * Usage: node processor-ndjson.js sample-data.csv output.ndjson
 */

const fs = require('fs');
const csv = require('csv-parser');
const { Transform } = require('stream');

const FILTER_MIN_AGE = 18;

// ============================================
// NDJSON FORMAT STREAM
// ============================================
class NDJSONFormatStream extends Transform {
  constructor() {
    super({ objectMode: true });
    this.rowCount = 0;
    this.errorCount = 0;
  }

  _transform(row, encoding, callback) {
    this.rowCount++;

    try {
        const { id, name, age, email } = row
        if(!id || !name || !age || !email) {
            throw new Error('Missing required field');
        }


      // Temporary - just pass through
      this.push(JSON.stringify(row) + '\n');

    } catch (error) {
      this.errorCount++;
      console.error(`[Error] Row ${this.rowCount}: ${error.message}`);
      // Skip this row - don't crash entire pipeline!
    }

    callback();
  }

  _flush(callback) {
    console.log(`\n[NDJSON] Processed: ${this.rowCount} rows`);
    if (this.errorCount > 0) {
      console.log(`[NDJSON] Errors: ${this.errorCount} rows skipped`);
    }
    callback();
  }
}

// ============================================
// FILTER + TRANSFORM STREAM
// ============================================
class ProcessStream extends Transform {
  constructor(minAge) {
    super({ objectMode: true });
    this.minAge = minAge;
  }

  _transform(row, encoding, callback) {
    try {
      // Validation: Check required fields
      if (!row.name || !row.age) {
        console.error(`[ProcessStream] Row missing fields, skipping`);
        callback();
        return;
      }

      // Convert age to number
      row.age = Number(row.age);

      // Filter: age >= minAge
      if (row.age < this.minAge) {
        callback();
        return;
      }

      // Transform: lowercase name
      row.name = row.name.toLowerCase();

      this.push(row);

    } catch (error) {
      console.error(`[ProcessStream] Error: ${error.message}`);
      // Don't crash - skip this row
    }

    callback();
  }
}

// ============================================
// ERROR HANDLING WRAPPER
// ============================================
function processFileWithErrorHandling(inputFile, outputFile) {
  console.log(`[NDJSON] Processing ${inputFile} → ${outputFile}\n`);

  console.time('Processing time');

  const readStream = fs.createReadStream(inputFile);
  const csvStream = csv();
  const processStream = new ProcessStream(FILTER_MIN_AGE);
  const formatStream = new NDJSONFormatStream();
  const writeStream = fs.createWriteStream(outputFile);

  // Cleanup function (called on error)
  function cleanup() {
    readStream.destroy();
    writeStream.destroy();
    console.log('\n❌ Pipeline aborted due to error');
    process.exit(1);
  }

  // Error handlers for EACH stream
  readStream.on('error', (err) => {
    console.error('❌ Read stream error:', err.message);
    cleanup();
  });

  csvStream.on('error', (err) => {
    console.error('❌ CSV parser error:', err.message);
    cleanup();
  });

  processStream.on('error', (err) => {
    console.error('❌ Process stream error:', err.message);
    cleanup();
  });

  formatStream.on('error', (err) => {
    console.error('❌ Format stream error:', err.message);
    cleanup();
  });

  writeStream.on('error', (err) => {
    console.error('❌ Write stream error:', err.message);
    cleanup();
  });

  // Connect pipeline
  readStream
    .pipe(csvStream)
    .pipe(processStream)
    .pipe(formatStream)
    .pipe(writeStream);

  // Success handler
  writeStream.on('finish', () => {
    console.timeEnd('Processing time');
    console.log('\n💡 NDJSON Benefits:');
    console.log('   - Each line = separate JSON object');
    console.log('   - Can process line-by-line (no need to load entire array)');
    console.log('   - Popular for logs, streaming APIs (Elasticsearch, etc.)');
    console.log('   - Easier to append new records');
  });
}

const args = process.argv.slice(2);
if (args.length < 2) {
  console.error('Usage: node processor-ndjson.js <input.csv> <output.ndjson>');
  process.exit(1);
}

processFileWithErrorHandling(args[0], args[1]);
