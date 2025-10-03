const express = require("express");
const app = express();
const bodyParser = require("body-parser")
const path = require("path")
const ejs = require("ejs")


const user = require("./routes/userRoute")
const admin = require("./routes/adminRoute")
const err = require("./routes/errRoute")

app.use(express.static(path.join(__dirname,"public")))

app.use (bodyParser.urlencoded({extended:false}))

app.use(user)
app.use(admin)
app.use(err)

app.set("views engine","ejs")
app.set("views","EJS")

app.listen(2000,()=>{
  console.log("Express is Running At http://localhost:2000/login");
  
})