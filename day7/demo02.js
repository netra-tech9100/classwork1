// async fn --fn whose execution may take longer time (may ned to wait for some work)
//if async fn waits , the calling program will not wait for its completion

async function displayMessage(){
    // await operation -- block the current execution until the task is completed
    // below line will wait for 5000 ms

    console.log("displaying msg")
    await new Promise(resolve=>setTimeout(resolve,5000)) 
// simulate time taking work
    console.log("displayed msg")
}

console.log("befor displayMessage()...")
displayMessage()
console.log("after displayMessage()...")

// await is a opration takes place when code is taking longer time
//it skips that code part for a while and run remaining code
//and after that code will be generated