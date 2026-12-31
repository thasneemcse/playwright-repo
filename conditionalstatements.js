/*conditional statement- is used to execute different block of code based on a condition
there are 4types of conditional statements
1 if
2 if else
    3 if elseif else
          4 switch
*/
/* if
syntax-
if(condition)
{
statements
}
if statement checks a condition, if the condition is true the statement inside theif block are executed
if the condition is false if the statements are skip
*/
//voting eligibility
let age=20
if(age>=18)
{
    console.log('eligible to vote')
}

let num=22
if(num>0)
{
    console.log('positive number')
}
//even number
let num1=22
if(num1%2==0)
{
    console.log("even number")
}
//check user name
let username='admin'
if( username=='admin')
{
    console.log("Welcome,admin")
}
//loan eligibility
let sal=30000
if(sal>=30000)
{
    console.log('eligible for loan')
}
/*
if else-is a decition making statement, it execute one block when the condition is true,and
syntax-
if(condition)
{
satatements
}
*/
//voting eligibility

let agea=18
if(agea>=18)
{
    console.log('eligible for Vote')
}
else{
    console.log('not eligible')
}
//number is odd or even
let numb=10
if(numb%2==0)
{
    console.log('Even Number')
}
else{
    console.log('Odd number')
}
// Greater Number
let numb1=10,numb2=20
if(numb1>numb2)
{
    console.log(numb1+'is greater than' +numb2)
}
else{
    console.log(numb2+'is greater than'+numb1)
}
//check password
let pass1='admin123'
if(pass1=='admin123')
{
    console.log('password is correct')
}
else{
    console.log('password is wrong')
}
//divisible by 5
let numx=20
if(numx%5==0)
{
    console.log(numx+'is divisible by 5')
}
else{
    console.log(numx+'is not divisible by 5')
}

/*if elseif else- is used to check multiple condition.java script execute the condition from
top to bottam and execute the block of the first true condition
if non of the condition are true else block executed.
syntax-
if(condition)
{
statement
}
else if(condition)
{
statements
}
else if(condition)
{
statements
}
else
{
    statements
    }

*/
// largest of two number
let b1=40,b2=40
if(b1>b2)
{
    console.log(b1+'is greater')
}
else if(b2>b1)
{
    console.log(b2+'is greater')
}
else
{
    console.log('both are equal')
}

// positive negative or zero
let cnum=-1
if(cnum>0)
{
    console.log(cnum+'is positive')
}
else if(cnum<0)
{
    console.log(cnum+'is negative')
}
else
{
    console.log('zero')
}

//Role logging
let role='ad'
if(role=='admin')
{
console.log('admin has logged')
}
else if(role=='student')
{
    console.log('student has logged')
}
else
{
    console.log('invalid login')
}



// day type
let day='sunday'
if(day=='sunday')
{
    console.log('is weekend')
}
else if(day=='saturday')
{
    console.log('is weekend')
}
else
{
    console.log('not weekend')
}



/*
operators-AND,OR
AND-returs to both conditions are true
OR-returs true when either of the one condition is true
*/
// AND example

let mark=75,attendance=80
if(mark>=20 && attendance>=75)
{
    console.log('is eligible to pass')
}
else 
{
    console.log('is not eligible to pass')
}
// OR operator
let id=false,hallticket=false
if(id||hallticket)
{
    console.log('allowed')
}
else
{
    console.log('not allowed')
}

/*
SWITCH statement
is a conditional statement in java script used to execute one block of code from multiple 
possible cases based on the value of an exepration
syntax
switch(exeprection)
{
case value1:
    code
    break
    

    case value2:
    code
    break


    case value3:
        code
        break
        

        
        default:
            code
}
*/
let day1=3
switch(day1)
{
    case 1:
        console.log('Monday')
        break

        case 2:
            console.log('Tuesday')
            break

            case 3:
                console.log('wednesday')
                break

                case 4:
                    console.log('Thursday')
                    break

                    case 5:
                        console.log('Friday')
                        break

                        case 6:
                            console.log('Saterday')
                            break

                            case 6:
                                console.log('Sunday')
                                break

                                default:
                                    console.log('Invalid')


}



// grade calculation
let grade='a'
switch(grade)
{
    case 'a':
        console.log('Excellent')
        break

        case 'b':
            console.log('good')
            break

            case 'c':
                console.log('passed')
                break

                default:
                    console.log('failed')

    

}


//calculator


let bnum=198 , dnum=777
let operator='+'
switch(operator)
{

    case '+':
        console.log(bnum+dnum)
        break

        case "-":
            console.log(bnum-dnum)
            break

            case '*':
            console.log(bnum*dnum)
            break

            case '/':
                console.log(bnum/dnum)
                break

                default:
                    console.log('invalid calculation')
}


