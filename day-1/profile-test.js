function heavyComputation() {
    let result = 0;
    for (let i = 0; i < 1e7; i++) {  // 10 million iterations
        result += Math.sqrt(i);
    }
    return result;
}

console.time('computation');
const result = heavyComputation();
console.timeEnd('computation');

console.log(`Result: ${result}`);