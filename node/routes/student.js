const express = require("express");
const Student = require("../models/student");
const studentRouter = express.Router();

studentRouter.get("/getStudents",async(req,res)=>{
   try {
     const students = await Student.find();
     res.send(students)
   } catch (error) {
    console.log(error);
   }
})

studentRouter.post("/addStudent",async(req,res)=>{
    try {
        await Student.create(req.body)
        res.send("Created")
    } catch (error) {
        console.log(error);
    }
})


studentRouter.put("/updateStudent/:id",async(req,res)=>{
    try {
       const {id}  = req.params;
       const toBeUpdated = req.body;

       await Student.findByIdAndUpdate(id,toBeUpdated)

        res.send("Updated")

    } catch (error) {
        console.log(error);
    }
})


studentRouter.delete("/deleteStudent/:id",async(req,res)=>{
    try {
       const {id}  = req.params;

       await Student.findByIdAndDelete(id)

        res.send("Updated")

    } catch (error) {
        console.log(error);
    }
})
module.exports = studentRouter;