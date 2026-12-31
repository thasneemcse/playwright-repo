/* jumpingstatemts-
jumping statements are the statements that change the normal flow of execution of a program
3 types of jumping statements
1 break
2 continue
3 return
*/

// 1 break- is used to imediately stock a loop or switch statements

for(let i=1;i<=5;i++)
{
    if(i==3)
    {
        break
    }
console.log(i)
}

// continu- is uesd to skip the current iteration and move to the next iteration

for(let i=1;i<=5;i++)
{
    if(i==3)
    {
        continue
    }
console.log(i)
}

// return- is mainly used inside a function to written a value and stop the execution of the function
