/*
string is a primitive datatypes.also it is a sequence of characters
we can write a string in javasript enclosed with aeither single quote or a double quote
*/
let a='helloworld'
let b="hi"
//string methods
// toLowerCase()- converts to lower case
let str="QweTY"
console.log(str.toLowerCase())
//toUpperCase()- coverts to upper case
let str2="AESDdfghfhgDFfgg"
console.log(str2.toUpperCase())
//trim()-removes space from begining or end
let str3="  caption  "
console.log(str3.trim)
console.log(str3.trim())
//includes()-check whether a text exists
let str4="Automation Testing"
console.log(str4.includes("Testing"))
//statswith()-checks begining of string
let str5="HelloWorld"
console.log(str5.startsWith('he'))
//replace()-replace a test
let str6="HelloWorld"
console.log(str6.replace("Hello","hi"))
//charat()-retures the character at an index
let str7="Automation"
console.log(str7.charAt(3))
//length-to find the number of characters
let str8="hi world"
console.log(str8.length)