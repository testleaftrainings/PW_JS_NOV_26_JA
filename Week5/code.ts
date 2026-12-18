// type User={

//    id:number
//    name:string
//    role:string 
// }


// let user1:User={

//    id:101,
//    name:"ramesh",
//    role:"QA"
// }

// let user2:User={

//    id:102,
//    name:"suresh",
//    role:"Tester" 
// }


// console.log(user1.name);
// console.log(user2.role);



//any  -> any is a type that allows a variable to hold any kind of value without type checking

// let empId:any="SA120"  // similar to javascript behavior
// empId=true
// empId=123
// empId=undefined
// console.log(empId.toUpperCase())

// //unknown- A type that can store any value, but requires type checking before performing operations on it

// let data:unknown=1234
// data=true
// data="hello"

// if(typeof data==="string"){
// console.log(data.toUpperCase())
// }

// function stopExecution(message:string):never{

//     throw new Error(message)
// }

// function validatingEnvironment(env:string){ //parameter

// const validEnv=["dev","qa","prod"]

// if(validEnv.includes(env)){

//     console.log("valid environment",env);
//     console.log("continue with test execution");
    
// }else{
// stopExecution(`invalid environment: ${env}`)
//      //console.log("invalid environment",env )
// }

//     }

//     validatingEnvironment("uat")//argument


function searchCustomer(name:string,city?:string){


   if(city) {
    
    console.log(`the name of the customer is ${name} and his city is ${city}`);
    

   }else {

    console.log(`the name of the customer is ${name}`)
   }


}

searchCustomer("gauthami")
searchCustomer("john","chennai")