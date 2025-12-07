const { Worker } = require('worker_threads');

function runWorker(workerData) {
    return new Promise((resolve, reject) => {
        const worker = new Worker('./worker.js', { workerData });

        worker.on('message', resolve);
        worker.on('error', reject);
        worker.on('exit', (code) => {
            if (code !== 0) {
                reject(new Error(`Worker stopped with exit code ${code}`));
            }
        });
    });
}

async function main() {
    console.time('Single-threaded');
    const result1 = await runWorker(40);
    const result2 = await runWorker(40);
    const result3 = await runWorker(40);
    const result4 = await runWorker(40);
    console.timeEnd('Single-threaded');

    console.time('Multi-threaded');
    const results = await Promise.all([
        runWorker(40),
        runWorker(40),
        runWorker(40),
        runWorker(40),
    ]);
    console.timeEnd('Multi-threaded');

    console.log('Results:', results);
}

main();