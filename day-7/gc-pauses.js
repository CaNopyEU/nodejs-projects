console.log('Creating large objects...\n')

const objects = []

for (let i = 0; i < 100; i++) {
    objects.push(new Array(10 * 1024 * 1024 /8).fill(1));

    if(i % 10 === 0 && global.gc) {
        console.log(`Iteration ${i}: Triggering GC...`)
        console.time('GC pause')
        global.gc()
        console.timeEnd('GC pause')
    }
}

console.log('\nDone!')