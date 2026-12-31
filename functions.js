/* Functions-
A function in  java script is a block of reusable code that performs a specific tasks
instead of writing the same code multiple times we can write it ones inside a function and call it whwnever needed
functions in java script are used to organize the code,  avoid code repatation, reuse code, perform specific task,
accept parameters and written results
tpes of fuctions;-
1. non parameterised function
2. parameterised function
3. fuction with written types
4. arrow function
5. annonymous function
*/


// 1. non parameterised functions- a non parametrised function is a function that does not accept any parametrs
/*Syntax- 
function functionName()
{

}
*/
function display()
{
 console.log('Good Mng')
}
display()


console.log('******* students details*******')
function details()
{
    console.log('NAME:Thasneem')
    console.log('AGE:22')
    console.log('COURSE: Playwrite')
}
details()

console.log('******* sum of two numbers*******')
function sum()
{
    let a=2,b=2
    console.log(a+b)
}
sum()

// 2. functions with written types
/*
syntax-
function functionName()
{
return value
}
*/


console.log('******* print name*******')
function printName()
{
    return 'Thasneem'
}
let name= printName()
console.log('name')
console.log(printName())


console.log('******* sum of teo numbers*******')

function addition()
{
    let a1=10,b1=10
    let c1=a1+b1
    return c1
}
console.log(addition())


/* 3. parametrized functions- A parametized function is a function that accept one or more parameters as inputs.
the parameters are written inside the paranthesis.
syntax-
function functionName(parameter1,parameter2,.........)
{

}
functionName(argument1,argument2,........)
*/


console.log('*******Greeting*******')

function greet(name)
{
    console.log('good morning '+name)
}
greet('thasneem')


console.log('*******multiplecation*******')

function multiply(n1,n2)
{
    let prod=n1*n2
    console.log('the product is'+prod)
}
multiply(20,30)


console.log('******* parametrized function with return value*******')

function division(i,j)
{
    let yy=i/j
    return i/j
}
console.log(division(334,5))



/*
arrow functions-it is one of the short hand method used for writing a function

*/
const nam=()=>{
    console.log('thasneem')
}
nam()

console.log('*******addition*******')

const addn=(v,w)=>
{
console.log(v+w)
}
addn(33,33)


// runtime environmemt in java script =is node
//usage of break =stop a loop
// continue= to skip an iteration
// types of data typre
//primitive and non primitive
// types of keyword used to declaare var,const,let


console.log('*******default parametwr in functions*******')


function visit(name="guest")
{
    console.log("hello"+name)
}
visit()