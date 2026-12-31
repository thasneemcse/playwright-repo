/*
Encapsulated class and its properties are more secure(data security/data hiding)
*/
class Student{
   #mark=90        //private data
   getmarks(){
    return this.#mark
   }
}
const stud1=new Student
console.log(stud1.getmarks())