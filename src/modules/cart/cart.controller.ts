import { Request, Response } from "express";
import * as CartService from "./cart.service.js";

export const getCart = async (req: any, res: Response) => {
  const cart = await CartService.getCart(req.user.id);
  res.json(cart);
};

export const addItem = async (req: any, res: Response) => {
  const item = await CartService.addToCart(
    req.user.id,
    req.body.product_id
  );
  res.json(item);
};

export const updateItem = async (req: Request, res: Response) => {
  const item = await CartService.updateQuantity(
    +req.params.id,
    req.body.quantity
  );
  res.json(item);
};

export const removeItem = async (req: Request, res: Response) => {
  await CartService.removeItem(+req.params.id);
  res.json({ message: "Removed" });
};

export const clear = async (req: any, res: Response) => {
  await CartService.clearCart(req.user.id);
  res.json({ message: "Cart cleared" });
};