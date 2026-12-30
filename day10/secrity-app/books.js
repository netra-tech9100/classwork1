const express = require('express')
const db = require('./db')
const router = express.Router()
require('dotenv').config()
const{success,error} = require('./util')
const{authenticate} = require('./auth')

router.get("/",authenticate,async(req,res)=>{
    const sql = "select * from books"
    const[rows] = await db.execute(sql)
    res.json(success(rows))
})

router.post("/",authenticate,async(req,res)=>{
    const {id,name,author,subject,price} = req.body
    const sql = "insert into books (id,name,author,subject,price) values (?,?,?,?,?)"
    const[rows] = await db.execute(sql,[id,name,author,subject,price])
    if(rows.affectedRows === 1)
        res.json(success({ id: rows.insertId, name, author, subject, price}))
    else
        res.json(error("Book Not Saved"))
})

router.delete("/:bookid",async(req,res)=>{
    const sql = "delete from books where id = ?"
    const [result] = await db.execute(sql,[req.params.bookid])
    res.json(success({count:result.affectedRows}))
})



module.exports = router