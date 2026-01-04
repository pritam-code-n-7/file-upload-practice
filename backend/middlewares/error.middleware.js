export const errorMiddleware = (error,_req,res,next)=>{
    const statusCode = error.status || 500;

     res.status(statusCode).json({
        message: error.message || 'something went wrong',
        status: statusCode,
        stack: error.stack,
    })

    next();

}