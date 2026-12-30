const express = require('express')
const db = require('./db')
const router = express.Router()
const jwt = require('jsonwebtoken')
require('dotenv').config()
const{success,error} = require('./util')
const {authenticate,authorize} = require('./auth')
const bcrypt = require('bcrypt')
//PORT /users/signin

//req  body{email,password}
//resp status:success,data:{token,user details}
// OR status :error,message:"invalid email or password"

router.post("/signin",async(req,res)=>{
    //get email and passwd from req body validate it in database
    const {email,password} = req.body
    const sql = "select * from users where email = ?"
    const[rows] = await db.execute(sql,[email])
    //if no user found in db for given email, return error
    if(rows.length == 0){
        res.json(error("invalid email or password"))
        return 
    }

    //if user found in db, compare its password
    const user = rows[0]
    const encPasswd = user.passwd //from db

    console.log(`password : ${password}`)
    console.log(`ansPasswd:${encPasswd}`)

    const isMatched = await bcrypt.compare(password,encPasswd)
    if(isMatched){
        //if password match, create jwt token and return it to client
        const token = jwt.sign({id:user.id,role:user.role},process.env.JWT_SECRET)
        res.json(success({token,id:user.id,name:user.name,email:user.email}))

    }
    else
        //if password doesn't match return error
    res.json(error("invalid email or password"))
})

// router.patch("/changepasswd/:newpasswd",async(req,res)=>{
//     const sql = "update users set passwd = ? where id = 5"
//     const encPasswd = await bcrypt.hash(req.params.newpasswd,10)
//     const[results] = await db.execute(sql,[encPasswd])
//     res.json(success(`password changed : ${results.affectedRows}`))

// })

router.patch("/changepasswd/:newpasswd",authenticate,async(req,res)=>{
    const sql = "update users set passwd = ? where id = ?"
    const encPasswd = await bcrypt.hash(req.params.newpasswd,10)
    const[result] = await db.execute(sql,[encPasswd,req.user.id])
    res.json(error(`password changed :${result.affectedRows}`))
})
router.get("/profile",authenticate,async(req,res)=>{
    const sql = "select * from users where id = ?"
    const [rows] = await db.execute(sql,[req.user.id])
    const user = {...rows[0],passwd:"**********"}
    //delete user["passwd"]
    res.json(user)
})
module.exports = router