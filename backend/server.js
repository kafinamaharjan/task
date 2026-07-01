const express=require("express");

const cors=require("cors");

const app=express();

app.use(cors());

app.get("/status",(req,res)=>{

res.json({

message:"Studio is Open Today (9 AM - 7 PM)"

});

});

app.listen(5000,()=>{

console.log("Backend Running");

});