import jwt from "jsonwebtoken";

export const signToken = (payload: object): string =>
  jwt.sign(payload, process.env.JWT_SECRET!, { expiresIn: "7d" });

export const verifyToken = (token: string): any =>
  jwt.verify(token, process.env.JWT_SECRET!);
