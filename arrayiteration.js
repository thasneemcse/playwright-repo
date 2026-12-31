let colours=new Array("red","blue","green")
for(let i=0;i<colours.length;i++)
{
    console.log(colours[i])
}

//for of loop

for(let col of colours)
{
    console.log(col)
}

// array iteration using foreach method

colours.forEach(function(clr){
 console.log(clr)
})


//forin method

for(let index in colours){
    console.log(index,colours[index])
}


//Map method-used to transform an array element creates a new array


let number=[1,2,3]
let double=number.map(num=>num*2)
console.log(double)