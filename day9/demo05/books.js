const express = require('express')
const db = require('./db')
const {success,error} = require('./util')

const router = express.Router()

router.get("/",async(req,res)=>{
    const sql = "select * from books"
    const [rows] = await db.execute(sql)
    res.json(success(rows))
})

router.get("/:bookid",async(req,res)=>{
    const sql = "select * from books where id = ?"
    const [rows] = await db.execute(sql,[req.params.bookid])
    if(rows[0])
        res.json(success(rows[0]))
    else
        res.json(error("book not found"))
})

router.post("/",async(req,res)=>{
    const sql = "insert into books values(?,?,?,?,?)"
    const {id,name,author,subject,price} = req.body
    const [result] = await db.execute(sql,[id,name,author,subject,price])
    if(result.affectedRows === 1)
        res.json(success({id:result.insertId, name,author,subject,price}))
    else
        res.json(error("book not saved"))
})

router.put("/:bookid",async(req,res)=>{
    const sql = "update books set name = ?,author = ?,subject = ?,price = ? where id = ?"
    const {name,author,subject,price} = req.body
    // const[result] = await db.execute(sql,[name,author,subject,price,req.params.bookid])
    const [result] = await db.execute(sql,[name,author,subject,price,req.params.bookid])
    res.json(success({count:result.affectedRows}))
})
router.patch("/:bookid/changeprice/:newprice",async(req,res)=>{
    const sql = "update books set price = ? where id = ?"
    const [result] = await db.execute(sql,[req.params.newprice,req.params.bookid])
    res.json(success({count:result.affectedRows}))
})

router.delete("/:bookid",async(req,res)=>{
    const sql = "delete from books where id = ?"
    const [result] = await db.execute(sql,[req.params.bookid])
    res.json(success({count:result.affectedRows}))
})

module.exports = router