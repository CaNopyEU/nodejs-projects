const { Transform } = require('stream');
const fs = require('fs');

// Custom Transform stream
class UppercaseTransform extends Transform {
    _transform(chunk, encoding, callback) {
        // chunk = Buffer → convert to string → uppercase → Buffer
        const uppercase = chunk.toString().toUpperCase();
        this.push(uppercase);
        callback();
    }
}

// Create input file
fs.writeFileSync('input.txt', 'Hello, NodeJS!\nStreams are awesome!\n');

// Stream pipeline: Read → Uppercase → Write
console.log('Transforming...');

fs.createReadStream('input.txt')
    .pipe(new UppercaseTransform())
    .pipe(fs.createWriteStream('output.txt'))
    .on('finish', () => {
        console.log('Done!');
        console.log('Input:', fs.readFileSync('input.txt', 'utf8'));
        console.log('Output:', fs.readFileSync('output.txt', 'utf8'));
    });