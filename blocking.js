const crypto = require ("crypto");
// Crypto module provides cryptographic functionality that includes a set of wrappers for OpenSSL's hash, HMAC, cipher, decipher, sign, and verify functions.
console.log("Hello world");
var a = 8569253;
var b = 23856329;


// PBKDF = Password-Based Key Derivation Function
crypto.pbkdf2("password" , "salt" , 100000 , 64 , "sha512" , (err , derivedKey)=>{
    if(err) throw err;
    console.log("Derived Key: " , derivedKey.toString("hex"));
});

function multiplyFn(x , y){
    const result = x * y;
    return result;
}

var c = multiplyFn(a , b);

console.log("Multiplication result is: " , c);