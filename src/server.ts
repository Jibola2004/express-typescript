import express from "express";
import dotenv from "dotenv";
dotenv.config()
const app = express();

const port= process.env.PORT;

app.get("/",(req,res)=>{
    res.json({"message":"connection successful"})
})


app.listen(port,()=>{
    console.log(`Server is listening to https://localhost:${port} `)
})