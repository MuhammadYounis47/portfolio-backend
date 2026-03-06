// Modules
const nodemailer = require("nodemailer");
const express = require('express');
const cors = require('cors');
require("dotenv").config();

// express app
const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// nodemailer transporter
app.post("/contact", async(req,res)=>{
    const {fullName,email,subject,message}= req.body;

    try{
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user:process.env.EMAIL_USER,
                pass:process.env.EMAIL_PASS
    }
});
            await transporter.sendMail({
                from:email,
                to:process.env.EMAIL_USER,
                subject:subject,
                text:`Name: ${fullName}\nEmail: ${email}\nMessage: ${message}`});
                res.status(200).json({success:true,message:"Email sent successfully!"});
            } catch(error){
                console.log(error);
                res.status(500).json({success:true})
            }
        });


// server start
app.listen(5000, () => {
  console.log('server is running on port 5000');
});