const fs = require('fs');

console.log('Start');

// Schedule timer
setTimeout(() => {
    console.log('Timer fired!');
}, 100);

// NON-BLOCKING operation (async file read)
console.time('Total time');
fs.readFile(__filename, (err, data) => {
    console.log('File read complete');
    console.timeEnd('Total time');
});

console.log('End (before file read!)');