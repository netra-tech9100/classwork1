function demo1(){
    //js object with hardcoded values

    const p1 = {
        id:1,
        title:"Mac book pro",
        price:150000
    }
    console.log("p1:",p1)
}
demo1()

function demo2(){
    //js object with values given in variables
    const p2_id = 2;
    const p2_title = "iPhone 18";
    const p2_price = 150000
    const p2 = {
        id:p2_id,
        title : p2_title,
        price:p2_price
    }
    console.log("p2:",p2)
}
demo2()

function demo3(){

    //create js object with property shorthand
    const id = 3
    const title = "iPad Pro"
    const price = 125000
    //const p3 = {id,title,price}
    const p3 = {id:id,title:title,price:price}
    console.log("p3:",p3)
}
demo3()

function demo4(){
    //object deconstructing

    const p1 = {id:1,title:"iPhone pro",price:150000}
    const{id,title,price} = p1
    //console.log("id:",id,"title:",title,"price:",price)
     console.log("p1:",p1)
}
demo4()

function demo5(){
    //array destructuring

    const arr = [10,20,30]
    const[n1,n2,n3] = arr
    console.log(n1,n2,n3)
}
demo5()