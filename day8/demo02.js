function add(a,b){
    //string template/interpolation
    console.log(`a+b = ${a+b}`)
}
const op1 = add //function alias
op1(10,20)

//anonymous function
const op2 = function(a,b){
    console.log(`subtraction = ${a-b}`)
}
op2(22,7)

//lambda expression -- multiline
const op3 = (a,b) => {
    const res = a * b
    console.log(`a*b = ${res}`)
}
op3(22,7)

//lambda function oneliner
const op4 = (a,b) => console.log(`a / b = ${a / b}`)
op4(22,7)

//higher order function-- onliner
function doOperation(a,b,op) {
    op(a,b)
}
doOperation(22,7,(x,y) => console.log(`a % b = ${x % y}`))
console.log("---------------------------")

//callback function -- typically defined by developer and called by system
countries = ["india","usa","bhutan","nepal","london"]
countries.forEach((name) => console.log(name))
console.log("---------------------------")

capCountries = countries.map((name) => name.toUpperCase())
capCountries.forEach((name) => console.log(name))
console.log("--------------------------")