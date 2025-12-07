const fs = require('fs');

console.log('=== Main module (non-deterministic) ===');

setTimeout(() => console.log('Main: setTimeout'), 0);
setImmediate(() => console.log('Main: setImmediate'));

console.log('\n=== I/O cycle (deterministic) ===');

fs.readFile(__filename, () => {
    setTimeout(() => console.log('I/O: setTimeout'), 0);
    setImmediate(() => console.log('I/O: setImmediate'));
});