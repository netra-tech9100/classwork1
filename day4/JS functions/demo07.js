// callback functions
//functions that are passed as an agument to the 
//higher order function is called callback functions

function add(n1,n2){
    return n1+n2
}
function sub(n1,n2){
    return n1-n2
}
function mul(n1,n2){
    return n1*n2
}
function div(n1,n2){
    return n1/n2
}

function arithmeticExecuter(fn,n1,n2){
    const res = fn(n1,n2)
    console.log(`Result :${res}`)
}

// fn is a callback function 
// we pass fn and the parameters which  are used in above functions
//we use call back function when the format of code is fixed

arithmeticExecuter(add,20,10)
arithmeticExecuter(sub,20,10)
arithmeticExecuter(mul,20,10)
arithmeticExecuter(div,20,10)
