/*
polymorphism-(many forms) same mathod doing different actions in different places
*/
class Addition{
    calculation(){
        console.log('Doing addition of numbers\n')
    }
}
class Multiplication extends Addition{
    calculation(){
        console.log('Doing multiplication of numbers\n')
        super.calculation()
    }
}
class Division extends Addition{
    calculation(){
        console.log('Doing the division of numbers\n')
    }
}
const mul=new Multiplication()
mul.calculation()
const div=new Division()
div.calculation()