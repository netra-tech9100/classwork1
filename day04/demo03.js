//constructor function

function Person(name = "",age = 0){
    this.name = name
    this.age = age
}

const p1 = new Person()
console.log(p1)

const p2 = new Person("anil",32)
console.log(p2)

const p3 = new Person("mukesh",46)
p3.mobile = 54316987203
console.log(p3)

const p4 = new Person("netra",21)
p4.city = "mumbai"
console.log(p4)
