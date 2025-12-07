/**
 * Backpressure Simulation
 * Simulate SLOW writer to understand backpressure handling
 *
 * Backpressure = When writer is slower than reader, reader must PAUSE
 * Otherwise: memory buffer grows → OOM crash!
 *
 * Usage: node processor-backpressure.js sample-data.csv output-slow.json
 */

const fs = require('fs');
const csv = require('csv-parser');
const { Transform, Writable } = require('stream');

// ============================================
// SLOW WRITER STREAM (simulates slow disk/network)
// ============================================
class SlowWriterStream extends Writable {
  constructor(outputFile, delayMs = 10) {
    super({ objectMode: true });
    this.outputFile = outputFile;
    this.delayMs = delayMs;
    this.writeStream = fs.createWriteStream(outputFile);
    this.rowsWritten = 0;
    this.isFirst = true;

    // Start JSON array
    this.writeStream.write('[\n');
  }

  _write(row, encoding, callback) {
    this.rowsWritten++;

    // JSON array formatting: comma BEFORE each row (except first)
    if (!this.isFirst) {
      this.writeStream.write(',\n');
    } else {
      this.isFirst = false;
    }
    this.writeStream.write('  ' + JSON.stringify(row));

    // Log every 100 rows to show slow progress
    if(this.rowsWritten % 100 === 0) {
      console.log(`[SlowWriter] ${this.rowsWritten} rows (backpressure active!)`);
    }

    // CRITICAL: Delay callback to simulate slow write
    // This tells upstream: "I'm busy, PAUSE sending data!"
    setTimeout(() => {
      callback(); // Signal: "I'm done, send next chunk"
    }, this.delayMs);
  }

  _final(callback) {
    this.writeStream.write('\n]\n');
    this.writeStream.end();
    console.log(`\n[SlowWriter] Total rows written: ${this.rowsWritten}`);
    callback();
  }
}

// ============================================
// FAST READER STREAM (no delay)
// ============================================
class FastTransformStream extends Transform {
  constructor() {
    super({ objectMode: true });
    this.rowsProcessed = 0;
  }

  _transform(row, encoding, callback) {
    this.rowsProcessed++;

    // Simple transform (lowercase name)
    row.name = row.name.toLowerCase();
    row.age = Number(row.age);

    // Log every 1000 rows
    if (this.rowsProcessed % 1000 === 0) {
      console.log(`[FastReader] Processed ${this.rowsProcessed} rows (FAST!)`);
    }

    this.push(row);
    callback(); // No delay - FAST!
  }

  _flush(callback) {
    console.log(`[FastReader] Total processed: ${this.rowsProcessed}`);
    callback();
  }
}

// ============================================
// MAIN PIPELINE
// ============================================
function processFile(inputFile, outputFile) {
  console.log(`[BACKPRESSURE] Processing ${inputFile} → ${outputFile}\n`);
  console.log('⚠️  Watch for "Slow writer" logs - reader should PAUSE (backpressure)!\n');

  console.time('Processing time');

  const reader = fs.createReadStream(inputFile);
  const parser = csv();
  const transformer = new FastTransformStream();
  const writer = new SlowWriterStream(outputFile, 1); // 10ms delay per row

  reader.pipe(parser).pipe(transformer).pipe(writer);

  writer.on('finish', () => {
    console.timeEnd('Processing time');
    console.log('\n💡 Backpressure Explanation:');
    console.log('   - FastReader processed rows quickly');
    console.log('   - SlowWriter wrote slowly (10ms delay)');
    console.log('   - .pipe() automatically PAUSED reader when writer buffer was full');
    console.log('   - This prevents memory overflow (no OOM crash!)');
    console.log('   - Without backpressure: memory grows → crash');
  });
}

const args = process.argv.slice(2);
if (args.length < 2) {
  console.error('Usage: node processor-backpressure.js <input.csv> <output.json>');
  process.exit(1);
}

processFile(args[0], args[1]);
