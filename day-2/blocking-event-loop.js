const fs = require('fs');

console.log('Start');

// Schedule timer
setTimeout(() => {
    console.log('Timer fired!');
}, 100);

// BLOCKING operation (synchronous file read)
console.time('Blocking operation');
const data = fs.readFileSync(__filename);  // BLOCKS event loop!
let count = 0;
for (let i = 0; i < 1e9; i++) {  // CPU-intensive (1 billion iterations)
    count++;
}
console.timeEnd('Blocking operation');

console.log('End');

// Timer NEBUDE fired včas (delayed by blocking code!)