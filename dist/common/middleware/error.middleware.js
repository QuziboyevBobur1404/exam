export const errorMiddleware = (err, _req, res, _next) => {
    const status = err.status || 500;
    res.status(status).json({ message: err.message || "Internal Server Error" });
};
//# sourceMappingURL=error.middleware.js.map