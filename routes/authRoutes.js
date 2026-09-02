const express =require('express')
const router = express.Router()
const nodemailer = require("nodemailer");
const { getMaxListeners } = require('../model/userSchema');


const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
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
    to: email, // list of recipients
    subject: "Hello", // subject line
    text: "Hello world?", // plain text body
    html:`<body style=margin:0;padding:0;background-color:#f4f6f8;font-family:Arial,Helvetica,sans-serif><table border=0 cellpadding=0 cellspacing=0 style="width:100%;background-color:#f4f6f8;padding:40px 15px"width=100%><tr><td align=center><table border=0 cellpadding=0 cellspacing=0 style=width:100%;max-width:600px;background-color:#fff;border-radius:12px;overflow:hidden width=600><tr><td align=center style="padding:30px 20px;background-color:#2563eb"><h1 style=margin:0;color:#fff;font-size:28px;line-height:36px;font-weight:700>YourApp</h1><p style="margin:8px 0 0;color:#dbeafe;font-size:14px;line-height:20px">Email Verification<tr><td style="padding:40px 35px"><h2 style="margin:0 0 15px;color:#111827;font-size:22px;line-height:30px;font-weight:600">Verify Your Email</h2><p style="margin:0 0 15px;color:#4b5563;font-size:15px;line-height:24px">Hello,User<p style="margin:0 0 25px;color:#4b5563;font-size:15px;line-height:24px">Thank you for registering with YourApp. Please use the verification code below to verify your email address.<table border=0 cellpadding=0 cellspacing=0 style=width:100% width=100%><tr><td align=center><table border=0 cellpadding=0 cellspacing=0><tr><td align=center style="padding:18px 35px;background-color:#eff6ff;border:2px dashed #2563eb;border-radius:8px"><span style=color:#2563eb;font-size:32px;line-height:40px;font-weight:700;letter-spacing:8px>47765</span></table></table><p style="margin:25px 0 0;color:#6b7280;font-size:13px;line-height:20px;text-align:center">This OTP will expire in 10 minutes.<tr><td style="padding:20px 35px;background-color:#f9fafb;border-top:1px solid #e5e7eb"><p style=margin:0;color:#6b7280;font-size:13px;line-height:20px><strong style=color:#374151>Security Notice: </strong>If you did not request this OTP, you can safely ignore this email.<tr><td align=center style="padding:25px 20px"><p style="margin:0 0 8px;color:#9ca3af;font-size:12px;line-height:18px">© 2026 YourApp. All rights reserved.<p style=margin:0;color:#9ca3af;font-size:12px;line-height:18px>This is an automated email. Please do not reply.</table></table>`, // HTML body
  });

  console.log("Message sent: %s", info.messageId);
})





module.exports = router