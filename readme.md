# Custom Redis Clone (Node.js)

A lightweight, in-memory key-value store built from scratch in Node.js. This project implements a custom **RESP (Redis Serialization Protocol)** parser to handle TCP streams, mimicking the core functionality of the official Redis server.

## 🚀 Features

* **Custom RESP Parser:** Implements a robust state-machine parser to decode protocol messages (`*Arrays` and `$BulkStrings`).
* **TCP Networking:** Built on raw Node.js `net` module (no Express/HTTP wrappers).
* **Modular Architecture:** Separation of concerns between Networking, Parsing, Storage, and Command Handling.
* **Supported Commands:**
    * `SET key value` (Store data)
    * `GET key` (Retrieve data)
    * `PING` (Health check)
    * `ECHO message` (Debug echo)

## 🛠️ Architecture

The project is structured into four distinct modules to ensure scalability and clean code:

* **`index.js`**: The entry point. Initializes the TCP server.
* **`handler.js`**: Manages client connections and routes parsed commands.
* **`parser.js`**: A pure logic module that converts raw TCP buffers into executable commands using a pointer-based algorithm ($O(N)$ complexity).
* **`store.js`**: The in-memory data structure (Vault) acting as the database.

## 📦 Prerequisites

* Node.js (v12 or higher)
* Telnet or Netcat (optional, for testing)

## 🏃‍♂️ How to Run

### 1. Start the Server
Open your terminal and run:
```bash
node index.js
```
### 2. Connect & Test (Using the Custom Client)
I have included a client.js script that formats your text into RESP protocol automatically. Open a new terminal:

Set a Value:

```Bash
node client.js SET mykey "Hello World"
```
Get a Value:

```Bash
node client.js GET mykey
```
Ping the Server:

```Bash
node client.js PING
```
### 3. Connect (Using Official Redis CLI)
Since this server follows the standard Redis protocol, you can connect using the real redis-cli:

```Bash
redis-cli -p 9090
```
### 🧠 Technical Highlights (The "Why")
The Custom Parser
Instead of waiting for the full request to arrive, the parser processes the stream. It handles the RESP format:
 
* *3 (Array of 3 elements)

* $3 (String of length 3)

* SET (The data)

### Buffer Management
The server implements an Accumulator Pattern to handle TCP packet fragmentation, ensuring that partial commands are buffered until the full message arrives.

### 🔮 Future Improvements
* [ ] Expiry: Implement SET key value EX seconds to auto-delete keys.

* [ ] Persistence: Save the store object to a generic dump.rdb file on disk.

* [ ] Concurrency: handle multiple clients updating the same key simultaneously.