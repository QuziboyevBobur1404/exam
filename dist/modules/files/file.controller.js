export const uploadFile = (req, res) => {
    if (!req.file)
        return res.status(400).json({ message: "No file uploaded" });
    res.json({ url: `/uploads/${req.file.filename}`, filename: req.file.filename });
};
//# sourceMappingURL=file.controller.js.map