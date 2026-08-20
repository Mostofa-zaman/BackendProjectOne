const express =require('express')
const router = express.Router()

// router.get('/greeting',(req,res)=>{
//     res.send("Hello Developers")
// })

router.post("/sendotp",async(req,res)=>{
  const {email}= req.body
})





module.exports = router