const mongoose =require("mongoose")

let dbConnection= ()=>{
    return mongoose.connect(`mongodb+srv://${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@cluster0.ftrvtub.mongodb.net/${process.env.MONGODB_DBNAME}?appName=Cluster0`).then(()=>{
        console.log("Database Connected")
    }).catch((error)=>{
        console.log('Database Connection Error',error)
    })
    
}

module.exports =  dbConnection