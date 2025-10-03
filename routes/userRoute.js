const express = require("express");
const route = express.Router();
const path = require("path")

route.get("/login",(req,res,next)=>{
res.render(path.join(__dirname,"..","EJS","Home.ejs"),{display:"Login To Chat"})
})

module.exports=route