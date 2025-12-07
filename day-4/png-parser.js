const fs = require('fs');

// Read PNG file (binary)
// Download sample PNG: curl -o sample.png https://placehold.co/600x400/png
const imageBuffer = fs.readFileSync('sample.png');

console.log('=== PNG File Analysis ===\n');

// PNG signature (first 8 bytes): 89 50 4E 47 0D 0A 1A 0A
const signature = imageBuffer.slice(0, 8);
console.log('Signature:', signature.toString('hex'));

// Check if valid PNG
const validSignature = '89504e470d0a1a0a';
if (signature.toString('hex') === validSignature) {
    console.log('✅ Valid PNG file\n');
} else {
    console.log('❌ Not a PNG file');
    process.exit(1);
}

// IHDR chunk (image header) - starts at byte 8
// Chunk format: [Length:4][Type:4][Data:N][CRC:4]

const ihdrLength = imageBuffer.readUInt32BE(8);
const ihdrType = imageBuffer.toString('ascii', 12, 16);

console.log('IHDR Chunk:');
console.log('  Length:', ihdrLength, 'bytes');
console.log('  Type:', ihdrType);

// IHDR data: [Width:4][Height:4][Bit depth:1][Color type:1]...
const width = imageBuffer.readUInt32BE(16);
const height = imageBuffer.readUInt32BE(20);
const bitDepth = imageBuffer.readUInt8(24);
const colorType = imageBuffer.readUInt8(25);

console.log('\nImage Metadata:');
console.log('  Dimensions:', `${width}x${height}`);
console.log('  Bit depth:', bitDepth);
console.log('  Color type:', colorType);
console.log('  File size:', (imageBuffer.length / 1024).toFixed(2), 'KB');