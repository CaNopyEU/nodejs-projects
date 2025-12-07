// Run with: node --expose-gc gc-test.js

function createGarbage() {
    const arr = new Array(1e6).fill('garbage');
    return arr;
}

console.log('=== Before allocation ===');
console.log(`Heap Used: ${(process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2)} MB`);

// Create garbage (no reference saved → will be GC'd)
for (let i = 0; i < 10; i++) {
    createGarbage();
}

console.log('\n=== After allocation (before GC) ===');
console.log(`Heap Used: ${(process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2)} MB`);

// Manual GC (normally automatic!)
global.gc();

console.log('\n=== After manual GC ===');
console.log(`Heap Used: ${(process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2)} MB`);