const errorHandler=(err,rteq,res,next)=>{
    console.error(err.stack);

    res.status(err.statusCode).json({
        status:'fail',
        message:err.message
    })
    
}
module.exports=errorHandler