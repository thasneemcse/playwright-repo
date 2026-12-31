/*
thiskeyword is used to refer current class properties
superkeyword is used to refer immediate  parent class property
*/


const person={
    name:'THASNEEM',
    greet(){
        console.log(this.name)
    }
}
person.greet()