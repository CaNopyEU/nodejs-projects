console.log('1: Start');

setTimeout(() => console.log('2: setTimeout 0'), 0);

setTimeout(() => console.log('3: setTimeout 10'), 10);

setImmediate(() => console.log('4: setImmediate'));

process.nextTick(() => {
    console.log('5: nextTick');
});

Promise.resolve().then(() => {
    console.log('6: Promise 1');
}).then(() => {
    console.log('7: Promise 2');
});

process.nextTick(() => {
    console.log('8: nextTick 2');
});

console.log('9: End');