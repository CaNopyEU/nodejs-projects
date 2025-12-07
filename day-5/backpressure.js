const fs = require('fs');

// Generate large file (100MB)
console.log('Generating 100MB file...');
const generator = fs.createWriteStream('huge-file.txt');
for (let i = 0; i < 1e7; i++) {
    generator.write(`Line ${i}\n`);
}
generator.end();

generator.on('finish', () => {
    console.log('File generated!\n');

    console.log('=== Manual Backpressure Handling ===');

    const readable = fs.createReadStream('huge-file.txt');
    const writable = fs.createWriteStream('copy.txt');

    let pauseCount = 0;
    let resumeCount = 0;

    readable.on('data', (chunk) => {
        const canContinue = writable.write(chunk);

        if (!canContinue) {
            console.log('⚠️  Backpressure! Pausing readable...');
            pauseCount++;
            readable.pause();
        }
    });

    writable.on('drain', () => {
        console.log('✅ Drained! Resuming readable...');
        resumeCount++;
        readable.resume();
    });

    readable.on('end', () => {
        writable.end();
        console.log(`\nPaused ${pauseCount} times, resumed ${resumeCount} times`);
        console.log('Copy complete!');
    });
});