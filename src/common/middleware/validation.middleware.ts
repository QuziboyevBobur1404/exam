import { Request, Response, NextFunction } from "express";

export const validate = (schema: any) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = schema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({
          message: "Validation error",
          errors: result.error?.issues ?? result.error,
        });
      }
      next();
    } catch (err: any) {
      return res.status(400).json({ message: "Validation error", errors: err.message });
    }
  };
};
