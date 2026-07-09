const express = require('express')
const router = express.Router();
const employees = require("../employee.json");
const fs = require('fs');



router.all('/employees', (req, res)=>{
    res.json(employees)
})

// get method = http://localhost:3000/employee/3
router.get('/employee/:id', (req, res)=>{
    let id = req.params.id;
    let employee = employees.find((employee)=> employee.id == id)
    res.json(employee)
})

//put method= http://localhost:3000/edit/employee/id
router.put('/edit/employee/:id', (req, res)=>{
    let id = req.params.id;
    let index = employees.findIndex((employee)=> employee.id == id)
    employees[index].id = 78
    fs.writeFile('employee.json', JSON.stringify(employees), (err)=> {
        if(err){
            console.log(" data is not update")
        }else{
            res.end("update successfully......")
        }
    })
})

// post method = http://localhost:3000/add/employee/id
router.post('/add/employee', (req, res)=> {
    employees.push(req.body);
    fs.writeFile('employee.json', JSON.stringify(employees), (err)=> {
        if(err){
            console.log("data is not added")
        }else{
            res.end("data added successfully.......")
        }
    })
})

// delete mrthod =//localh http://localhost:3000/delete/employee/78
router.delete('/delete/employee/:id', (req, res)=> {
    let id = req.params.id;
    let index = employees.findIndex((employee)=> employee.id == id)
    employees.splice(index, 1)
    fs.writeFile('employee.json', JSON.stringify(employees), (err)=> {
        if(err){
            console.log("data is not delete")
        }else{
            res.end("data delete successfully.......")
        }
    })
})
module.exports = router