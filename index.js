// index.js
const net = require('net');
const handleConnection = require('./handler');

const server = net.createServer(handleConnection);

server.on('error', (err) => {
    console.log('Server error:', err.message);
});

server.listen(9090, () => {
    console.log('Redis Clone listening on port 9090');
});