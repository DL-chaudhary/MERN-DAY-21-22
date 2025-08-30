const mongoose=require('mongoose')
const Schema=mongoose.Schema

const blogSchema=new Schema({
    Name:{
        type:String,
        unique:true
    },
    LastName:{
        type:String,
    },
    Email:{
        type:String
    }
})
const Blogg=mongoose.model('Blogg',blogSchema)
module.exports=Blogg