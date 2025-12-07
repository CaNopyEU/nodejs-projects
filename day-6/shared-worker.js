const { workerData, parentPort } = require('worker_threads');

const sharedArray = new Int32Array(workerData.sharedBuffer);

// Increment shared value (atomic operation!)
Atomics.add(sharedArray, 0, 10);

parentPort.postMessage('done');