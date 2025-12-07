const text = 'Hello, NodeJS! 🚀';

console.log('Original text:', text);
console.log('Text length:', text.length, 'characters\n');

// UTF-8 encoding
const utf8 = Buffer.from(text, 'utf8');
console.log('UTF-8:');
console.log('  Buffer:', utf8);
console.log('  Bytes:', utf8.length);
console.log('  Hex:', utf8.toString('hex'));
console.log('  Decoded:', utf8.toString('utf8'), '\n');

// ASCII encoding (emoji lost!)
const ascii = Buffer.from(text, 'ascii');
console.log('ASCII:');
console.log('  Buffer:', ascii);
console.log('  Decoded:', ascii.toString('ascii'), '\n');

// Base64 encoding
const base64 = utf8.toString('base64');
console.log('Base64:');
console.log('  Encoded:', base64);
console.log('  Decoded:', Buffer.from(base64, 'base64').toString('utf8'), '\n');

// Hex encoding
const hex = utf8.toString('hex');
console.log('Hex:');
console.log('  Encoded:', hex);
console.log('  Decoded:', Buffer.from(hex, 'hex').toString('utf8'));