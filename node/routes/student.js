const express = require("express");
const studentRouter = express.Router();
let students = [
    {name:"Anil",age:21,gender:"male"},
    {name:"Saurabh",age:21,gender:"male"},
    {name:"Pooja",age:27,gender:"female"}
]
studentRouter.get("/getStudents",(req,res)=>{
   try {
     res.json(students)
   } catch (error) {
    console.log(error);
   }
})

studentRouter.post("/addStudent",(req,res)=>{
    try {
        const data = req.body;
        console.log(data);
        students.push(data);
        res.send("Added")
    } catch (error) {
        console.log(error);
    }
})


studentRouter.put("/updateStudent/:name",(req,res)=>{
    try {
        const {name} = req.params;
        let data = req.body;
        console.log(name);
        students.forEach((ele)=>{
            if(ele.name.toLowerCase()==name.toLowerCase()){
                ele.age=data.age;
            }
        })        
        res.send("Updated")

    } catch (error) {
        console.log(error);
    }
})

module.exports = studentRouter;