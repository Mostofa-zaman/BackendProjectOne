require ('node:dns').setServers(["1.1.1.1","8.8.8.8"])
const express = require ("express")
const mongoose = require("mongoose")

const app = express()

mongoose.connect('mongodb+srv://backendprojectone:BackendProject12345@cluster0.ftrvtub.mongodb.net/backendprojectone?appName=Cluster0').then(()=>{
    console.log("Database Connected")
}).catch((error)=>{
    console.log('Database Connection Error',error)
})



app.use(express.json())

app.listen(5000,()=>{
    console.log("server is running")
})