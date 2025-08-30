const mongoose=require('mongoose')


 async function dbconnection(){
     await mongoose.connect(process.env.URI)
   console.log("Database conneted successfully")
  
}
module.exports=dbconnection

