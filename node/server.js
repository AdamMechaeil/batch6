const express = require("express");
const studentRouter = require("./routes/student");

const app = express();

app.use(express.json())

app.get("/",(req,res)=>{
    try {
        res.send("Hello")
    } catch (error) {
        console.log(error);
    }
})

app.use("/student",studentRouter);

app.listen(8000,()=>{
    console.log("Server is running");
    
})