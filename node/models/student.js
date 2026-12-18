const { default: mongoose } = require("mongoose");

const studentSchema = mongoose.Schema({
    fullName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    age:{
        type:Number
    },
    gender:{
        type:String
    }
})

const Student = mongoose.model("Student",studentSchema)
module.exports = Student;