const leaks = []

console.log('Starting memory leak...\n')

setInterval(() => {
    const data = new Array(1e6).fill('x');
    leaks.push(data)

    const mem = process.memoryUsage()
    console.log(`Heap used: ${(mem.heapUsed / 1024 / 1024).toFixed(2)} MB`)
    console.log(`Array size: ${leaks.length}\n`)
}, 1000)
