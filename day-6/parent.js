const { fork } = require('child_process');
const http = require('http');

// HTTP server (non-blocking!)
const server = http.createServer((req, res) => {
    if (req.url === '/fib') {
        // Offload CPU-intensive task to child process
        const child = fork('./fibonacci-worker.js');

        child.send({ n: 40 });

        child.on('message', (msg) => {
            res.end(`Fibonacci result: ${msg.result}`);
            child.kill();
        });

        child.on('error', (err) => {
            res.statusCode = 500;
            res.end(`Error: ${err.message}`);
        });
    } else {
        res.end('Hello, World!');
    }
});

server.listen(3000, () => {
    console.log('Server running on port 3000');
    console.log('Try: curl http://localhost:3000/fib');
});