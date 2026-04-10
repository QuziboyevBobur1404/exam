export const validate = (schema) => {
    return (req, res, next) => {
        try {
            const result = schema.safeParse(req.body);
            if (!result.success) {
                return res.status(400).json({
                    message: "Validation error",
                    errors: result.error?.issues ?? result.error,
                });
            }
            next();
        }
        catch (err) {
            return res.status(400).json({ message: "Validation error", errors: err.message });
        }
    };
};
//# sourceMappingURL=validation.middleware.js.map