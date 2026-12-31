/*
it is a mecanisum used to trasfer the properties of one file to another file
1. uses of module:
2. reusability of code
3. organize the code
4. avoid duplicate code
5. easily maintanable for large scale projects

two types of module:
1. comman js module
2. ES module

eg: of comman js module (old version)

math.js
--------------

function add(a,b){
return a+b
}
module.exports=add    // export keyword is used fpr exporting

app.js
------------

const add=require('./math.js')    //require keyword is used for importing
console.log(add(10,5))


eg of ES module(latest)

math.js
----------

export function add(a,b){      //export keyword is used for exporting
return a+b
}

app.js
-------------

import{add} from'./math.js'   //import keyword is used for importing
console.log(add(10,5))
*/
/*
Multiple functions
---------------------
Math.js
--------

export function add(a,b){
    return a+b
}
export function div(c,d){
    return c/d
}Math.js
---------

export function add(a,b){
    return a+b
}
export function div(c,d){
    return c/d
}

App.js
-------

import{add,div} from './math.js'       //1st method
console.log(add(10,5))


app.js
------

import{add} from './math.js'          //2nd method
import{div} from './math.js'
console.log(add(10,5))
*/
