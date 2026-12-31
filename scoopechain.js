/*
scoopechain- if a variable is not found in the current scoope java script looks in the outer scope then next outer scope and so on until it reach as global scope
*/

let name='john'
function outer(){
    let age=20
    function inner(){
        let city='thiruvanathapuram'
        console.log(name)
        console.log(age)
        console.log(city)
    }
    inner()
}
outer()