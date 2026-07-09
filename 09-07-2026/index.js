const express = require('express');
const app = express()
app.use(express.json())
const employee = require('./routers/employee')
app.use(employee);
const fs = require("fs");




app.listen(3000, (err)=>{
    if(err){
        console.log("sever not working")
    }else{
        console.log("server work on 3000 plot no ......")
    }
})