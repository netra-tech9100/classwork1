const express = require('express')
const db = require('./db')
const {success,error} = require('./util')

const router = express.Router()

router.get("/",async(req,res)=>{
    const sql = "select * from users"
    const [rows] = await db.execute(sql)
    if(rows[0])
        res.json(success(rows))
})

router.get("/:userid",async(req,res)=>{
    const sql = "select * from users where id = ?"
    const [rows] = await db.execute(sql,[req.params.userid])
    if(rows[0])
        res.json(success(rows[0]))
    else
        res.json(error("user not found for a given userId"))
})

module.exports = router