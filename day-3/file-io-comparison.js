const fs = require('fs');

console.log('=== Synchronous (Blocking) ===');
console.time('Sync read');
try {
    const data = fs.readFileSync(__filename, 'utf8');
    console.log(`File size: ${data.length} bytes`);
} catch (err) {
    console.error('Error:', err);
}
console.timeEnd('Sync read');

console.log('\n=== Asynchronous (Non-blocking) ===');
console.time('Async read');
fs.readFile(__filename, 'utf8', (err, data) => {
    if (err) {
        console.error('Error:', err);
    } else {
        console.log(`File size: ${data.length} bytes`);
    }
    console.timeEnd('Async read');
});

console.log('This prints BEFORE async read completes!');