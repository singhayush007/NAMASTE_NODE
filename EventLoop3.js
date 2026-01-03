const fs= require("fs");
setImmediate(() => {
    console.log("setImmediate");
});

setTimeout(() => {
    console.log("Timer Expired");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise resolved");
}  );   

fs.readFile("./file.txt" , "utf-8", () => {
    console.log("File Reading CB");
});

process.nextTick(() => {
    console.log("process.nextTick");
});

setImmediate(() => {
    console.log("Second setImmediate");

    console.log("File reading CB")
});

process.nextTick(() => {
    console.log("Second process.nextTick");
});

console.log('Last Line of the File.')


// Expected Output Order:
// Last Line of the File.
// Process.nextTick
// Second process.nextTick
// Promise resolved
