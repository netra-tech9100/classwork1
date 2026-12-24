const express = require("express")
const dotenv = require("dotenv")
dotenv.config()

const app = express()

app.use(express.json())
//the json in http request body is parsed and
//converted into js object i.e req.body

//REST-api/endpoint -- express route
app.get("/",(req,res) => {
    res.send("Heloo from express JS !!")
})

app.get("/greet",(req,res) => {
    res.send("Good Morning ,User!!")
})

app.get("/product",(req,res) =>{
    res.json({
        id:1,
        title:"iPhone 18 Pro",
        price:120000
    })
})

//REST api/endpoint -- express route
app.post("/product",(req,res) => {
    console.log("new product received : ",req.body)
    res.send("product saved")
})

app.listen(process.env.PORT,(err) => {
    if(!err)
        console.log(`server started at port ${process.env.PORT}`)
    else
        console.log("server error :",err)
})