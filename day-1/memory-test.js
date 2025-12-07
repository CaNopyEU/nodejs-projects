// Initial memory
console.log('=== Initial memory ===');
console.log(process.memoryUsage());

// Allocate large array
console.log('\n=== Allocating 1 million items ===');
const bigArray = new Array(1e6).fill('hello world');

console.log(process.memoryUsage());

// Calculate delta
function formatBytes(bytes) {
    return (bytes / 1024 / 1024).toFixed(2) + ' MB';
}

const mem = process.memoryUsage();
console.log('\n=== Formatted ===');
console.log(`RSS:         ${formatBytes(mem.rss)}`);
console.log(`Heap Total:  ${formatBytes(mem.heapTotal)}`);
console.log(`Heap Used:   ${formatBytes(mem.heapUsed)}`);
console.log(`External:    ${formatBytes(mem.external)}`);
