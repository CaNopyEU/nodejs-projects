console.log('Start');

// Macrotask (should fire after 0ms)
setTimeout(() => {
    console.log('Macrotask: setTimeout');
}, 0);

// Infinite microtasks (BAD!)
function addMicrotask() {
    process.nextTick(() => {
        console.log('Microtask');
        addMicrotask();  // Schedule another microtask (infinite loop!)
    });
}

addMicrotask();

console.log('End');

// setTimeout NEBUDE NIKDY vykonaný! (microtasks majú prioritu)