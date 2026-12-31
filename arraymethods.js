//1. push method


let number=[]
number.push(10)
number.push(20)
number.push(30)
console.log(number)

//2.filter method

let num=[10,20,30,40,50]
console.log(num.filter(num1=>num1>20))

//3.find method

console.log(number.find(num2=>num2>20))
//find method always return a single value


//4. shift method- to delete first element in an array
number.shift()
console.log(number)



//5. includes method- check whether an element is present or not

console.log(number.includes(30))
console.log(number.includes(50))


//6. indexOf method- to return the index of an element

console.log(number.indexOf(20))


//7.reverse method- to print an array in reverse


number.reverse()
console.log(number)