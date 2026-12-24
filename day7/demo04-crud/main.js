// import packages and libraries

const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

//create mysql conncetion
const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections:true,
    allowPublicKeyRetrieval: true
})

async function getAllUsers(){
    try{
        const[rows] = await db.execute("select * from users")
        return rows
    }
    catch(err){
        console.log("ERROR:",err)
    }
}

async function getUserByEmail(email){
    try{
        const sql = "select * from users where email = ?"
        const[rows] = await db.execute(sql,[email])
        return rows[0] || null
    }
    catch(err){
        console.log("ERROR :",err)
    }
}
async function main(){
    try{
        // const users = await getAllUsers()
        // console.log(users)

        const email = 'nilesh@gmail.com'
        const user = await getUserByEmail()
        
        if(user != null)
            console.log("Found :",user)
        else
            console.log("user not found")
    }
    catch(err){
        console.log("ERROR:",err)
    }
    finally{
        await db.end()
    }
}

main()