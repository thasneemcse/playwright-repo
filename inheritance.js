/*inheritance-archiving the properties of one class to another class
parent class
child class
*/

class Animal{
    eat(){
    console.log('Animal is eating')
    }

}

class Dog extends Animal{
bark(){
    console.log('Dog is barking')
}
}
const dog1=new Dog()
dog1.bark()
dog1.eat()