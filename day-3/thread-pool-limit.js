const crypto = require('crypto');

const start = Date.now();

// Crypto operations využívajú thread pool (4 threads default)
for (let i = 0; i < 8; i++) {
    crypto.pbkdf2('secret', 'salt', 100000, 512, 'sha512', () => {
        console.log(`${i + 1}: ${Date.now() - start}ms`);
    });
}

// Expected output:
// First 4 operations finish ~same time (parallel in thread pool)
// Next 4 operations finish later (waiting for thread to be free)