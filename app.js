require('dotenv').config()
const express=require('express')
const dbconnection = require('./database/Inner')
const Blogg=require('./model/userModel')
const cors=require("cors")
const app=express()
app.use(express.json())

  dbconnection()  
  app.use(cors()) 

app.get('/read', async (req,res)=>{
         const blogs= await Blogg.find();
         console.log(blogs)
    res.status(200).json({
        data:blogs,
        message:'it is get response'
    })
    
})

app.get("/read/:id",async (req,res)=>{
         const id=req.params.id
        const blogs= await Blogg.findById(id);
        res.status(200).json({
            message:"Single page read operation",
            data:blogs
        })
    })

app.post('/read/login',async (req,res)=>{
    // console.log(req.body)
    const{Name,LastName,Email}=req.body
   await Blogg.create({
        Name:Name,
        LastName:LastName,
        Email:Email
    })
res.status(200).json({
    message:"Create API hit successfully"
})
})
  
app.patch("/read/:id",async (req,res)=>{
    const id=req.params.id
    const{Name,LastName,Email}=req.body
   await Blogg.findByIdAndUpdate(id,{
        Name:Name,
         LastName:LastName,
         Email:Email
     })
res.status(200).json({
    message:"Update API hit successfully"
})
     })

 
 app.delete("/read/:id",async (req,res)=>{
    const id=req.params.id
   await Blogg.findByIdAndDelete(id)
   res.status(200).json({
    message:"Delete successfully done"
   })
 })    
app.listen(process.env.PORT,()=>{
    console.log('Server is started')
})