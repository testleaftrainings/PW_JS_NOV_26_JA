// const name= " playwright "
// console.log(name.trim());

// let companyName="T e s t"
// //let trimmedName=companyName.replace(/\s/,"") // removes white space only at first space
// let trimmedName=companyName.replace(/\s/g,"") // removes white space at all
// console.log(trimmedName);


//replace and replace all

// let text="Test Automation"
// console.log(text.replace("t",'$'));//Tes$ Automation
// console.log(text.replaceAll(" ",''));//Tes$ Au$oma$ion


//how toextract id:'Order ID: #12345-Confirmed'

// let msg='Order ID: #12345-Confirmed'
// let splittedmsg=msg.split(":")//split has converted string into array
// console.log(splittedmsg);//[ 'Order ID', ' #12345-Confirmed' ]-we need 2nd index
//                            //  0          1 index
// let secondsplit=splittedmsg[1].split("-")
// console.log(secondsplit);//[ ' #12345', 'Confirmed' ]
// console.log(secondsplit[0]);// #12345

// //substring
// console.log(msg.substring(10,16));//#12345


//'Automation testing is most important'. find the longest word.

// let s='Automation testing is most important'
// let words=(s.split(" "))
// let longest=""

// for(let i=0;i<words.length;i++){
//     //words[0] Automation,len=10>0
//     //7>10-false
//     //
//    if(words[i].length>longest.length){
//    longest=words[i]
//    }

// }
// console.log(longest);


//extract the time stamp from server log: ERROR: 404 [Time: 12:00] | INFO: Login Success [Time: 12:01] | ERROR: 500 [Time: 12:05]


let log="ERROR: 404 [Time: 12:00] | INFO: Login Success [Time: 12:01] | ERROR: 500 [Time: 12:05]"
let entries=(log.split("|"));
console.log(log.split("|"));
/* [
  'ERROR: 404 [Time: 12:00] ',
  ' INFO: Login Success [Time: 12:01] ',
  ' ERROR: 500 [Time: 12:05]'
] */


for(let a of entries){

  if(a.includes("ERROR")) {
    let time=a.match(/\[Time: (.*?)\]/)  //(/\  \/)
    console.log(time[1]);
    
  } 
    
}

