function add(n1,n2){
    console.log(`Addition : ${n1+n2}`)
}

//function alias
//manes we can store same function in 2 different variable
//it will points towards the same function

let myadd = add

add(10,20)
myadd(11,22)

//both will be called with same function