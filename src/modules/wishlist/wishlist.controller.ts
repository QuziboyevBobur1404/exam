import { Request, Response } from "express";
import * as WishlistService from "./wishlist.service.js";

export const getWishlist = async (req: any, res: Response) => {
  const data = await WishlistService.getWishlist(req.user.id);
  res.json(data);
};

export const add = async (req: any, res: Response) => {
  const item = await WishlistService.addToWishlist(
    req.user.id,
    +req.params.productId
  );
  res.json(item);
};

export const remove = async (req: any, res: Response) => {
  await WishlistService.removeFromWishlist(
    req.user.id,
    +req.params.productId
  );
  res.json({ message: "Removed" });
};

export const moveAll = async (req: any, res: Response) => {
  await WishlistService.moveAllToCart(req.user.id);
  res.json({ message: "Moved to cart" });
};