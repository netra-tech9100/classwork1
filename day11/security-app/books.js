const express = require('express')
const db = require('./db')
const router = express.Router()
require('dotenv').config()
const {sucess,error} = require('./util')
const {authenticate,authorize} = require('./auth')

router.get("/",authenticate, async(req,res) =>{
    const sql = "select * from books"
    const [rows] = await db.execute(sql)
    res.json(success(rows))
})

router.patch("/:bookid/changeprice/:newprice",authenticate,authorize("ROLE_ADMIN"),async(req,res)=>{
    const sql = "update books set price = ? where id = ?"
    const[results] = await db.execute(sql,[req.params.newprice,req.params.bookid])
    res.json(success(`books updated : ${results.affectedRows}`))
})
module.exports = router