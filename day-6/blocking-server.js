const http = require('http');

function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

const server = http.createServer((req, res) => {
    const result = fibonacci(40);  // Takes ~1-2 seconds!
    res.end(`Result: ${result}`);
});

server.listen(3000);

// Problem: While calculating fibonacci(40), NO other requests processed!
// Server becomes unresponsive.