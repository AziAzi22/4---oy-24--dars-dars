// const event = require('events');
// const eventEmitter = new event.EventEmitter();

// eventEmitter.on("salom", () => {
//     console.log("salom hammga");

// })
// eventEmitter.emit("salom");

// const http = require("http");
// const event = require("events");

// class ActiveUser extends event.EventEmitter {}

// const activeUsers = new ActiveUser();

// const onlineUsers = new Map();

// function checkOffline() {
//   const now = Date.now();
//   for (const [time, adress] of onlineUsers) {
//     if (now - time > 5000) {
//       activeUsers.emit("offlineUser", adress);
//       onlineUsers.delete(adress);
//     }
//   }
// }

// const app = http.createServer((req, res) => {
//   if (req.method === "GET" && req.url === "/connection") {
//     const ipAdress = req.socket.remoteAddress;

//     activeUsers.emit("onlineuser", ipAdress);

//     onlineUsers.set(Date.now(), ipAdress);

//     res.end("online user: " + ipAdress);
//   }
// });

// activeUsers.on("onlineuser", (userIp) => {
//   console.log("online user", userIp);
// });
// activeUsers.on("offlineUser", (userIp) => {
//   console.log("offline user", userIp);
// });

// setInterval(checkOffline, 5000);

// app.listen(3000, () => {
//   console.log("server is running at 3000");
// });

// readableStream

// const fs = require('fs');
// // fs.openSync("index.txt", "w");
// const result = fs.createReadStream("index.txt");
// result.on("data", (str) => {
// console.log(str.toString());
// })

// result.on("end", (a) => {
//     console.log("bo'ldi");

// })

// result.on("error", (err) => {
//     console.log(err);
// })

// writableStream

// const fs = require("fs");

// const writableStream = fs.createWriteStream("output.txt");

// writableStream.write("salom uyqichilar");

// writableStream.end("");

// dublex stream

// const { Duplex } = require("stream");

// const duplexStriem = new Duplex({
//   read(size) {
//     this.push(`ma\'lumot o\'qilidi\n`);
//     this.push(null);
//   },
//   write(chunk, encoding, callback) {
//     console.log("Yozilmoqda:", chunk.toString());
//     callback();
//   },
// });

// duplexStriem.on("data", (chunk) => {
//   console.log(chunk.toString());
// });

// duplexStriem.write("yangi yozuv");
// duplexStriem.end();

// Transform Stream

// const { Transform } = require("stream");

// const transformStream = new Transform({
//   transform(chunk, encoding, callback) {
//     this.push(chunk.toString().toUpperCase());
//     callback();
//   },
// });

// process.stdin.pipe(transformStream).pipe(process.stdout)

const http = require("http");
const fs = require("fs");
const { read_file, write_file } = require("./file manager/file-manager");

const app = http.createServer((req, res) => {
  // users

  if (req.url === "/get_all_users" && req.method === "GET") {
    const fileData = read_file("user.json");

    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify(fileData));
  }

  // post

  if (req.url === "/add_user" && req.method === "POST") {
    req.on("data", (chunk) => {
      const user = JSON.parse(chunk);
      const fileData = read_file("user.json");

      fileData.push(user);

      write_file("user.json", fileData);

      res.writeHead(200, { "content-type": "application/json" });
      res.end(
        JSON.stringify({
          message: "added new user",
        })
      );
    });
  }

  // product

  if (req.url === "/get_all_products" && req.method === "GET") {
    const fileData = read_file("product.json");

    // fs.readFileSync("./data/product.json", "utf-8");
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify(fileData));
  }


  if (req.url === "/add_product" && req.method === "POST") {
    req.on("data", (chunk) => {
      const user = JSON.parse(chunk);
      const fileData = read_file("product.json");

      fileData.push(user);

      write_file("product.json", fileData);

      res.writeHead(200, { "content-type": "application/json" });
      res.end(
        JSON.stringify({
          message: "added new product",
        })
      );
    });
  }


});

app.listen(3000, () => {
  console.log("server is running at 3000");
});
