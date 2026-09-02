const express =require('express')
const router = express.Router()


router.post("/sendotp",async(req,res)=>{
  const {email}= req.body
  if(!email){
    return res.status(4000).json({
      success:false,
      massage:'Email is required'
    })
  }
})





module.exports = router