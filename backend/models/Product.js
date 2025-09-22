const mongoose=require('mongoose');
// const { type } = require('os');

const productSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    brand:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    price:{
       type:Number,
       required:true 
    },
    stockQuantity:{
        type:Number,
        required:true
    },
    uploadedBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    }
},{timestamps:true})

module.exports=mongoose.model('Product',productSchema);