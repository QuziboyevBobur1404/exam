import { Request, Response } from "express";
import * as PaymentService from "./payment.service.js";

export const getStatus = async (req: Request, res: Response) => {
  try {
    const data = await PaymentService.getPaymentStatus(+req.params.orderId);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
