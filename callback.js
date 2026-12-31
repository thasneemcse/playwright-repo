/*
callback function is a function that passed as an argument to another function and it is executed later
*/


function greet(name){
    console.log("hello"+name)
}function user(callback){
    let user='Thasneem'
    callback(user)
}
user(greet)
//callback hell-creating more than one call back in a scenario also know as pyramid of doom