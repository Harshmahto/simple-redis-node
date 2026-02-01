// handler.js
const parser = require('./Parser');
const store = require('./store');

const handleConnection = (conn) => {
    console.log('new client connected');

    conn.on('data', (data) => {
        const bufferString = data.toString();
        const args = parser.parserMsg(bufferString);
        
        if (args.length > 0) {
            const command = args[0].toUpperCase();

            if (command === 'PING') {
                conn.write('+PONG\r\n');
            } 
            else if (command === 'SET') {
                const key = args[1];
                const value = args[2];
                store.set(key, value);
                conn.write('+OK\r\n');
            } 
            else if (command === 'GET') {
                const key = args[1];
                const value = store.get(key);
                if (!value) {
                    conn.write('$-1\r\n'); 
                } else {
                    conn.write(`$${value.length}\r\n${value}\r\n`);
                }
            } 
            else {
                conn.write('-ERR unknown command\r\n');
            }
        }
    });
    conn.on('end', () => {
        console.log('client disconnected');
    });

    conn.on('error', (err) => {
        console.log('Connection error:', err.message);
    });
}

module.exports = handleConnection;