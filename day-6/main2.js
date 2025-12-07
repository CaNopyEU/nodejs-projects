const { Worker } = require('worker_threads');

// Shared memory buffer
const sharedBuffer = new SharedArrayBuffer(4); // 4 bytes
const sharedArray = new Int32Array(sharedBuffer);

console.log('Initial value:', sharedArray[0]); // 0

const worker = new Worker('./shared-worker.js', {
    workerData: { sharedBuffer }
});

worker.on('message', (msg) => {
    console.log('Worker done!');
    console.log('Final value:', sharedArray[0]); // Modified by worker!
});