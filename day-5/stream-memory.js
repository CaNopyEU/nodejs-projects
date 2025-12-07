const fs = require('fs');

// Generate large file (10MB)
console.log('Generating 10MB file...');
const writer = fs.createWriteStream('large-file.txt');
for (let i = 0; i < 1e6; i++) {
    writer.write(`Line ${i}\n`);
}
writer.end();

writer.on('finish', () => {
    console.log('File generated!\n');

    // Compare memory usage: readFileSync vs createReadStream

    console.log('=== Method 1: fs.readFileSync() ===');
    const memBefore1 = process.memoryUsage();

    const data = fs.readFileSync('large-file.txt', 'utf8');
    console.log(`File size: ${(data.length / 1024 / 1024).toFixed(2)} MB`);

    const memAfter1 = process.memoryUsage();
    console.log(`Memory delta: ${((memAfter1.heapUsed - memBefore1.heapUsed) / 1024 / 1024).toFixed(2)} MB\n`);

    // Wait 2s for GC
    setTimeout(() => {
        console.log('=== Method 2: fs.createReadStream() ===');
        const memBefore2 = process.memoryUsage();

        const stream = fs.createReadStream('large-file.txt');
        let size = 0;

        stream.on('data', (chunk) => {
            size += chunk.length;
        });

        stream.on('end', () => {
            console.log(`File size: ${(size / 1024 / 1024).toFixed(2)} MB`);

            const memAfter2 = process.memoryUsage();
            console.log(`Memory delta: ${((memAfter2.heapUsed - memBefore2.heapUsed) / 1024 / 1024).toFixed(2)} MB`);

            console.log('\n✅ Stream používa ~100× menej RAM!');
        });
    }, 2000);
});