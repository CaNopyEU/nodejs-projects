const http = require('http');

const users = [];

const server = http.createServer((req, res) => {
    if (req.url === '/create') {
        // Create 1000 users (memory leak!)
        for (let i = 0; i < 1000; i++) {
            users.push({
                id: Date.now() + i,
                name: `User ${i}`,
                data: new Array(1000).fill('x')
            });
        }

        res.end(`Created 1000 users. Total: ${users.length}\n`);
    } else {
        res.end(`Total users: ${users.length}\n`);
    }
});

server.listen(3000, () => {
    console.log('Server running on port 3000');
    console.log('Test: curl http://localhost:3000/create');
});