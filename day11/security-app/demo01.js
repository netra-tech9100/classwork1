// js function with variable arguments
//caller can send n number of args -- they are collected as array
function test_function(...names){
    console.log("args:",names.length,"-> ",names,"\n")
    const word = "india"
    if(names.includes(word)){
        console.log("india is one of the arg")
    }
} 

test_function('sunbeam','infotech')
test_function('Nilesh','js','node','react')