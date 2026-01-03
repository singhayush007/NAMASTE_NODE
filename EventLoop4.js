const fs = require ("fs");


setImmediate(()=> console.log("setImmediate"));

setTimeout(()=> console.log("Timer Expired"), 0);

Promise.resolve().then(()=> console.log("Promise resolved"));

fs.readFile("./file.txt" , "utf-8", ()=> console.log("File Reading CB"));

process.nextTick(()=> console.log("process.nextTick"));

console.log('Last Line of the File.');  

