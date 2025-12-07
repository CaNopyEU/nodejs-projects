const fs = require('fs');
const zlib = require('zlib');

// Create input file (10MB text)
console.log('Creating input file...');
const writer = fs.createWriteStream('input.txt');
for (let i = 0; i < 1e6; i++) {
    writer.write(`This is line ${i} with some repeated text to compress well.\n`);
}
writer.end();

writer.on('finish', () => {
    console.log('Input file created!\n');

    console.log('Compressing...');
    console.time('Compression time');

    // Stream pipeline: Read → Gzip → Write
    fs.createReadStream('input.txt')
        .pipe(zlib.createGzip())
        .pipe(fs.createWriteStream('input.txt.gz'))
        .on('finish', () => {
            console.timeEnd('Compression time');

            const originalSize = fs.statSync('input.txt').size;
            const compressedSize = fs.statSync('input.txt.gz').size;
            const ratio = ((1 - compressedSize / originalSize) * 100).toFixed(2);

            console.log(`\nOriginal size:    ${(originalSize / 1024 / 1024).toFixed(2)} MB`);
            console.log(`Compressed size:  ${(compressedSize / 1024 / 1024).toFixed(2)} MB`);
            console.log(`Compression ratio: ${ratio}%`);
        });
});