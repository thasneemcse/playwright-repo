/*
promise- is an object that represent the eventual complation or failure of an asynchronous operation and its resulting value.
*/
const promise=new Promise((resolve,reject)=>{
    let sucess=false
    if(sucess){
        resolve("login sucessfull")
    }
    else{
        reject("login failed")
    }
})
promise.then(result=>console.log(result))
.catch(error=>console.log(error))
.finally(()=>console.log("execution completed"))