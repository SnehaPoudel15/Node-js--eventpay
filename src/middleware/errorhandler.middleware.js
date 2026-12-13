export const errorHandlerMiddleware = (err, req, res, next) => {
    const message = err.message;
    const statusCode = err.statusCode || 500;
    // console.log(err);
    res.status(statusCode).json({
        status: "false",
        message: message,
    });
    // next(err);
}