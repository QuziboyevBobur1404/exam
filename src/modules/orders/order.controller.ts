import { Request, Response } from "express";
import * as OrderService from "./order.service.js";

export const create = async (req: any, res: Response) => {
  const order = await OrderService.createOrder(req.user.id);
  res.json(order);
};

export const myOrders = async (req: any, res: Response) => {
  const orders = await OrderService.getMyOrders(req.user.id);
  res.json(orders);
};

export const updateStatus = async (req: any, res: Response) => {
  const order = await OrderService.updateOrderStatus(
    +req.params.id,
    req.body.status
  );

  res.json(order);
};

export const getOne = async (req: any, res: Response) => {
  const order = await OrderService.getOrderById(
    +req.params.id,
    req.user.id
  );
  res.json(order);
};

export const cancel = async (req: any, res: Response) => {
  const order = await OrderService.cancelOrder(
    +req.params.id,
    req.user.id
  );
  res.json(order);
};