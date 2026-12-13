const notFound = (req, res, next) => {

    res.status(404).json({
        success: false,
        message: "404, Not not found "
    });

};

export default notFound;