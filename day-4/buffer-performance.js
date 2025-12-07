const iterations = 1000000;

// String concatenation (SLOW!)
console.time('String concatenation');
let str = '';
for (let i = 0; i < iterations; i++) {
    str += 'a';
}
console.timeEnd('String concatenation');

// Buffer allocation (FAST!)
console.time('Buffer allocation');
const buffers = [];
for (let i = 0; i < iterations; i++) {
    buffers.push(Buffer.from('a'));
}
console.timeEnd('Buffer allocation');

// Buffer concatenation
console.time('Buffer concatenation');
const result = Buffer.concat(buffers);
console.timeEnd('Buffer concatenation');

console.log('Final buffer size:', (result.length / 1024 / 1024).toFixed(2), 'MB');