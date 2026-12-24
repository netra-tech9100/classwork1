function add(n1,n2,n3,n4){
    console.log(`Addition : ${n1+n2+n3+n4}`)
}

add()
add(10)
add(10,20)
add(10,20,30)
add(10,20,30,40)
add(10,20,30,40,50)

// when we do not init any default parameter 
// it will take undefined values in js
//so output for 1st 4 function calls will be (NaN not a number)

//so just init or give default values to n1to n4 
//if value is not given they will take that values and 
//give output

function add(n1 = 0,n2 = 0,n3 = 0,n4 = 0){
    console.log(`Addition : ${n1+n2+n3+n4}`)
}

add()
add(10)
add(10,20)
add(10,20,30)
add(10,20,30,40)
add(10,20,30,40,50)