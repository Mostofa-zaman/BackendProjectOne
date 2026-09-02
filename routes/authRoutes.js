const express =require('express')
const router = express.Router()
const nodemailer = require("nodemailer");
const { getMaxListeners } = require('../model/userSchema');


const transporter = nodemailer.createTransport({
  host: "gmail",
  port: 587,
  secure: false,
  auth: {
    user:"mostofazaman1234@gmail.com",
    pass:"owovfwdcpzyvbrfr",
  },
});

router.post("/sendotp",async(req,res)=>{
  const {email}= req.body
  if(!email){
    return res.status(4000).json({
      success:false,
      message:'Email is required'
    })
  }

   const info = await transporter.sendMail({
    from: '"Example Team" mostofazaman1234@gmail.com', // sender address
    to: "email", // list of recipients
    subject: "Hello", // subject line
    text: "Hello world?", // plain text body
    html: "<b>Hello world?</b>", // HTML body
  });

  console.log("Message sent: %s", info.messageId);
})





module.exports = router