//object in js
const p1 = {} //empty object
console.log(typeof p1)
p1.name = "netra"
p1.age = 21
console.log(p1)

// if we want to add more values we can add it easily

const p2 = {}
console.log(typeof p2)
p2.name = "mukesh"
p2.age = 32
p2.phone = 9874563210
console.log(p2)

const p3 = {}
p3["name"] = "ramesh"
p3["age"] = 78
p3["city"] = "pune"
p3.mobile = "6547893210"
console.log(p3)
// we can write objects by both types with [] bracket 
//and . 

const p4 = new Object()
p4.name = "suresh"
p4.age = 24
p4["city"] = "pune"
console.log(p4)
