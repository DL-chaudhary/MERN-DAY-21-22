const mongoose=require('mongoose')


 async function dbconnection(){
     await mongoose.connect(process.env.URI)
   console.log("Database connected successfully")
  
}
module.exports=dbconnection

