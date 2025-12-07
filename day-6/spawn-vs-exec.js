const { spawn, exec } = require('child_process');

// spawn - streaming (better for large output)
console.time('spawn');
const ls1 = spawn('ls', ['-lRh', '/usr']);

let spawnData = '';
ls1.stdout.on('data', (data) => {
    spawnData += data;
});

ls1.on('close', () => {
    console.timeEnd('spawn');
    console.log('spawn output size:', spawnData.length);
});

// exec - buffered (worse for large output)
setTimeout(() => {
    console.time('exec');
    exec('ls -lRh /usr', { maxBuffer: 10 * 1024 * 1024 }, (error, stdout) => {
        console.timeEnd('exec');
        if (error) {
            console.error('exec error:', error);
        } else {
            console.log('exec output size:', stdout.length);
        }
    });
}, 2000);