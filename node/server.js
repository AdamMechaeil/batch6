const express = require("express");
const studentRouter = require("./routes/student");
const { default: mongoose } = require("mongoose");

const app = express();

async function connectDb() {
  try {
    const connection = await mongoose.connect(
      "mongodb+srv://simplycleverdev_db_user:4saRvGyzbZz3FTtX@cluster0.nenorye.mongodb.net/",
    );
    if(connection){
        console.log("Mongo is conencted");
        
    }
  } catch (error) {
    console.log(error);
  }
}

connectDb()

app.use(express.json());

app.get("/", (req, res) => {
  try {
    res.send("Hello");
  } catch (error) {
    console.log(error);
  }
});

app.use("/student", studentRouter);

app.listen(8000, () => {
  console.log("Server is running");
});
