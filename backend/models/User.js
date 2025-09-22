const mongoose=require('mongoose');
const { type } = require('os');
// const { type } = require('os');

const cartSchema=new mongoose.Schema({
    product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Product',
        required:true
    },
    quantity:{
        type:Number,
        default:1
    }
})

const userSchema=new mongoose.Schema({
    username:{type:String,required:true},
    email:{type:String,required:true},
    password:{type:String,required:true},
    role:{type:String,enum:['admin','user'],default:'user',required:true},
    cart:[cartSchema]
},{timestamps:true})

module.exports=mongoose.model('User',userSchema);
