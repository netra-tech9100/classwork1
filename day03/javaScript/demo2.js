// different types of types we can use in java script
let n1 
// template string
console.log(`value of n1-${n1},type of n1- ${typeof n1}`)//undefined

n1 = 10
console.log(`value of n1-${n1},type of n1 - ${n1}`)//number

n1 = "sunbeam"
console.log(`value of n1 - ${n1},typeof n1- ${n1}`) //string

n1 = true
console.log(`value of n1 - ${n1},typeof n1 - ${n1}`) // boolean

n1 = null
console.log(`value of n1 - ${n1},typeof n1- ${n1}`)//object

console.log(`Division - ${10/0}`)//infinity

console.log(`multiplication - $(10*"sunbeam)`) //NaN