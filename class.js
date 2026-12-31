/* class- it is a blue print or template used to create an object
object- it is an instance of class
syntax-
class ClassName
{

}
*/

class Car{
constructor(brand,colour)
{
    this.brand=brand
    this.colour=colour
}
}
const car1=new Car('swift','red')//ES6 class formate (object creation)
console.log(car1)