const express = require("express");
const route = express.Router()
const path = require("path")


route.use("/",(req,res,next)=>{
res.render(path.join(__dirname,"..","EJS","input.ejs"))
})

module.exports=route