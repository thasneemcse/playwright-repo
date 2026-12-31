/*
hoisting- you can use a variable or a function before they are declared
*/
//var- it allows complete hoisting
/*
console.log(a)
var a=10
console.log(a)*/
//let-it does not allow hoisting- temporal dead zone(TDZ)
/*console.log(b)
let b=20*/

//function hoisting- it allow complete hoisting

console.log('************Function Hoisting*********')
greet()
function greet(){
    console.log('Hello')
}