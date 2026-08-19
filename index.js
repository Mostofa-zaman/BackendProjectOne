require ('node:dns').setServers(["1.1.1.1","8.8.8.8"])
const express = require ("express")
const mongoose = require("mongoose")
const dbConnection = require('./config/dbConnection')

const app = express()

dbConnection()


app.use(express.json())

app.listen(5000,()=>{
    console.log("server is running")
})