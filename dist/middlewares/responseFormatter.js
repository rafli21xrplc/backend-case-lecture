export const responseFormatter = (req, res, next) => {
    res.success = (data, message = "Success") => {
        res.status(200).json({
            success: true,
            message: message,
            data: data
        });
    };
    res.error = (message, statusCode = 500) => {
        res.status(statusCode).json({
            success: false,
            message: message,
            data: null
        });
    };
    next();
};
