//arrays in js
//arrays are dynamic in java script
const arr1 = []
arr1.push(10)
arr1.push(20)
arr1.push(30)
arr1.push(40)

arr1[6] = 50
console.log(arr1)
//it will print these values as a array
// if you give a specific index to it and the elements 
//before index is not present it will give their output as empty 
//and print others

for (let i=0 ; i<arr1.length;i++){
    console.log(arr1[i])
}

for (let e of arr1){
    console.log(e)
}