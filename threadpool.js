const fs = require ("fs");
const crypto = require("crypto");

crypto.pbkdf2("password", "salt", 100000, 512, "sha512", () => {
    console.log("PBKDF2 1");
});

crypto.pbkdf2("password", "salt", 100000, 512, "sha512", () => {
    console.log("PBKDF2 2");
});


fs.readFile("./file.txt" , "utf-8", ()=> console.log("File Reading CB"));

console.log('Last Line of the File.');