import { Request, Response } from "express";

export const uploadFile = (req: any, res: Response) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });
  res.json({ url: `/uploads/${req.file.filename}`, filename: req.file.filename });
};
