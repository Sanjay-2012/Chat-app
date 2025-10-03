const express = require("express");
const route = express.Router();
const path = require("path")

route.use((req,res,next)=>{
res.render(path.join(__dirname,"..","EJS","err.ejs"),{display:"404 Page Not Found😴"})
})

module.exports=route