const https = require('https');

const start = Date.now();

// Network I/O NEPOUŽÍVA thread pool (OS-level async!)
for (let i = 0; i < 8; i++) {
    https.get('https://jsonplaceholder.typicode.com/todos/1', (res) => {
        res.on('data', () => {}); // Consume data
        res.on('end', () => {
            console.log(`${i + 1}: ${Date.now() - start}ms`);
        });
    }).on('error', (err) => {
        console.error(`${i + 1}: Error - ${err.message}`);
    });
}

// Expected output:
// All 8 requests run concurrently (NO 4-thread limit!)