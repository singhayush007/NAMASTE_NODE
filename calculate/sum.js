// Module protected their variable and functions from leaking.
console.log("Sum Module Executed");
// export function calculateSum(a , b){
//     const sum = a + b;
//     console.log(sum);
// }

function calculateSum(a , b){
    const sum = a + b;
    console.log(sum);
}



var x = 1000;

z = 9000;
console.log(z)  // global variable without var , let , const

// export var x = 1000;

module.exports = {x , calculateSum};