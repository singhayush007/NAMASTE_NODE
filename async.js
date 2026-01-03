const fs = require("fs");
const https = require("https");

console.log("Hello world");
var a = 8569253;
var b = 23856329;


https.get("https://dummyjson.com/products/1" , (res)=>{
    console.log("Fetched Data Successfully");
})

setTimeout(()=>{
    console.log("SetTimeout called after 5 seconds");
}, 5000);

fs.readFile("./file.txt" , "utf-8" , (err , data)=>{
    console.log("File Data:", data);
});

function multiplyFn(x , y){
    const result = x * y;
    return result;
}

var c = multiplyFn(a , b);

console.log("Multiplication result is: " , c);