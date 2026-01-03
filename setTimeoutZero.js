console.log('Hello World');

var a = 348629;
var b = 987234;

setTimeout(() => {
    console.log('SetTimeout with 0ms delay executed');
}, 0);


setTimeout(() => {
    console.log('SetTimeout with 5000ms delay executed');
}, 5000);
function multiplyFn(x, y) {
    const result = x * y;
    return result;
}

var c = multiplyFn(a, b);

console.log('Multiplication result is: ', c);