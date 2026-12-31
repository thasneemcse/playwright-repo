// looping statements
/*A looping java script is a control stetement that repeatedly execute a block of code as log as 
a specified condition is statiesfied
there are 3 loop stetements
1 For loop
2 While loop
3 Do while loop

*/
// For loop
/* syntax:
for(initalization;condition;increment or decrement)
{
code to execute
}
*/

//print hello world for 5 times
for(let i=1;i<=5;i++)
{
    console.log('hello world')
}


//print 1 to 10

for(let i=1;i<=10;i++)
{
    console.log(i)
}

// print 25 to30

for(let i=25;i<=30;i++)
{
    console.log(i)
}

//print even number between 1 to 10

for(let i=1;i<=10;i++)
{
    if(i%2==0)
    {
        console.log(i)
    }
}

//print odd number between 1 to 10

for(let i=1;i<=10;i++)
{
    if(i%2!==0)
    {
        console.log(i)
    }
}


//find the sum of all even number between 1 to 10


let sum=0;
for(let i=2;i<=10;i=i+2)
{
        sum=sum+1;
}
    console.log("sum=", sum);
    


    //sum of all numbers from 1 to 10

    let sum1=0;
    for(let i=1;i<=10;i++)
    {
        sum=sum+i;
    }
    console.log("sum=", sum);





    /*while loop-
    is uesd to repeatedly execute a block of code as long as a condition is true
    syntax-
    while(condition)
    {
    code
    }
    */

    // print 1 to 5

    let i=1
    while(i<=5)
    {
        console.log(i)
        i++
    }


    /* d0-while loop-
    syntax
    do
    {
    code
    }
    while(condition)

    */


    // print 1 to 5


    let a=1
    do
    {
        console.log(a)
        a++
    }
    while(a>=5)



        /* Difference between for, while, and do while
        1. condition check-
        for- before execution
        while- before execution
        do while- after execution

        2. minimum execution-
        for- zero
        while- zero
        do while- one time


        3. intilization-
        for- inside the loop
        while- before loop
        do while- before loop


        4. incrementation-
        for-  inside the loop declaration
        while- inside the loop body
        do while- inside the loop body

        */
