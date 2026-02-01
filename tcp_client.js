const net = require("net");

const options = { port: 9090 };

const args = process.argv.slice(2);

if (args.length === 0) {
    console.log("Please provide a command. Example: node client.js SET name gemini");
    process.exit();
}

function encodeRESP(commandArray) {
    let respString = "*" + commandArray.length + "\r\n";
    
    for (let arg of commandArray) {
        respString += "$" + arg.length + "\r\n";
        respString += arg + "\r\n";
    }
    // console.log(respString)
    return respString;
}

const client = net.connect(options, () => {
    console.log("connected to server!");
    const payLoad = encodeRESP(args)
    client.write(payLoad);
});

client.on("data",  (data) => {
    console.log("Client Received:", data.toString().trim());
    client.end(); // Close connection after getting response
});

client.on("end",  () => {
    console.log("disconnected from server");
});

client.on("error", (err) => {
    console.log("Client could not connect:", err.message);
});
