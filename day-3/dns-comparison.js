const dns = require('dns');

console.log('=== dns.lookup() - Uses Thread Pool ===');
console.time('dns.lookup');
dns.lookup('google.com', (err, address) => {
    console.log(`Address: ${address}`);
    console.timeEnd('dns.lookup');
});

console.log('\n=== dns.resolve4() - Uses OS async (epoll/kqueue) ===');
console.time('dns.resolve4');
dns.resolve4('google.com', (err, addresses) => {
    console.log(`Addresses: ${addresses.join(', ')}`);
    console.timeEnd('dns.resolve4');
});

console.log('Main thread continues...');