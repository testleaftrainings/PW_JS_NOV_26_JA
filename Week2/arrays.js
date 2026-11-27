// let num=[1,2,3]
//map modifies althe elements in the array
// let result=num.map(a=>a*2)
// console.log(result) //[ 2, 4, 6 ]

//filter -unique value
// console.log(result.filter(a=>a>4));//[ 6 ]

//sort()->default sorting in js is by string i.e sorting with ascii values
// let arrsor=["sel", "Wel",1,4]
// console.log(arrsor.sort())//[ 1, 4, 'sel', 'wel' ]

//number sorting 
// let numarr=[3,7,11,2]
// //1st pass=[3,7,2,11]
// //2nd pass=[3,2,7,11]
// //3rd pass=[2,3,7,11]
// console.log(numarr.sort((a,b)=>a-b));//ascending order
// console.log(numarr.sort((a,b)=>b-a));//descending order

//find the missing array value: Input: [1, 2, 4, 5, 6]

const b=[1,2,4,5,6]
const n=6//(strats from 1 to 6)
 //formula (n*(n+1))/2
 const exp=(n*(n+1))/2
 const act=b.reduce((sum,num)=>sum+num,0)//21
 console.log(exp-act);
 

/* logic:

expected sum=1+2+4+5+6=18
Actual sum= 1+2+3+4+5+6=21 

missing number=Actual-expected = 3*/

