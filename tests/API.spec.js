/*API=is act as a bridege between user and the servier
reponse code
1,200=ok or request susessfull
2, 201= creates a new response
3, 204= no content
4, 400= bad request
5, 401= unautherzed
6, 403= forbidden(invalid request)
7. 405= method not allowed
8. 500= internal server error
9. 502= bad gateway(server plm)
10. 503= servier unavailable
*/


import {test,expect} from '@playwright/test'
import { request } from 'node:http'
test('get request-fetch user',async({request})=>{
    const response=await request.get('https://jsonplaceholder.typicode.com/users/1')
    expect(response.status()).toBe(200)
    const responsebody=await response.json()
    console.log(responsebody)
})





test('post request-create user',async({request})=>{
    const response=await request.post('https://jsonplaceholder.typicode.com/users',{
         "id": 11,
    "name": "thasneem",
    "username": "thasni",
    "email": "thasneem@gmai.com",
    "address": {
      "street": "koppam",
      "suite": "Apt. 456",
      "city": "thiruvanathapuram",
      "zipcode": "695615",
      "geo": {
        "lat": "-10.00000",
        "lng": "81.17765"
      }
    },
    "phone": "657898980987",
    "website": "ghvjhjbgvggv",
    "company": {
      "name": "Robotics",
      "catchPhrase": "Multi-played layerhghjh",
      "bs": "harness player   e-markets"
    }
    })
    expect(response.status()).toBe(201)
    })




    test.only('patch request-update partial user data',async({request})=>{
        const response=await request.patch('https://jsonplaceholder.typicode.com/users/1',{
            data:{
                email:'updatedemail@gmail.com'
            }
        })
        expect(response.status()).toBe(200)  
      })





      test('put request-update entere data',async({request})=>{

        const response=await request.put('https://jsonplaceholder.typicode.com/users/1',{
            data:{
                name:"thasneem",
                EMAIL:'thasneem@gmail.com'
            }

        })
        expect(response.status()).toBe(200)   
      })






      
      test('delete request-delete user data',async({request})=>{
     const response=await request.put('https://jsonplaceholder.typicode.com/users/1')
        expect(response.status()).toBe(200) 
      })