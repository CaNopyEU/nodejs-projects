const cache = new Map();
const MAX_SIZE = 3;

console.log('Starting with LRU cache...\n');
if (global.gc) global.gc();

setInterval(() => {
    // Add to cache
    const key = Date.now();
    const data = new Array(1e6).fill('x');
    cache.set(key, data);

    // Remove oldest entry if cache too large
    if (cache.size > MAX_SIZE) {
        const oldestKey = cache.keys().next().value;
        cache.delete(oldestKey);
    }

    const mem = process.memoryUsage();
    console.log(`Heap used: ${(mem.heapUsed / 1024 / 1024).toFixed(2)} MB`);
    console.log(`Cache size: ${cache.size}\n`);
}, 1000);